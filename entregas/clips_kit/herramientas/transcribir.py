#!/usr/bin/env python3
"""Transcribe cada video de ./entrada/ con marcas de tiempo por palabra.

Uso: python herramientas/transcribir.py            (todos los videos)
     python herramientas/transcribir.py entrada/x.mp4

Salida por video:
  trabajo/<nombre>.json  -> {"duracion": s, "palabras": [{"w","s","e"}], "frases": [{"s","e","texto"}]}
  trabajo/<nombre>.txt   -> transcripción legible con tiempos, para escoger fragmentos
"""
import json, sys, pathlib, subprocess

RAIZ = pathlib.Path(__file__).resolve().parent.parent
EXT = {".mp4", ".mov", ".mkv", ".webm", ".m4v", ".avi"}


def duracion(p):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                          "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout
    return float(out.strip() or 0)


def audio_16k(p):
    """Decodifica el audio con ffmpeg (16 kHz mono) para no depender de la versión de PyAV."""
    import numpy as np
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-vn", "-ac", "1", "-ar", "16000",
                          "-f", "s16le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0


def hhmmss(t):
    m, s = divmod(t, 60)
    return f"{int(m):02d}:{s:05.2f}"


def main():
    cfg = json.loads((RAIZ / "campana.json").read_text(encoding="utf-8"))
    args = [pathlib.Path(a) for a in sys.argv[1:]]
    videos = args or sorted(p for p in (RAIZ / "entrada").iterdir() if p.suffix.lower() in EXT)
    if not videos:
        sys.exit("No hay videos en ./entrada/")
    from faster_whisper import WhisperModel
    modelo = WhisperModel("small", device="cpu", compute_type="int8")
    (RAIZ / "trabajo").mkdir(exist_ok=True)
    for v in videos:
        dest = RAIZ / "trabajo" / (v.stem + ".json")
        if dest.exists():
            print(f"[ya estaba] {dest.name}")
            continue
        print(f"Transcribiendo {v.name} ...")
        segs, _ = modelo.transcribe(audio_16k(v), language=cfg.get("idioma", "es"),
                                    word_timestamps=True, vad_filter=True)
        palabras, frases = [], []
        for sg in segs:
            frases.append({"s": round(sg.start, 2), "e": round(sg.end, 2), "texto": sg.text.strip()})
            for w in sg.words or []:
                palabras.append({"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)})
        datos = {"video": v.name, "duracion": round(duracion(v), 2), "palabras": palabras, "frases": frases}
        dest.write_text(json.dumps(datos, ensure_ascii=False, indent=1), encoding="utf-8")
        txt = "\n".join(f"[{hhmmss(f['s'])} - {hhmmss(f['e'])}] ({f['s']}-{f['e']}) {f['texto']}" for f in frases)
        (RAIZ / "trabajo" / (v.stem + ".txt")).write_text(txt, encoding="utf-8")
        print(f"  -> {dest.name}: {len(palabras)} palabras, {len(frases)} frases")


if __name__ == "__main__":
    main()
