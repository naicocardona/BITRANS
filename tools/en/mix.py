# Música y efectos originales (numpy) de «Who Pockets That?» + voz → −14 LUFS en dos pasadas, MP4 y SRT. Uso: mix.py voz.wav words.json video.mp4 salida.mp4 [bpm] [semilla] [estilo: funk|chip|lounge]
import sys, json, os, subprocess, numpy as np, soundfile as sf
voz, wj, vid, out = sys.argv[1:5]; BPM = float(sys.argv[5]) if len(sys.argv) > 5 else 112; seed = int(sys.argv[6]) if len(sys.argv) > 6 else 5
SR = 48000; D = json.load(open(wj)); DUR = D["dur"]; N = int(SR * DUR); ST = sys.argv[7] if len(sys.argv) > 7 else 'funk'; rng = np.random.default_rng(seed); tmp = os.path.dirname(os.path.abspath(out)) + "/_"
meta = json.load(open(vid.rsplit(".", 1)[0] + ".events.json")); EV = meta["ev"]
t_ = lambda d: np.arange(int(d * SR)) / SR
def hp(x): return np.diff(x, prepend=0)
def lp(x, k): return np.convolve(x, np.ones(k) / k, "same")
def put(B, x, t, g=1, pan=0):
    i = int(t * SR); j = min(N, i + len(x))
    if 0 <= i < j: B[i:j, 0] += x[:j - i] * g * (1 - max(0, pan)); B[i:j, 1] += x[:j - i] * g * (1 + min(0, pan))
noise = lambda d: rng.uniform(-1, 1, int(d * SR)); f = lambda m: 440 * 2 ** ((m - 69) / 12); S = np.sin; P2 = 2 * np.pi
# ---- música: bajo funk, palmas, pizzicato; calla antes de cada revelación («boom»/«crack») y vuelve con el golpe
M = np.zeros((N, 2)); b = 60 / BPM
def kick(): t = t_(.28); return S(P2 * np.cumsum(110 * np.exp(-t * 28) + 46) / SR) * np.exp(-t * 11)
def clap(): t = t_(.16); return lp(hp(noise(.16)), 3) * np.exp(-t * 26) * (1 + .6 * (t < .02))
def hat(): t = t_(.04); return hp(hp(noise(.04))) * np.exp(-t * 110) * .5
def bass(m, d): t = t_(d); w = P2 * f(m) * t; return np.tanh(1.8 * (S(w) + .35 * S(2 * w) + .12 * S(3 * w))) * np.exp(-t * 5) * np.minimum(1, t / .004) * np.minimum(1, (d - t) / .01)
def pluck(m): t = t_(.34); return sum(S(P2 * f(m) * h * t) / h ** 1.6 * np.exp(-t * (8 + 4 * h)) for h in range(1, 6)) * np.minimum(1, t / .002)
if ST == "chip":   # 8 bits: pulsos cuadrados, triángulo y ruido
    sq = lambda w, d=.5: np.where((w / P2) % 1 < d, 1., -1.)
    def bass(m, d): t = t_(d); w = (f(m) * t) % 1; return (4 * np.abs(w - .5) - 1) * np.minimum(1, (d - t) / .01) * .9
    def pluck(m): t = t_(.16); return sq(P2 * f(m + 12) * t, .25) * np.exp(-t * 11) * .55
    def kick(): t = t_(.14); return sq(np.cumsum(P2 * (180 * np.exp(-t * 30) + 50)) / SR) * np.exp(-t * 22) * .7
    def clap(): t = t_(.1); return np.repeat(noise(.1)[::6], 6)[:len(t)] * np.exp(-t * 34) * .6
if ST == "lounge":   # contrabajo y marimba, con escobillas
    def pluck(m): t = t_(.5); w = P2 * f(m) * t; return (S(w) + .35 * S(4 * w) * np.exp(-t * 22)) * np.exp(-t * 7) * np.minimum(1, t / .003)
    def bass(m, d): t = t_(d + .15); w = P2 * f(m) * t; return (S(w) + .4 * S(2 * w) * np.exp(-t * 9)) * np.exp(-t * 4) * np.minimum(1, t / .006) * np.minimum(1, (d + .15 - t) / .02)
    def clap(): t = t_(.2); return lp(noise(.2), 2) * S(np.pi * np.minimum(1, t / .2)) * .35
K_, C_, H_ = kick(), clap(), hat(); roots, chords = {"funk": ([45, 41, 48, 43], [[57, 60, 64, 69], [53, 57, 60, 65], [55, 60, 64, 67], [55, 59, 62, 67]]), "chip": ([48, 55, 45, 53], [[60, 64, 67, 72], [59, 62, 67, 71], [57, 60, 64, 69], [57, 60, 65, 69]]),
    "lounge": ([50, 43, 48, 45], [[62, 65, 69, 72], [59, 62, 65, 69], [60, 64, 67, 71], [57, 61, 64, 67]])}[ST]
