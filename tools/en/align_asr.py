# COPIA EN INGLÉS de tools/align_asr.py (canal en inglés; la original es de TITÁN).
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
                                                          tokens=f"{d}/small-tokens.txt", language="en", task="transcribe", num_threads=4)
    return _rec
_U = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
_D = {2: "twenty", 3: "thirty", 4: "forty", 5: "fifty", 6: "sixty", 7: "seventy", 8: "eighty", 9: "ninety"}
def norm(w): return re.sub(r"[^a-z0-9]", "", w.lower())
def en_num(n):
    """entero → palabras en inglés estadounidense (sin «and»): 222 → two hundred twenty two"""
    if n < 20: return _U[n]
    if n < 100: return _D[n // 10] + ("" if n % 10 == 0 else " " + _U[n % 10])
    if n < 1000: return _U[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + en_num(n % 100))
    for v, nm in ((10**9, "billion"), (10**6, "million"), (1000, "thousand")):
        if n >= v: return en_num(n // v) + " " + nm + ("" if n % v == 0 else " " + en_num(n % v))
def toks(text):
    """texto (con cifras de Whisper) → palabras habladas: $3.40 → three dollars and forty cents · $222 million → two hundred twenty two million dollars"""
    text = re.sub(r"\$([\d,]+)\.(\d\d)\b", lambda m: f"{m[1]} dollars and {m[2]} cents", text)
    text = re.sub(r"\$([\d,.]+) (thousand|million|billion)", r"\1 \2 dollars", text, flags=re.I)
    text = re.sub(r"\$(\d[\d,]*)", r"\1 dollars", text).replace("%", " percent")
    out = []
    for w in re.sub(r"(?<=[A-Za-z])-(?=[A-Za-z])", " ", text).split():
        d = re.sub(r"[^\d]", "", w)
        if d and re.fullmatch(r"[\d,]+[.?!,:;]*", w): out += en_num(int(d)).split(); continue
        n = norm(w); out += [n] if n else []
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
