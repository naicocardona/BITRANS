# Canal en inglés · «Who Pockets That?» · bases del proyecto (2 ene 2027)

**Decisiones de Lady (2 ene 2027):**
- Nombre: **Who Pockets That?** («The Hidden Math» ya lo usan otros canales; la carpeta y la rama conservan el nombre viejo).
- Voz: Drew, ElevenLabs `q0IMILNRPxOgtBTS4taI`, `eleven_v4`, 1 toma (~1 crédito por carácter).
- **Ritmo:** 3 videos el 2 ene 2027 para calentar el canal; después, uno diario (reemplaza los 3 por semana de abajo). Canal: @WhoPocketsThat.
- **Mucha dopamina:** que la gente se quede enganchada. Algo nuevo cada segundo, golpes con sonido, acertijos, contadores y remates.
- **Entregar SIEMPRE con cada video (Lady, 2 ene 2027), listo para copiar en el chat y en `PUBLICACION.md`:** Shorts → título y descripción; TikTok → descripción y foto de portada (texto importante entre y=260 y y=1660, porque la cuadrícula recorta). Todo en inglés con su traducción.
- **No repetir:** revisar `CATALOGO_VIDEOS.md` antes de cada video y variar el estilo visual (hay varios; si hace falta, buscar skills en GitHub y revisar código y licencia antes de usarlas).

**Kit propio (`tools/en/`):** `lib.js` (motor de recortes), `pixel.js` (8 bits), `iso.js` (3D isométrico), `build.sh <film> <words> <carpeta> [lib|pixel|iso]`, `voice.py` (control de voz), `mix.py` (música propia: funk, chip o lounge; −14 LUFS), `align_asr.py` y `asr.py` en inglés; render con `tools/hd_render.cjs`. ElevenLabs entrega el tiempo de cada palabra en `creative_get_flow_run_status` (campo `words`): usarlo para los subtítulos. Ejemplo: `tools/en/gift_card/film.js`.

Proyecto de Lady, independiente de TITÁN HOLDING y NAS100. YouTube Shorts en inglés, público de EE. UU.
**Nicho:** la plata escondida detrás de cosas cotidianas (cómo gana plata lo que usamos todos los días).

## Forma de trabajar
- **Lady no habla inglés: no puede corregir el texto ni la pronunciación.** El control de calidad del inglés es responsabilidad total de la sesión.
- Hablarle siempre en español colombiano, con lenguaje neutro de género. Todo texto en inglés (ideas, guion, títulos, descripciones, textos en pantalla, respuestas a comentarios) se le entrega con su traducción al español al lado.
- Ser claro sobre lo que no se puede garantizar: una revisión automática no reemplaza a una persona nativa. Si algo queda con duda, decirlo.
- No inventar datos: cifras exactas, con fuente primaria cuando exista, país y fecha. Ejemplos hipotéticos marcados («Example»). Leer la fuente, no solo la prensa.
- No voces reales clonadas ni imitadas; no servicios de pago nuevos. No copiar canales ni creadores. Sin logos de marcas. No acusar a empresas: solo hechos verificables y citados.
- Nada de recomendaciones de inversión. Nada en serie ni con plantilla repetida: YouTube no monetiza contenido repetitivo o masivo. Cada video debe variar en historia, escenas y estructura.
- No llevar la firma «TITÁN HOLDING», ni su voz (Juan), ni su música. Identidad propia (paleta, tipografía y nombre) con las mismas herramientas.

## Control obligatorio del inglés (antes de gastar créditos)
1. Guion en inglés estadounidense natural y hablado, de 5.º a 7.º grado; sin traducciones literales del español ni modismos dudosos.
2. Segunda lectura de cero, línea por línea: gramática, naturalidad, ambigüedad, dobles sentidos y términos ofensivos. Anotar los cambios.
3. Traducir el guion final de vuelta al español para que Lady compruebe que dice lo que quiere.
4. Lista de pronunciación: nombres propios, siglas, cifras, monedas y homógrafos (read, lead, live, minute, close). Escribir los números en palabras («nineteen dollars», no «$19»).

## Control obligatorio de la voz (después de generar)
1. Transcribir con Whisper en `language="en"` y comparar palabra por palabra contra el guion. Listar TODA diferencia.
2. Que Whisper acierte no prueba que suene bien: suele corregir una palabra mal dicha. Por eso, transcribir aparte, recortadas y sin contexto, las palabras de la lista de pronunciación, los nombres y las cifras.
3. Revisar cortes, palabras repetidas, silencios raros, ritmo y cambios de acento.
4. Si falla una palabra, regenerar solo esa frase (o escribirla de otra forma), no todo. Avisar los créditos.
5. Entregar a Lady un «reporte de inglés»: palabras revisadas, diferencias, correcciones y dudas.
6. Recomendado antes de publicar el piloto: que una persona nativa o con inglés avanzado lo escuche 1 minuto.

## Herramientas (en `tools/`, hechas para español)
- Kit: `hd_lib.js`, `hd_build.sh`, `hd_render.cjs`, `hd_mix.py`, `hd_voice.py`, `hd_entrega.sh`, `tighten.py`, `qa_video.py`. Ejemplos de escenas: `tools/ped/film.js`, `tools/ctp/film.js`, `tools/gsl/film.js`.
- **No modificar las herramientas compartidas: TITÁN las usa a diario.** Crear copias en `tools/en/`.
- Adaptar en la copia: `asr.py` y `align_asr.py` (`language="es"` → `"en"`, y su conversión de cifras a palabras en español), `sync_check.py`, la firma «TITÁN HOLDING» de `hd_lib.js`, el prefijo `TITAN_` de `hd_entrega.sh` y los cierres en español. El modelo Whisper small instalado es multilingüe.
- Formato de cifras de EE. UU.: $1,000.50 (coma para miles y punto para decimales).

## Formato
Vertical 1080×1920, 30 fps, 35–60 s, −14 LUFS, subtítulos en inglés de 3 palabras, gancho con cifra o pregunta desde el cuadro 0, un golpe visual cada 1–2 s, cierre con una pregunta. El QC visual de `CLAUDE.md` aplica igual.

## Plan y contexto verificado (2 ene 2027)
- Prueba de 30 días: 3 Shorts por semana (~13 videos, ~14.000 créditos). El plan Creator es de 121.000 al mes y TITÁN usa ~60.000. TITÁN tiene prioridad.
- Desde el 1 feb 2027, un canal nuevo necesita 1.000 suscriptores y 8.000 h en 365 días o 20 M de vistas de Shorts en 90 días; para cobrar Shorts cada mes, 10 M en 90 días: https://support.google.com/youtube/answer/12843009?hl=en
- RPM de Shorts en EE. UU.: ~US$0,33 por 1.000 (AIR Media-Tech). Los Shorts atraen público; los largos son los que pagan.
- Contenido no auténtico: https://support.google.com/youtube/answer/1311392?hl=en

## Ramas
Este proyecto hace commit y push SOLO en `claude/hidden-math`. La rama `claude/dazzling-johnson-ezan3b` es de TITÁN: no tocarla.