bp = [(0, 1), (.75, .7), (1.5, .8), (2, 1), (2.75, .7), (3.5, .8)]; pp = [0, 2, 1, 3, 2, 1, 3, 2]
mute = [(t - .62, t) for t, k in EV if k == "crack" or (k == "boom" and t > 1)]
ok = lambda t: not any(a <= t < z for a, z in mute)
for k in range(int(DUR / b) + 1):
    bar, q = divmod(k, 4); t0 = k * b; r = roots[bar % 4]; ch = chords[bar % 4]
    if ok(t0): put(M, K_, t0, .62 if q in (0, 2) else .28)
    if q in (1, 3) and ok(t0): put(M, C_, t0, .5, .1)
    for h in (0, .5):
        if ok(t0 + h * b): put(M, H_, t0 + h * b, .16 if h else .09, .3); put(M, pluck(ch[pp[(k * 2 + int(h * 2)) % 8]] + (12 if bar % 2 else 0)), t0 + h * b, .13, -.35 if h else .35)
    if q == 0:
        for o, g in bp:
            if ok(t0 + o * b): put(M, bass(r - 12 + (12 if o in (.75, 2.75) else 0), .3), t0 + o * b, .4 * g)
# ---- efectos
def boom(): t = t_(.7); return S(P2 * np.cumsum(95 * np.exp(-t * 9) + 38) / SR) * np.exp(-t * 6) + lp(noise(.7), 14) * np.exp(-t * 20) * 1.2
def thud(): t = t_(.25); return S(P2 * np.cumsum(150 * np.exp(-t * 24) + 62) / SR) * np.exp(-t * 17)
def stamp(): t = t_(.22); return thud()[:len(t)] + lp(noise(.22), 5) * np.exp(-t * 48) * .9
def pop(): t = t_(.11); return S(P2 * np.cumsum(420 + 900 * t / .11) / SR) * np.exp(-t * 30)
def tick(): t = t_(.03); return S(P2 * 2100 * t) * np.exp(-t * 160)
def bell(): t = t_(1.0); return sum(S(P2 * q * t) * g for q, g in ((1046.5, 1), (1568, .6), (2093, .35))) * np.exp(-t * 5) * .5
def coin(): t = t_(.45); return np.where(t < .07, S(P2 * 1318.5 * t), S(P2 * 1760 * t)) * np.exp(-t * 8) * .7
def register():
    o = np.zeros(int(1.1 * SR)); s = lp(noise(.06), 2) * np.exp(-t_(.06) * 50); o[:len(s)] += s
    t = t_(.95); z = sum(S(P2 * q * t) * g for q, g in ((2217, .7), (2794, .6), (3322, .4))) * np.exp(-t * 6); i = int(.09 * SR); o[i:i + len(z)] += z * .55; return o
def whoosh(): t = t_(.42); e = S(np.pi * t / .42) ** 2; x = noise(.42); return (lp(x, 24) * (1 - e) + lp(x, 5) * e) * e * 1.6
def rip():
    t = t_(.36); return hp(lp(noise(.36), 2)) * (.35 + .65 * (S(P2 * 46 * t + 3 * S(P2 * 9 * t)) > 0)) * np.minimum(1, t / .03) * np.exp(-t * 4) * 1.3
def page(): t = t_(.28); return lp(hp(noise(.28)), 2) * S(np.pi * t / .28) ** 1.5
def crack():
    o = boom() * .8; x = hp(noise(.7)) * np.exp(-t_(.7) * 24)
    for d in (.0, .05, .11, .2): i = int(d * SR); o[i:] += x[:len(o) - i] * (1 - d * 3)
    return o
def roll():
    o = np.zeros(int(1.5 * SR)); d = 0.0; n = 0
    while d < 1.35: s = S(P2 * (900 + 26 * n) * t_(.03)) * np.exp(-t_(.03) * 140); i = int(d * SR); o[i:i + len(s)] += s * .7; d += .045; n += 1
    return o
