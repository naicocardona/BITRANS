# Alineación precisa guion ↔ voz: tramos de habla (silencios) + transcripción Whisper local de cada tramo.
# Cada palabra del guion se asigna al tramo donde el ASR la escuchó; dentro del tramo se reparte por letras.
# Uso como módulo: align(x, sr, text) -> [[palabra, inicio, fin], ...]
import re, difflib, subprocess, tempfile, os, numpy as np, soundfile as sf
_rec = None
def rec():
    global _rec
    if _rec is None:
        import sherpa_onnx; d = "/opt/asr/sherpa-onnx-whisper-small"
        _rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f"{d}/small-encoder.int8.onnx", decoder=f"{d}/small-decoder.int8.onnx",
                                                          tokens=f"{d}/small-tokens.txt", language="es", task="transcribe", num_threads=4)
    return _rec
NUM = {"0": "cero", "1": "uno", "5": "cinco", "6": "seis", "7": "siete", "10": "diez", "13": "trece", "14": "catorce", "19": "diecinueve", "20": "veinte",
       "24": "veinticuatro", "25": "veinticinco", "80": "ochenta", "96": "noventa y seis", "100": "cien", "1000": "mil", "1070": "mil setenta"}
def norm(w): return re.sub(r"[^\wáéíóúñü]", "", w.lower())
_U = "cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve".split()
_D = {3: "treinta", 4: "cuarenta", 5: "cincuenta", 6: "sesenta", 7: "setenta", 8: "ochenta", 9: "noventa"}
_C = {1: "ciento", 2: "doscientos", 3: "trescientos", 4: "cuatrocientos", 5: "quinientos", 6: "seiscientos", 7: "setecientos", 8: "ochocientos", 9: "novecientos"}
def es_num(n):
    """entero → palabras en español (hasta miles de millones), p. ej. 10800 → diez mil ochocientos (mejora del 7 nov 2026)"""
    if n < 30: return _U[n]
    if n < 100: return _D[n // 10] + ("" if n % 10 == 0 else " y " + _U[n % 10])
    if n < 1000: return "cien" if n == 100 else _C[n // 100] + ("" if n % 100 == 0 else " " + es_num(n % 100))
    if n < 10**6:
        k, r = divmod(n, 1000); a = es_num(k)
        if a.endswith("uno"): a = a[:-3] + ("ún" if a == "veintiuno" else "un")       # veintiún mil, treinta y un mil
        a = "mil" if k == 1 else a + " mil"
        return a + ("" if r == 0 else " " + es_num(r))
    m, r = divmod(n, 10**6); a = "un millón" if m == 1 else es_num(m) + " millones"
    return a + ("" if r == 0 else " " + es_num(r))
def toks(text):
    out = []
    for w in text.replace("%", " por ciento").split():
        m = re.fullmatch(r"[$¿¡«]*(\d+),(\d{1,2})[.,:;?!»]*", w)      # decimal con coma: 4,3 → cuatro coma tres (no es separador de miles)
        if m: out += es_num(int(m.group(1))).split() + ["coma"] + es_num(int(m.group(2))).split(); continue
        if norm(w) in ("snp", "sp", "syp", "sandp"): out += ["es", "y", "pe"]; continue   # S&P se dice «es y pe» (Lady, 3 dic 2026)
        if norm(w) in ("s", "p"): out += [{"s": "es", "p": "pe"}[norm(w)]]; continue
        d = re.sub(r"[$.,:;?!¿¡»«]", "", w)
        if d.isdigit() and 0 < len(d) <= 10: out += es_num(int(d)).split(); continue
        n = norm(w); out += (NUM[n].split() if n in NUM else [n]) if n else []
    return out
def chunks_of(x, sr, db=-35, mind=0.16):
    f = tempfile.NamedTemporaryFile(suffix=".wav", delete=False).name; sf.write(f, x, sr)
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", f"silencedetect=n={db}dB:d={mind}", "-f", "null", "-"], capture_output=True, text=True).stderr; os.unlink(f)
    ss = [float(v) for v in re.findall(r"silence_start: ([\d.]+)", r)]; se = [float(v) for v in re.findall(r"silence_end: ([\d.]+)", r)]
    dur = len(x) / sr; sil = list(zip(ss, se + [dur])); ch, t = [], 0.0
    for a, b in sil:
        if a - t > 0.05: ch.append([t, a])
        t = b
    if dur - t > 0.05: ch.append([t, dur])
    return ch
def align(x, sr, text):
    ch = chunks_of(x, sr); A, AC = [], []
    for k, (a, b) in enumerate(ch):
        seg = np.concatenate([np.zeros(int(0.25 * sr), np.float32), x[int(a * sr):int(b * sr)], np.zeros(int(0.25 * sr), np.float32)]).astype(np.float32)
        st = rec().create_stream(); st.accept_waveform(sr, seg); rec().decode_stream(st)
        tw = toks(st.result.text); A += tw; AC += [k] * len(tw)
    W = text.split(); S, SI = [], []           # tokens del guion → índice de palabra
    for i, w in enumerate(W):
        for t in toks(w) or [norm(w)]: S.append(t); SI.append(i)
    sm = difflib.SequenceMatcher(None, S, A, autojunk=False); wc = [None] * len(W)
    for blk in sm.get_matching_blocks():
        for j in range(blk.size):
            i = SI[blk.a + j]
            if wc[i] is None: wc[i] = AC[blk.b + j]
    # palabras sin pareja: se interpolan de forma monótona entre vecinas
    known = [i for i, c in enumerate(wc) if c is not None]
    for i in range(len(W)):
        if wc[i] is None:
            prev = max([k for k in known if k < i], default=None); nxt = min([k for k in known if k > i], default=None)
            wc[i] = wc[prev] if prev is not None else (wc[nxt] if nxt is not None else 0)
    for i in range(1, len(W)): wc[i] = max(wc[i], wc[i - 1])        # monótono
    out = []; pend = None   # un tramo con voz pero sin palabras emparejadas (ASR confundido, p. ej. «Apple vale más» → «Apple Balm Mascot») se une al siguiente
    for k, (a, b) in enumerate(ch):
        idx = [i for i in range(len(W)) if wc[i] == k]
        if not idx:
            if pend is None and any(c == k for c in AC): pend = a
            continue
        if pend is not None: a, pend = pend, None
        L = [len(norm(W[i])) + 1 for i in idx]; t = a
        for i, l in zip(idx, L):
            d = (b - a) * l / sum(L); out.append([W[i], round(t, 3), round(t + d, 3)]); t += d
    return out
