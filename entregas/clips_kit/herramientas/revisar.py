#!/usr/bin/env python3
"""Revisa los clips de salida/ antes de subirlos.

Comprueba: resolución y fps, duración dentro del rango, cuadros negros al inicio o al final,
volumen (LUFS) cerca del objetivo y silencios largos. También guarda una hoja de cuadros
(salida/revision/<clip>.jpg) para mirar que nada tape la cara y que los subtítulos se lean.

Uso: python herramientas/revisar.py      -> sale con código 1 si algo falla
"""
import json, pathlib, re, subprocess, sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def main():
    cfg = json.loads((RAIZ / "campana.json").read_text(encoding="utf-8"))
    clips = sorted((RAIZ / "salida").glob("*.mp4"))
    if not clips:
        sys.exit("No hay clips en salida/")
    (RAIZ / "salida" / "revision").mkdir(exist_ok=True)
    fallas = 0
    for c in clips:
        prob = []
        info = json.loads(run(["ffprobe", "-v", "error", "-show_entries",
                               "stream=codec_type,width,height,r_frame_rate:format=duration",
                               "-of", "json", str(c)]).stdout)
        dur = float(info["format"]["duration"])
        v = next(s for s in info["streams"] if s["codec_type"] == "video")
        num, den = map(int, v["r_frame_rate"].split("/"))
        fps = num / den
        if (v["width"], v["height"]) != (cfg["ancho"], cfg["alto"]):
            prob.append(f"resolución {v['width']}x{v['height']}")
        if abs(fps - cfg["fps"]) > 0.5:
            prob.append(f"fps {fps:.2f}")
        if not (cfg["duracion_min_s"] - 0.5 <= dur <= cfg["duracion_max_s"] + 0.5):
            prob.append(f"duración {dur:.1f} s")
        if not any(s["codec_type"] == "audio" for s in info["streams"]):
            prob.append("sin audio")
        r = run(["ffmpeg", "-hide_banner", "-i", str(c), "-vf", "blackdetect=d=0.2:pix_th=0.10",
                 "-af", "ebur128=peak=true,silencedetect=n=-45dB:d=2.0", "-f", "null", "-"]).stderr
        for m in re.finditer(r"black_start:([\d.]+) black_end:([\d.]+)", r):
            a, b = float(m.group(1)), float(m.group(2))
            if a < 0.3 or b > dur - 0.3:
                prob.append(f"cuadro negro {a:.1f}-{b:.1f} s")
        li = re.findall(r"I:\s+(-?[\d.]+) LUFS", r)
        if li:
            lufs = float(li[-1])
            if abs(lufs - cfg["lufs"]) > 1.5:
                prob.append(f"volumen {lufs:.1f} LUFS (objetivo {cfg['lufs']})")
        else:
            lufs = None
        sil = re.findall(r"silence_duration: ([\d.]+)", r)
        if sil:
            prob.append(f"silencio largo de {max(map(float, sil)):.1f} s")
        # hoja de 6 cuadros para mirar
        hoja = RAIZ / "salida" / "revision" / (c.stem + ".jpg")
        paso = max(dur / 6, 0.5)
        run(["ffmpeg", "-hide_banner", "-y", "-i", str(c), "-vf",
             f"fps=1/{paso:.2f},scale=270:-2,tile=6x1", "-frames:v", "1", str(hoja)])
        estado = "OK " if not prob else "FALLA"
        fallas += bool(prob)
        print(f"[{estado}] {c.name}  {dur:.1f} s  {lufs if lufs is not None else '?'} LUFS  " + "; ".join(prob))
    print(f"\nHojas de cuadros en salida/revision/. Clips con fallas: {fallas} de {len(clips)}")
    sys.exit(1 if fallas else 0)


if __name__ == "__main__":
    main()
