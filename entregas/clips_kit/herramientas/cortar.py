#!/usr/bin/env python3
"""Corta los clips aprobados que están en trabajo/clips.json.

Formato de trabajo/clips.json (lista):
[
  {"video": "entrevista.mp4", "n": 1, "inicio": 83.4, "fin": 121.9,
   "gancho": "Nadie te dice esto del sueldo...",
   "titulo": "Lo que nadie te dice del sueldo",
   "descripcion": "Texto para la publicación",
   "reencuadre": "centro",   (opcional: centro | fondo; si no, usa campana.json)
   "x": 0.5}                 (opcional: 0 = izquierda, 0.5 = centro, 1 = derecha, para el recorte)
]

Hace por cada clip:
  - ajusta inicio y fin a palabras completas (no corta palabras);
  - reencuadra a 9:16 (recorte o fondo desenfocado);
  - quema subtítulos de N palabras sincronizados;
  - normaliza el audio a los LUFS de campana.json (2 pasadas);
  - exporta H.264 crf 18 + AAC en salida/<video>_clipNN.mp4;
  - escribe salida/resumen.csv.

Uso: python herramientas/cortar.py [--solo N]
"""
import csv, json, pathlib, re, subprocess, sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent


def sh(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stderr[-3000:])
        raise SystemExit(f"Falló: {' '.join(cmd[:6])} ...")
    return r


def probe(p):
    out = sh(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
              "stream=width,height", "-of", "json", str(p)]).stdout
    s = json.loads(out)["streams"][0]
    return s["width"], s["height"]


def ass_time(t):
    t = max(0, t)
    h, r = divmod(t, 3600)
    m, s = divmod(r, 60)
    return f"{int(h)}:{int(m):02d}:{s:05.2f}"


def ajustar(palabras, ini, fin):
    """Lleva inicio/fin al borde de palabras completas."""
    dentro = [w for w in palabras if w["e"] > ini + 0.05 and w["s"] < fin - 0.05]
    if not dentro:
        return ini, fin, []
    s = max(0.0, dentro[0]["s"] - 0.15)
    e = dentro[-1]["e"] + 0.30
    return s, e, dentro


