# Instrucciones para Codex: cortar clips para campañas (QuantyClips)

Codex lee este archivo automáticamente. Respóndele al usuario siempre en **español**, con explicaciones sencillas: quien usa este kit no es programador.

## Qué hace este proyecto
Toma videos largos (entrevistas, podcasts, streams) que **la campaña autoriza a cortar** y saca clips verticales listos para subir: 9:16, con subtítulos quemados, audio a −14 LUFS y un resumen con títulos y descripciones.

## Reglas que no se rompen
1. **Solo material autorizado.** Usa únicamente videos que vengan de la carpeta o del enlace oficial de la campaña, o que sean del usuario. Si el usuario trae un video de otro creador sin campaña ni permiso, explícale que eso puede traer reclamos por derechos de autor y bloqueos de la cuenta, y no lo cortes.
2. **El brief de la campaña manda.** Antes de cortar, llena `campana.json` con lo que diga el brief (duración, formato, menciones, hashtags, lo prohibido). Si falta un dato, pregúntalo.
3. **No sacar frases de contexto.** Cada clip tiene sentido por sí solo y no cambia lo que la persona quiso decir. Nada de cortes que inventen una opinión.
4. **No agregar música con derechos** ni marcas de agua de otras apps.
5. **No publicar nada.** No subas videos a ninguna red ni a ninguna página. Solo deja archivos en `salida/`.
6. **No borrar los videos originales** de `entrada/`.

## Flujo (en este orden)
1. **Instalar** (solo la primera vez): `bash instalar.sh`. En Windows sin bash: instalar ffmpeg con `winget install -e --id Gyan.FFmpeg`, luego `python -m venv .venv`, activarlo y `pip install -r requirements.txt`.
   - Si existe `.venv`, actívalo antes de cada comando de Python (`source .venv/bin/activate` o `.venv\Scripts\activate`).
2. **Configurar la campaña:** pídele al usuario el brief (texto o captura) y llena `campana.json`. Muéstrale cómo quedó.
3. **Transcribir:** `python herramientas/transcribir.py`. Crea `trabajo/<video>.txt` con la transcripción y sus tiempos en segundos.
4. **Escoger fragmentos:** lee `trabajo/<video>.txt` completo y propone `clips_por_video` fragmentos:
   - Que **arranquen con gancho** en los primeros 3 s: una frase fuerte, una cifra, una pregunta, una opinión que sorprenda o un momento chistoso. Nunca un saludo ni «eh, bueno…».
   - Que **terminen en una idea completa** (un remate o una conclusión), no a mitad de frase.
   - Duración dentro de `duracion_min_s`–`duracion_max_s`.
   - Sin repetir el mismo tema en dos clips.
   - Si en un tramo hay dos personas y solo una cabe en el recorte, márcalo con `"reencuadre": "fondo"`.
   - Muestra una **tabla** al usuario (n.º, inicio, fin, duración, primera frase, por qué funciona) y **espera su aprobación** antes de cortar.
5. **Guardar la selección aprobada** en `trabajo/clips.json` con este formato:
   ```json
   [{"video": "nombre.mp4", "n": 1, "inicio": 83.4, "fin": 121.9,
     "gancho": "primera frase", "titulo": "título corto",
     "descripcion": "texto para la publicación", "reencuadre": "centro", "x": 0.5}]
   ```
   - `x` mueve el recorte (0 = izquierda, 0.5 = centro, 1 = derecha). Para saber dónde está la cara, saca un cuadro: `ffmpeg -ss <segundo> -i entrada/<video> -frames:v 1 trabajo/cuadro.jpg` y míralo.
6. **Cortar:** `python herramientas/cortar.py` (o `--solo N` para rehacer uno solo).
7. **Revisar:** `python herramientas/revisar.py`. Si algo sale `FALLA`, corrígelo y vuelve a cortar ese clip. Abre las hojas de `salida/revision/*.jpg` y confirma que la cara no quede cortada y que los subtítulos no tapen la boca. Si tapan algo, cambia `x` o usa `"reencuadre": "fondo"`.
8. **Entregar:** dile al usuario qué clips quedaron en `salida/`, con su duración, y que `salida/resumen.csv` trae título y descripción (con la mención y los hashtags de la campaña) para copiar y pegar.

## Si algo falla
- `ffmpeg: command not found` → vuelve a correr la instalación o instala ffmpeg a mano.
- La transcripción va muy lenta → es normal en computadores sin tarjeta gráfica (unos minutos por cada 10 min de video). Déjalo terminar.
- Subtítulos con palabras mal escritas → corrígelas en `trabajo/<video>.json` (campo `"w"`) y vuelve a cortar ese clip.
- El clip arranca o termina cortando una palabra → mueve `inicio` o `fin` medio segundo y vuelve a cortar.