def scan(): t = t_(1.5); return S(P2 * np.cumsum(520 + 180 * S(P2 * 5 * t)) / SR) * S(np.pi * t / 1.5) * .35
sqw = lambda fr, d, duty=.5: np.where((np.cumsum(np.broadcast_to(fr, (int(d * SR),))) / SR) % 1 < duty, 1., -1.)
def seq(ns, d): return np.concatenate([sqw(f(n), d, .25) * np.exp(-t_(d) * 6) for n in ns]) * .5
def blip(): return sqw(880, .05, .25) * np.exp(-t_(.05) * 30) * .6
def jump(): t = t_(.16); return sqw(260 + 900 * t / .16, .16) * np.exp(-t * 8) * .5
def buzz(): t = t_(.28); return sqw(98, .28) * np.exp(-t * 5) * .5
def power(): return seq([60, 64, 67, 72, 76, 79], .055)
def jackpot(): return np.concatenate([seq([72, 76, 79, 84, 79, 84, 88], .06), seq([91], .35)])
def lose(): return seq([67, 64, 60, 55, 50], .09)
def laser(): t = t_(.3); return sqw(1500 * np.exp(-t * 9) + 120, .3, .25) * np.exp(-t * 7) * .5
def wipe8(): t = t_(.28); return np.repeat(noise(.28)[::10], 10)[:len(t)] * S(np.pi * t / .28) * .5
def siren(): t = t_(.9); return sqw(520 + 180 * np.where((t * 4) % 1 < .5, 1, -1), .9, .5) * .22 * S(np.pi * t / .9)
def slide(): t = t_(.5); return S(P2 * np.cumsum(180 + 420 * t / .5) / SR) * S(np.pi * t / .5) * .6 + lp(noise(.5), 12) * S(np.pi * t / .5) * .8
def rumble(): t = t_(.9); return lp(noise(.9), 60) * 5 * S(np.pi * t / .9) + S(P2 * 48 * t) * .5 * S(np.pi * t / .9)
def drop(): t = t_(.3); return S(P2 * np.cumsum(520 * np.exp(-t * 7) + 90) / SR) * np.exp(-t * 7) * .8
G = dict(blip=.4, jump=.35, buzz=.2, power=.45, jackpot=.6, lose=.5, laser=.4, wipe8=.35, siren=.7, slide=.4, rumble=.8, drop=.22, boom=.95, thud=.7, stamp=.7, pop=.4, tick=.3, bell=.32, coin=.34, register=.5, whoosh=.5, rip=.5, page=.5, crack=.95, roll=.24, scan=.2)
F = np.zeros((N, 2))
for i, (t, k) in enumerate(EV): put(F, globals()[k](), t, G[k], [-.2, .2, 0][i % 3])
M *= .5 / np.abs(M).max(); fo = int(1.0 * SR); e = np.ones(N); e[-fo:] = np.linspace(1, 0, fo) ** 1.5; M *= e[:, None]
sf.write(tmp + "m.wav", M, SR); sf.write(tmp + "f.wav", np.clip(F * .5, -1, 1), SR)
fc = (f"[2]aresample={SR},highpass=f=70,acompressor=threshold=-22dB:ratio=2.2:attack=8:release=150:makeup=1.6,aformat=channel_layouts=stereo,apad=whole_dur={DUR},asplit=3[v][s1][s2];"
      "[0]volume=0.42[m0];[m0][s1]sidechaincompress=threshold=0.03:ratio=6:attack=12:release=220[m];[1]volume=0.55[f0];[f0][s2]sidechaincompress=threshold=0.08:ratio=2.5:attack=5:release=120[f];"
      f"[v][m][f]amix=inputs=3:normalize=0:duration=longest,atrim=0:{DUR}")
run = lambda *a: subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
run("-i", tmp + "m.wav", "-i", tmp + "f.wav", "-i", voz, "-filter_complex", fc, "-ar", str(SR), tmp + "1.wav")
def lufs(p): r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", p, "-af", "ebur128=framelog=quiet", "-f", "null", "-"], capture_output=True, text=True).stderr; return float([l for l in r.splitlines() if "I:" in l][-1].split()[1])
g = -14 - lufs(tmp + "1.wav")
for _ in range(5):
    run("-i", tmp + "1.wav", "-af", f"volume={g:.2f}dB,alimiter=limit=0.70:attack=3:release=60:level=disabled", "-ar", str(SR), tmp + "2.wav"); L = lufs(tmp + "2.wav")
    if abs(L + 14) < .1: break
    g += -14 - L
run("-i", vid, "-i", tmp + "2.wav", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-t", str(DUR), "-movflags", "+faststart", out)
T = lambda t: f"{int(t//3600):02d}:{int(t%3600//60):02d}:{int(t%60):02d},{int(round(t%1*1000))%1000:03d}"
sub = D.get("sub") or meta.get("sub"); W = D["display"]; G_, c = [], []
def flush():
    n, i = len(c), 0
    while n > 0: k = 2 if n in (4, 2) else 1 if n == 1 else 3; G_.append(c[i:i + k]); i += k; n -= k
    c.clear()
for w in W:
    c.append(w)
    if w[0][-1] in ".?!," and w[0] != "U.S.,": flush()
flush()
with open(out.rsplit(".", 1)[0] + ".srt", "w") as o:
    for i, q in enumerate(G_): o.write(f"{i+1}\n{T(q[0][1])} --> {T(min(G_[i+1][0][1] if i+1 < len(G_) else DUR, q[-1][2] + .5))}\n{' '.join(w[0] for w in q)}\n\n")
print("mezcla", L, "LUFS ·", len(EV), "efectos ·", len(G_), "subtítulos")
