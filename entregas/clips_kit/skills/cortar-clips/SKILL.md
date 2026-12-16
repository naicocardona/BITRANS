---
name: cortar-clips
description: Corta clips verticales con subtítulos de videos largos autorizados por una campaña de clips (QuantyClips u otra). Úsala cuando pidan sacar clips, cortar fragmentos o preparar videos para una campaña de clipping.
---

# Cortar clips para campañas

Esta skill usa el kit de la carpeta del proyecto (`instalar.sh`, `campana.json`, `herramientas/`).
Sigue al pie de la letra el archivo `AGENTS.md` de la raíz del kit: reglas (solo material autorizado,
no sacar frases de contexto, no publicar nada) y flujo:

1. `bash instalar.sh` (primera vez).
2. Llenar `campana.json` con el brief de la campaña.
3. `python herramientas/transcribir.py`.
4. Leer `trabajo/<video>.txt`, proponer fragmentos con gancho en una tabla y esperar aprobación.
5. Guardar `trabajo/clips.json`.
6. `python herramientas/cortar.py`.
7. `python herramientas/revisar.py` y mirar `salida/revision/*.jpg`; corregir lo que falle.
8. Entregar `salida/*.mp4` y `salida/resumen.csv`.

Responde siempre en español y con palabras sencillas.
