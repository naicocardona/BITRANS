# Control de voz: voice.py <carpeta_entrega> <carpeta_taller> "<inicios de cada palabra>" <dur_video>   (usa voz/drew.mp3, voz_en.txt y, opcional, map.json y qc.json)
# Escribe voz/words.json (con cifras para pantalla) y compara la transcripción en inglés frase por frase y de palabras sueltas.
import sys, json, os, subprocess, numpy as np, soundfile as sf
E, W, S, D = sys.argv[1], sys.argv[2], list(map(float, sys.argv[3].split())), float(sys.argv[4]); os.makedirs(W, exist_ok=True)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import align_asr as A
T = open(E + "/voz_en.txt").read().split(); assert len(T) == len(S), (len(T), len(S))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", E + "/voz/drew.mp3", "-ac", "1", "-ar", "48000", W + "/v48.wav"], check=True)
x, sr = sf.read(W + "/v48.wav", dtype="float32"); end = len(x) / sr
w = [[t, S[i], min(S[i + 1] if i + 1 < len(S) else end, S[i] + .9)] for i, t in enumerate(T)]
M = json.load(open(E + "/map.json")) if os.path.exists(E + "/map.json") else []; o, i = [], 0
while i < len(w):
    for a, b in M:
        k = a.split()
        if [q[0] for q in w[i:i + len(k)]] == k: o.append([b, w[i][1], w[i + len(k) - 1][2]]); i += len(k); break
    else: o.append(w[i]); i += 1
json.dump({"dur": D, "words": w, "display": o}, open(E + "/voz/words.json", "w")); json.dump({"dur": D, "words": w, "display": o}, open(W + "/w.json", "w"))
def hear(a, b):
    z = np.zeros(int(.3 * sr), np.float32); s = np.concatenate([z, x[max(0, int(a * sr)):int(b * sr)], z]); st = A.rec().create_stream(); st.accept_waveform(sr, s); A.rec().decode_stream(st); return st.result.text.strip()
i = n = ok = 0
for j, q in enumerate(w):
    if q[0][-1] in ".?!" and q[0] != "U.S.":
        t = " ".join(k[0] for k in w[i:j + 1]); h = hear(w[i][1] - .05, w[j + 1][1] - .03 if j + 1 < len(w) else end); g = A.toks(t) == A.toks(h); n += 1; ok += g
        if not g: print("DIF", t, "=>", h)
        i = j + 1
print(f"frases iguales: {ok}/{n} · duración {end:.2f}")
if os.path.exists(E + "/qc.json"):
    for ph in json.load(open(E + "/qc.json")):
        k = ph.split(); m = next(i for i in range(len(w)) if [q[0] for q in w[i:i + len(k)]] == k); e = w[m + len(k)][1] if m + len(k) < len(w) else end; print("  ", ph, "=>", hear(w[m][1] - .06, e - .01))