def escribir_ass(ruta, palabras, t0, cfg):
    W, H = cfg["ancho"], cfg["alto"]
    n = max(1, int(cfg.get("palabras_por_linea", 3)))
    fs = int(H * 0.040)
    cab = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,DejaVu Sans,{fs},&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,{max(4, fs // 9)},2,2,60,60,{int(H * 0.22)},1
Style: Top,DejaVu Sans,{int(fs * 0.75)},&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,{max(3, fs // 12)},1,8,60,60,{int(H * 0.06)},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    lineas = []
    grupos, actual = [], []
    for w in palabras:  # grupos de n palabras que no mezclan dos frases
        actual.append(w)
        if len(actual) >= n or w["w"].rstrip("\"'»”)").endswith((".", "?", "!", "…", ",")):
            grupos.append(actual)
            actual = []
    if actual:
        grupos.append(actual)
    for i, g in enumerate(grupos):
        a = g[0]["s"] - t0
        b = (grupos[i + 1][0]["s"] - t0) if i + 1 < len(grupos) else g[-1]["e"] - t0 + 0.3
        b = min(b, g[-1]["e"] - t0 + 0.6)
        texto = " ".join(w["w"] for w in g).replace("{", "").replace("}", "").upper()
        lineas.append(f"Dialogue: 0,{ass_time(a)},{ass_time(b)},Sub,,0,0,0,,{texto}")
    if cfg.get("texto_fijo_arriba"):
        lineas.append(f"Dialogue: 1,{ass_time(0)},{ass_time(9999)},Top,,0,0,0,,{cfg['texto_fijo_arriba']}")
    ruta.write_text(cab + "\n".join(lineas) + "\n", encoding="utf-8")


def filtro_video(w, h, cfg, modo, x):
    W, H = cfg["ancho"], cfg["alto"]
    if modo == "auto":
        modo = "centro" if w / h > 1.0 else "fondo"
    if modo == "centro":
        # escala para cubrir alto y recorta el ancho en la posición x
        return (f"scale=-2:{H},crop={W}:{H}:'(in_w-{W})*{x:.3f}':0,setsar=1")
    # fondo desenfocado + video completo al centro
    return (f"split=2[a][b];[a]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},"
            f"boxblur=30:3,eq=brightness=-0.08[bg];[b]scale={W}:-2[fg];[bg][fg]overlay=0:(H-h)/2,setsar=1")


def medir_lufs(video, s, e, cfg):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-ss", f"{s:.3f}", "-to", f"{e:.3f}", "-i", str(video),
                        "-af", f"loudnorm=I={cfg['lufs']}:TP=-1.0:LRA=11:print_format=json",
                        "-vn", "-f", "null", "-"], capture_output=True, text=True)
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", r.stderr, re.S)
    return json.loads(m.group(0)) if m else None


def main():
    cfg = json.loads((RAIZ / "campana.json").read_text(encoding="utf-8"))
    clips = json.loads((RAIZ / "trabajo" / "clips.json").read_text(encoding="utf-8"))
    solo = int(sys.argv[sys.argv.index("--solo") + 1]) if "--solo" in sys.argv else None
    (RAIZ / "salida").mkdir(exist_ok=True)
    filas = []
    for c in clips:
        if solo and c["n"] != solo:
            continue
        video = RAIZ / "entrada" / c["video"]
        tr = json.loads((RAIZ / "trabajo" / (video.stem + ".json")).read_text(encoding="utf-8"))
        s, e, pals = ajustar(tr["palabras"], float(c["inicio"]), float(c["fin"]))
        dur = e - s
        if not (cfg["duracion_min_s"] - 0.5 <= dur <= cfg["duracion_max_s"] + 0.5):
            print(f"[AVISO] clip {c['n']} dura {dur:.1f} s, fuera de {cfg['duracion_min_s']}-{cfg['duracion_max_s']} s. Ajusta inicio/fin.")
        nombre = f"{video.stem}_clip{int(c['n']):02d}"
        ass = RAIZ / "trabajo" / (nombre + ".ass")
        escribir_ass(ass, pals if cfg.get("subtitulos", True) else [], s, cfg)
        w, h = probe(video)
        vf = filtro_video(w, h, cfg, c.get("reencuadre", cfg.get("reencuadre", "auto")), float(c.get("x", 0.5)))
        ass_esc = str(ass).replace("\\", "/").replace(":", "\\:")
        vf = f"{vf},fps={cfg['fps']},subtitles='{ass_esc}'"
        m = medir_lufs(video, s, e, cfg)
        af = f"loudnorm=I={cfg['lufs']}:TP=-1.0:LRA=11"
        if m:
            af += (f":measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
                   f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
        af += ",aresample=48000"
        salida = RAIZ / "salida" / (nombre + ".mp4")
        print(f"Cortando {nombre}: {s:.2f}-{e:.2f} ({dur:.1f} s)")
        sh(["ffmpeg", "-hide_banner", "-y", "-ss", f"{s:.3f}", "-to", f"{e:.3f}", "-i", str(video),
            "-filter_complex", f"[0:v]{vf}[v]", "-map", "[v]", "-map", "0:a:0?", "-af", af,
            "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(salida)])
        tags = " ".join(cfg.get("hashtags_obligatorios", []))
        men = cfg.get("mencion_obligatoria", "")
        filas.append({"archivo": salida.name, "duracion_s": round(dur, 1), "inicio": round(s, 2), "fin": round(e, 2),
                      "gancho": c.get("gancho", ""), "titulo": c.get("titulo", ""),
                      "descripcion": f"{c.get('descripcion', '')} {men} {tags}".strip()})
    with open(RAIZ / "salida" / "resumen.csv", "w", newline="", encoding="utf-8-sig") as f:
        wr = csv.DictWriter(f, fieldnames=list(filas[0].keys()) if filas else ["archivo"])
        wr.writeheader()
        wr.writerows(filas)
    print(f"Listo: {len(filas)} clips en salida/ y salida/resumen.csv")


if __name__ == "__main__":
    main()
