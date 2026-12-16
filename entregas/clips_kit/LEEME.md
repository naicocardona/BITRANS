# Kit para cortar clips con Codex

Este kit corta videos largos en clips verticales listos para subir a una campaña de QuantyClips:

- formato 9:16;
- subtítulos quemados en el video;
- volumen parejo;
- un resumen con título y descripción de cada clip.

Codex hace el trabajo. Tú le das el brief de la campaña y apruebas los fragmentos.

## Lo que necesitas
- Un computador con Windows, Mac o Linux y unos 2 GB libres.
- Codex abierto en esta carpeta, en la app de escritorio, en la extensión de VS Code o en la terminal (`codex`).
- Los videos **autorizados por la campaña**, descargados desde la carpeta o el enlace oficial que da QuantyClips.

> **Importante:** corta solo videos que la campaña te autorice a cortar. Subir clips de creadores sin permiso trae reclamos de derechos de autor y te pueden bloquear la cuenta.

## Paso a paso

**1. Abrir la carpeta en Codex**
Descomprime este kit, abre Codex y escoge esta carpeta (`clips_kit`) como proyecto.

**2. Instalar (solo la primera vez)**
Abre `PROMPT_CODEX.md`, copia el prompt **1** y pégalo en Codex. Codex instala ffmpeg, Python y el modelo de transcripción. Si te pide permiso para ejecutar comandos, dale «Aprobar». La primera vez tarda unos minutos.

**3. Poner los videos**
Copia los videos de la campaña en la carpeta `entrada/`.

**4. Darle el brief**
Copia el prompt **2**, pega el brief de la campaña donde dice (texto o captura) y envíalo. Codex:
- llena `campana.json` con las reglas de la campaña;
- transcribe los videos;
- te muestra una tabla con los mejores fragmentos.

**5. Aprobar**
Dile cuáles fragmentos van (prompt **3**). Codex los corta y los revisa solo.

**6. Recoger los clips**
- Los videos quedan en `salida/`.
- Los títulos y descripciones para copiar y pegar quedan en `salida/resumen.csv`, que se abre con Excel.
- Antes de subirlos, míralos en el celular.

**7. Si algo no te gusta**
Usa el prompt **4**, por ejemplo: «en el clip 2 la cara queda cortada».

## Qué hay en la carpeta
| Archivo | Para qué sirve |
|---|---|
| `AGENTS.md` | Instrucciones que Codex lee automáticamente |
| `PROMPT_CODEX.md` | Los prompts para copiar y pegar |
| `campana.json` | Las reglas de la campaña (las llena Codex con el brief) |
| `instalar.sh` | Instala todo |
| `herramientas/` | Programas que transcriben, cortan y revisan |
| `skills/cortar-clips/` | La skill para Codex |
| `entrada/` | Aquí van los videos originales |
| `trabajo/` | Archivos intermedios (transcripciones) |
| `salida/` | Clips terminados |

## Antes de subir cada clip
- [ ] Cumple la duración y las reglas del brief.
- [ ] Lleva la mención y los hashtags obligatorios.
- [ ] La cara no queda cortada y los subtítulos se leen bien.
- [ ] No saca frases de contexto.
