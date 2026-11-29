# NAS100 · REPORTE SEMANAL #15 (semana de Acción de Gracias sin trades) · música original + efectos en cada golpe visual + voz A con ducking (TikTok −16 LUFS, Shorts −14 LUFS)
import json, subprocess, os
S = os.environ.get("BITRANS_WORK", "/home/user/bitrans_work"); T = os.path.dirname(os.path.abspath(__file__))
for v, var, lufs in [("tiktok", "s15t", -16), ("shorts", "s15s", -14)]:
    d = json.load(open(f"{S}/s15-{v}/tiempos.json")); P = {n: [s, s + du] for n, s, du in d["frases"]}; DUR = d["duracion"]; TK = v == "tiktok"
    s_ = lambda n: P[n][0]; f_ = lambda n: P[n][1]; m = lambda n, k: s_(n) + (f_(n) - s_(n)) * k
    ev = [[0.05, "impact"], [0.3, "stamp"], [0.5, "whoosh"]]
    g2 = s_("g2") + 0.1 if TK else s_("s1") + 0.5; ev.append([g2, "stamp"])
    for k in (["a1", "b1", "c1", "t1", "l1", "l2", "l3", "x1"] if TK else ["s2", "s3", "s4", "s5", "s6", "s7", "s8"]): ev.append([s_(k) - 0.3, "whoosh"])
    a = "a1" if TK else "s2"; ev += [[m(a, .45), "stamp"], [m(a, .45) + 0.1, "impact"]]
    b1, b2 = ("b1", "b2") if TK else ("s3", "s3b"); ev += [[m(b1, .6), "impact"], [m(b2, .4), "ping"], [m(b2, .6), "stamp"]]
    c = "c1" if TK else "s4"; ev += [[s_(c) + 0.25, "stamp"], [f_(c) - 1.0, "ping"]]
    t = "t1" if TK else "s5"; ev += [[s_(t) + 0.9, "impact"], [m(t, .62), "stamp"]]
    if TK: ev.append([f_("l2") - 1.4, "stamp"])
    l3 = "l3" if TK else "s7"; ev.append([s_(l3) + max(0.6, (f_(l3) - s_(l3)) * 0.6), "stamp"])
    x0 = s_("x1" if TK else "s8"); ev += [[x0 - 0.1, "stamp"], [x0 + 1.9, "ping"]]
    o = f"{S}/s15-{v}/assets/audio"
    subprocess.run(["python3", f"{T}/bed_music.py", f"{o}/bed.wav", str(DUR), var], check=True, capture_output=True)
    subprocess.run(["python3", f"{T}/sfx_mix.py", f"{o}/bed.wav", f"{o}/bedfx.wav", str(DUR), json.dumps(ev)], check=True, capture_output=True)
    fc = (f"[0]aresample=48000,volume=0.26,afade=t=out:st={DUR-2.0}:d=2.0[m];[1]aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur={DUR},asplit[vv][sc];"
          f"[m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[md];[md][vv]amix=inputs=2:normalize=0:duration=longest,atrim=0:{DUR},loudnorm=I={lufs}:TP=-1.5:LRA=11")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{o}/bedfx.wav", "-i", f"{S}/s15/tts/{v}_narr.wav", "-filter_complex", fc, "-ar", "48000", f"{o}/mix.wav"], check=True)
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", f"{o}/mix.wav", "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    print(v, DUR, [l.strip() for l in r.split("Summary")[1].splitlines() if "I:" in l][0])
