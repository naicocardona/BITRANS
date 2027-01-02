# BITRANS · memoria de trabajo (leer siempre al iniciar)

## Primer paso de cada sesión
1. Ejecutar `bash tools/restaurar.sh`. Instala la verificación de voz (Whisper) y la voz local (Kokoro, con sherpa-onnx < 2, porque la 2.x rompe el español). Crea el taller en `/home/user/bitrans_work`.
2. Trabajar desde `/home/user/bitrans_work`. Todos los armadores lo usan, o `BITRANS_WORK` si está definida.
3. Nunca dejar herramientas, voces, guiones ni proyectos solo en carpetas temporales. Las herramientas van en `tools/`. Las voces originales (mp3 de ElevenLabs), los `words.json`, los guiones y las entregas van en `entregas/<proyecto>/`.
4. Hacer commit y push al terminar cada entrega en la rama `claude/dazzling-johnson-ezan3b`.

## Persona y forma de trabajar
- Lady, cofundadora. Responder en español con tono colombiano y lenguaje neutro de género.
- **No repetir temas (20 dic 2026, Lady):** antes de proponer ideas, revisar `entregas/titan/CATALOGO_VIDEOS.md` y `entregas/titan/*/guiones.py`. Agregar cada video nuevo al catálogo al entregarlo.
- **Cantidad de videos (20 dic 2026, Lady):** de lunes a sábado, 2 videos diarios; los domingos, solo 1.
- **Respuestas a comentarios de TikTok (15 dic 2026, Lady):** sin corazones (💛❤️ ni ningún emoji de corazón). Datos siempre correctos y verificados, porque la gente confía en ellos. No nombrar apps ni brokers (no hay publicidad paga).
- Sus palabras: «no podemos tener errores», «que no se te olvide nada», «siempre mejorar cada video», «que sea más automático». Ella edita al final; la idea es que todo salga bien a la primera.
- Proyectos independientes, cada uno con sus reglas: TITÁN HOLDING, NAS100 EDGE LAB, LUKAS, NUVA.
- **Canal en inglés «The Hidden Math» (nombre provisional; 2 ene 2027, Lady):** se trabaja en OTRO chat y en la rama `claude/hidden-math`, para no mezclarlo con TITÁN. Reglas: `entregas/hidden_math/BASES.md`. Si la sesión es de ese canal, mandan esas reglas (idioma, voz, firma y rama) sobre las de TITÁN.
- **Este equipo es solo para hacer videos**, cuando Lady trae una idea (7 nov 2026). El resto del trabajo de LUKAS y NUVA (app, guías, prototipos, anuncios) lo hace ella desde su computador: no pedirlo, rescatarlo ni archivarlo aquí.
- No inventar datos: cifras exactas y con fuente. Los ejemplos hipotéticos se marcan como tales.
- **Peso:** los videos para redes se exportan en máxima calidad (crf 18), aunque pesen más de 30 MB; Lady lo autorizó el 7 nov 2026. Límite práctico: menos de 100 MB por archivo, que es el máximo de GitHub.
- No clonar ni imitar voces reales. No activar servicios de pago, no enviar grabaciones de Lady a terceros y no aceptar analítica por ella. ElevenLabs sí está autorizado (plan pago).
- No copiar el estilo de creadores o canales específicos; TITÁN tiene identidad propia.
- Videos de referencia que trae Lady (12 nov 2026): son solo para entender de qué trata el tema; todo se hace con el estilo propio de TITÁN, nada de copias (ni look, ni personajes, ni frases).
- La comunidad de TITÁN compra acciones de EE. UU.: los temas de impuestos y reglas de EE. UU. (IRS, retenciones, herencias) sí aplican; se explican para quien invierte desde Colombia y con fuente.
- El correo de Lady solo sirve para identificarla; nunca se envía a servicios.

## TITÁN HOLDING
- Bases oficiales: `entregas/titan/TITAN_BASES_DE_CONTENIDO.md`.
- **Estilo oficial desde el 3 nov 2026:** animación plana ilustrada con personas genéricas que caminan, hacen cosas y reaccionan. Nunca personas reales ni el avatar de TITÁN.
  - Paleta: navy, marfil, dorado, lavanda y violeta.
  - Cada frase es una escena con acción.
  - Transiciones: zoom hacia pantallas, ventanas o pines; círculo dorado; barrido; periódicos volando; sacudida.
  - Siempre hay vida en pantalla y se usan contornos de mapas reales.
- **Voz:** ElevenLabs Juan, `voice_id FA1FBP9TKxnBiw45fHmS`, modelo `eleven_v4`.
  - Una toma por guion (`generations_count` 1). Calcular antes los créditos (~1 por carácter).
  - Verificar con `tools/asr.py`.
  - Acortar pausas con `tools/tighten.py` (0,32). Nunca acelerar la voz.
  - Escribir los números en palabras para la voz y en cifras en pantalla.
- **Formato:** vertical 1080×1920 a 30 fps.
  - **UN SOLO VIDEO para TikTok y Shorts (decisión de Lady, 10 dic 2026, para ahorrar créditos, ~550 por video):** desde el video siguiente a «Lo que nadie ve» / «El que se queda», cada tema es un único video de **60–75 s** (YouTube acepta Shorts de hasta 3 min) con una sola voz de Juan (~900–1.100 créditos). `guiones.py` solo define TK y `voz/` solo lleva `tiktok_juan.mp3`; `hd_entrega.sh` entrega `TITAN_<NOMBRE>_TikTok_y_Shorts.mp4/.srt` + portada. PUBLICACION.md trae un texto para TikTok y otro para Shorts.
  - **Como ahora es uno solo, tiene que quedar mejor editado (Lady):**
    1. Antes de animar: hoja de escenas con un golpe visual cada 1–2 s y gancho fuerte en los 3 primeros segundos (cifra o pregunta en pantalla desde el cuadro 0).
    2. `PREVIEW=1 bash tools/hd_entrega.sh …` → revisar la grilla de 24 cuadros. Hasta 3 rondas de corrección (ciclo de motion-reel) antes del render final.
    3. En cada ronda revisar: nada tapa caras (sellos y tarjetas lejos de las cabezas), títulos sin chocar con «TITÁN HOLDING», ninguna tarjeta en blanco esperando la cifra, cierres nocturnos con movimiento y transiciones que no se repiten seguidas.
    4. Duración: 60–75 s. Si el guion pasa de ~1.000 caracteres, recortar el texto, no acelerar la voz.
  - Antes de esta decisión: TikTok de 60–90 s y Short propio de 35–60 s con su propia voz.
  - Titular desde el primer cuadro, sin intro de logo.
  - Subtítulos sincronizados de 3 palabras.
  - CTA y «Contenido educativo. No es una recomendación de inversión.»
  - −14 LUFS.
- **Armado:** `tools/build_dem.py` + `tools/dem.js` + `tools/dem_scenes.py` son la plantilla más reciente.
  - Personajes: `tools/flat_scenes.py:fig()`.
  - Subtítulos y anclas: `tools/tq_anchors.py`.
  - Música original: `tools/bed_music.py`. Efectos: `tools/sfx_mix.py`. Mezcla: `tools/mix_dem.py`.
  - Portadas: `tools/cover_dem.py`.
- **Plantilla para paquetes (largo 1920×1080 + verticales con escenas compartidas), desde el paquete Nasdaq (nov 2026):**
  - `tools/nq_scenes.py`: escenas 1080×1080 reutilizables.
  - `tools/nq_voice.py`: une la voz, añade pausas de lectura y genera el texto en cifras.
  - `tools/build_nq.py`: planes por formato con anclas, más un QC de tiempos que detiene el armado.
  - `tools/nq.js`: motor de efectos por datos con cámara por tramos.
  - `tools/mix_nq.py`, `tools/cover_nq.py`, `tools/srt_nq.py`.
  - Si un brief pide su propia paleta o firma (sin logo), se respeta.
- **Lecciones del paquete Nasdaq:**
  - Las anclas de una palabra pueden repetirse («Primera:» coincide con «por primera vez»): usar el parámetro `after`.
  - Nada puede dibujarse encima de las cifras (por ejemplo, un piso tapando la píldora +25 %).
  - Las tarjetas de cada escena deben llegar junto con la transición; nada de escenarios vacíos mientras la voz arranca.
  - Las etiquetas «hipotético» se mantienen visibles toda la escena, aunque la cámara se acerque.
  - Verificar siempre los datos del brief: el S&P de 2022–2023 daba +0,08 %, no −0,18 %.
- **Pedido de Lady (7 nov 2026) para TODOS los videos nuevos:** más movimiento para la retención, con más animaciones, más transiciones y más cosas impactantes que generen curiosidad («morbo en el buen sentido»).
  - Cada 1–2 s debe pasar algo: un golpe visual, un zoom con sacudida, una cifra que estalla, un objeto que vuela o un personaje que reacciona.
  - Variar las transiciones y que no se repitan seguidas.
  - Ganchos visuales fuertes en los primeros 3 s.
- **Sincronía de subtítulos:**
  - Alinear con `tools/align_asr.py`, que usa Whisper por tramos; `nq_voice.py` ya lo usa. El reparto por letras se desvía en secciones largas.
  - Verificar siempre con `python3 tools/sync_check.py voz.wav words.json`: la coincidencia media debe ser de 0,85 o más y sin ventanas desfasadas.
  - Al insertar pausas, cada palabra se corre solo con las pausas anteriores a su tiempo original. Antes había doble conteo, y eso causó el desfase del YouTube Nasdaq desde el 4:40.
- **Cámara sin trabas:** animar el `viewBox` del SVG, no el `transform` de un div; el desplazamiento lento del div salta de a un píxel. El motor `nq.js` también limita la cámara para que nunca salga del recuadro. Detector: `tools/stutter.py`.
- **Revisión cuadro por cuadro antes de entregar:** `python3 tools/qa_video.py video.mp4` detecta cuadros negros, momentos quietos de más de 2 s, volumen y silencios.
- **Skills de animación (desde el 7 nov 2026):** procedencia en `tools/skills/PROCEDENCIA.md`.
  - Para TITÁN se usa `hand-drawn-canvas-animation`: personajes y objetos dibujados a mano en Canvas, con lápiz, tinta o risografía.
  - Va como capa adicional sobre el pipeline actual, que se mantiene: voz de Juan, align_asr, sync_check, cámara viewBox, qa_video, −14 LUFS y cifras exactas.
  - Siempre en la paleta de TITÁN, con personas genéricas y sin mascotas de terceros (por ejemplo, Clawd de painted-animation).
  - Antes de animar el video completo, aprobar una toma piloto.
  - `motion-reel` aporta el ciclo de crítica: tira de cuadros consecutivos y hasta 3 rondas de corrección.
  - Plantilla del estilo dibujado (piloto interés compuesto): `tools/ic/`. `guion` → `voice.py` → `film.js` (escenas con anclas A(frase, after)) → `build.sh` → `tools/hd_render.cjs` → `mix.py`.
    - `tools/hd_render.cjs` renderiza en paralelo a 30 fps con Playwright. También genera grilla, cuadros sueltos y portada, y exporta los efectos.
    - Se detiene si hay anclas ambiguas.
    - El film corre a 24 fps lógicos estirados ×1,25 → 30 fps reales.
  - **Estilo híbrido aprobado por Lady (7 nov 2026, «interés compuesto»):** trazo dibujado más rasgos del plano anterior.
    - Tarjetas navy con cifras doradas (`pill`), rellenos planos, personas grandes y fondo con puntos y manchas en paralaje.
    - Escenas navy para tablas y cierres.
    - Plantilla: `tools/ic/film_final.js`, con constructores de escena con anclas por versión (TikTok y Short desde el mismo archivo), `build_final.sh`, `voice_final.py` y `mix_final.py`.
    - La mezcla tiene una segunda pasada a −14,0 LUFS exactos.
  - **Kit genérico del estilo híbrido (desde Nvidia, 9 nov 2026):** cada video nuevo solo escribe sus escenas.
    - `tools/hd_lib.js`: piezas comunes (trazo, tarjetas, personas, subtítulos y 6 transiciones, entre ellas «news», periódicos volando).
    - `tools/hd_build.sh`: arma el film.
    - `tools/hd_render.cjs`: render.
    - `tools/hd_mix.py`: voz + música + efectos, −14 LUFS en 2 pasadas, MP4 y SRT.
    - Ejemplo de escenas: `tools/nv/film.js`.
    - `tools/hd_voice.py <entrega> <sub>` (nov 2026): voz genérica; `guiones.py` define SH, TK, MAP y PAUSAS opcionales. Ejemplos: `tools/gota/`, `tools/arr/`.
    - `hd_mix.py` deja sus .wav temporales junto a la salida: mezclar en el taller y copiar a `entregas/` solo el mp4 y el srt.
    - `hd_render.cjs`: `--grid` y `--cover` son llamadas aparte (no generan el video).
    - **Entrega en un paso (17 nov 2026):** `bash tools/hd_entrega.sh <entrega> <sub> <film.js|build.sh> <prefijo_música> <NOMBRE>` hace mp3 de Juan → tighten → hd_voice → sync_check → render → mezcla → qa_video → portada, y copia mp4, srt y portada a la entrega. Se detiene si la primera palabra no arranca en 0 s.
    - **Corrección por tramos (23 nov 2026):** si `sync_check` marca una ventana desfasada, medir los tramos de voz reales (energía + Whisper por tramo) y declarar `RETIME = {"tk"|"sh": [(frase exacta, inicio, fin[, sección que abre])]}` en `guiones.py`. `hd_entrega.sh` lo aplica solo con `tools/retime_words.py` después de `hd_voice`. Si se agregan `PAUSAS` antes de esos tramos, correr los tiempos en la misma cantidad. Ejemplo: `entregas/titan/te_alcanza_justo/guiones.py`.
    - En los `film.js` del kit no se pueden usar los nombres `S`, `cx` ni `cy`: ya existen en `core.js` y rompen el render («Identifier has already been declared»).
    - `align_asr.py`: un tramo con voz que Whisper transcribe mal (p. ej. «Apple Balm Mascot») se une al siguiente; antes, los subtítulos del Short de Apple arrancaban 1,4 s tarde.
    - `hd_render.cjs --grid 24` y `--cover` escriben en el 2.º argumento (salida), no en el que sigue a la bandera.
    - Plan ElevenLabs Creator desde el 17 nov 2026 (Lady). Un video diario (TikTok + Short) gasta ~1.500–1.800 créditos.
    - **Aprobado por Lady (17 nov 2026), desde el próximo video con personajes:** voces diseñadas desde cero para los personajes (frases cortas; Juan sigue de narrador; nunca imitar voces reales) y 2 tomas solo del gancho para escoger la mejor. Antes de generar, decirle los créditos exactos (`estimate_only`). Luego Lady compara la retención en TikTok.
    - **Decisión de Lady (17 nov 2026):** los videos largos quedan en pausa hasta tener una buena cantidad de suscriptores (el de «100 dólares al mes» ya está hecho). Plan: 2 videos diarios (TikTok + Short). **Opción elegida (reemplazada el 10 dic 2026 por el video único):** el Short sigue con su propia voz; 2 tomas del gancho y voces de personajes solo en los videos donde suman (reflexiones, familia, noticias como GTA VI) ≈ 105.000 créditos/mes, ~16.000 de margen. Gasto real por video: 1.530–1.750 sin extras; ~2.050 con 2 tomas del gancho y personajes.
    - **Presupuesto mensual (121.000 créditos):** mínimo 2 videos largos al mes (~10.000 créditos cada uno, ~10 min). Cuenta: 30 diarios × ~1.700 = ~51.000 · voces de personajes ~12.000 · tomas del gancho ~4.500 · 2 largos ~20.000 → ~88.000; quedan ~33.000 de margen. Efectos de sonido: se generan una vez y se guardan en `tools/` para reutilizarlos. Doblaje a otros idiomas: por ahora no.
  - **Reflexión con varios personajes (17 nov 2026):** Lady prefiere varios personajes del kit híbrido (como los videos de siempre) antes que una sola persona de cerca. Plantilla: `tools/env/film.js` (mesa familiar con burbujas, «tú» con camiseta dorada).
  - **Reflexiones y videos emotivos (12 nov 2026):** Lady rechazó la versión «escalera» (persona pequeña y lejana: «no me identifico»). Aprobó el estilo «escenas de cerca»: `tools/ref2/` (`paint.js` con `closeFace`, `backView`, manos, lluvia, grano; `film.js`; `build.sh`). Personaje A1: pelo corto y camiseta básica negra. Antes de animar, mostrar 3 imágenes fijas para aprobar.
  - Mapas reales: `tools/geo/` (Natural Earth vía world-atlas, ISC). Ejemplo de uso: `tools/her/build.sh`, que inyecta `GEO`.
  - **Pronunciación de Juan (ElevenLabs):** escribir «Envidia» (Nvidia), «Yensen Huang» (Jensen Huang) y «es y pe quinientos» (S&P 500; Lady, 3 dic 2026: se dice «S y P», no «ese ene pe»). En pantalla se corrigen con el MAP de `voice.py`.
  - Si un brief dice «no gastar créditos», igual se usa Juan de ElevenLabs. Lady lo confirmó el 9 nov 2026: «usa elevenlabs como siempre, con las de titan».
  - `align_asr.py` convierte las cifras de Whisper a palabras («10,800», decimales «4,3 %» y «SNP»/«SyP»/«S y P» → «es y pe»; `hd_voice.py` ya pone «S&P 500» en pantalla). Así `sync_check` deja de bajar en los videos con números.
- Mejoras aprobadas por evaluar (inspiradas en la skill claude-animated-shorts, solo técnicas, MIT):
  - QA cuadro por cuadro (negro, blanco, congelado, saltos, volumen): **hecho**;
  - cámara que nunca queda quieta y sacudidas en golpes;
  - profundidad (fondo desenfocado y capas con paralaje);
  - efectos de sonido sincronizados con eventos;
  - piloto 3D opcional de una escena.

## NAS100 EDGE LAB
- Bases: `entregas/nas100edgelab/NAS100EDGELAB_Prompt_Maestro.md`.
- El Explorador siempre es el único personaje, sobre el fondo de laboratorio ilustrado (tubos de neón, consola con radar, piso escaneado).
- **Nunca mostrar dinero ($$$) ni lotes**, aunque el brief lo pida: van tapados con etiquetas de diseño desde el primer cuadro, también en portadas y miniaturas.
- Voz A: Kokoro em_alex, sid 29, velocidad 0,92 (`tools/tts_local_any.py 29 0.92 salida.wav "texto"`) más la cadena ffmpeg de `tools/t027/assemble.py`. TikTok a −16 LUFS y Shorts a −14 LUFS.
- No generar el siguiente trade hasta que Lady apruebe el anterior.
- Plantillas: `tools/build_t027.py`, `tools/t027.js`, `tools/t027.css`, `tools/mix_t027.py`, `tools/t027/`.
- **Plantilla más reciente para un trade (TRADE #028, 9 nov 2026):** `tools/t028/` (`script.py` y `assemble.py`), `tools/build_t028.py`, `tools/t028.js`, `tools/mix_t028.py` y `tools/cover_t028.py`.
  - Medidor de score con la marca del mínimo.
  - Tapas por comprobante: lote, dinero y Δ/%.
  - Render: `npx hyperframes render --fps 30 --output ...`.
- **Subtítulos NAS:** usar `nas_common.align_parts`, que ubica los cortes de línea con Whisper y cuenta las cifras como se pronuncian. El reparto por letras adelantaba casi 2 s las frases con números («446»).
- La voz del Explorador siempre es la voz A: Kokoro em_alex 0,92 más la cadena de voz. Lady lo recordó el 9 nov 2026.

- **Portadas (17 nov 2026, Lady):** de ahora en adelante una sola portada por video, la de TikTok (en Shorts no se puede subir). Aplica a TITÁN y NAS100.

## QC automático antes de entregar (obligatorio)
- Nada fuera del encuadre y nada tapando caras; textos arriba, subtítulos abajo y personajes en la franja media.
- Nada quieto más de 2 s y ningún cuadro vacío entre escenas. Revisar las transiciones en el video final con ffmpeg, no solo con snapshots.
- Los lugares clave se muestran de cerca.
- En NAS, el dinero y los lotes quedan tapados desde el primer cuadro.
- Verificar cifras, fechas, voz (ASR), LUFS, duración con el audio final y peso de cada archivo.
- `npx hyperframes check` sin errores.
- Portada: abrirla y mirarla antes de entregar. Ningún texto a medio escribir (tomarla después de que terminen las animaciones de texto) y con el momento más fuerte del video, no siempre el primer cuadro (lección de la reflexión, 12 nov 2026).

## Notas
- Short 2 del paquete Nasdaq: desfase leve de subtítulos (~1 s) entre los segundos 10 y 15. Lady decidió dejarlo así (7 nov 2026). En los videos siguientes, `sync_check.py` es obligatorio antes de entregar.
- Las voces originales de «demócratas» ya están en `entregas/titan/democratas_wallstreet/voz/`. Desde ahora, guardar siempre los mp3 de ElevenLabs en `entregas/.../voz/` el mismo día: sus enlaces de descarga vencen.
- Las voces de NU solo están en el flujo de ElevenLabs «TITÁN · NU y las elecciones · Narraciones».
- **Enfoque de contenido (13 nov 2026, Lady):** TITÁN es un fondo de inversión. El contenido se queda en inversiones y diversificación, sin salirse a temas de vivienda o consumo. Se mantiene el formato que funcionó en «¿Arrendar o comprar?» (1.000 visitas en 3 h en TikTok): una creencia popular, la cuenta con números reales y «depende, haz tu cuenta». Siempre educativo: sin prometer rentabilidades ni invitar a invertir en el fondo.
- **Qué funciona en TITÁN (16 nov 2026, vistas en TikTok):** gota a gota 4.825; arrendar 1.403; los demás entre 180 y 650. Lady publica un video diario y alterna dos líneas: A) acciones e inversiones con dato curioso; B) plata del día a día y ahorro (costos escondidos, números reales, sin vender humo). **No hacer videos de datos macro** (PIB, cifras del DANE, etc.): a mucha gente no le interesan.
- **Noticias actuales (19 nov 2026, Lady):** también sirven las noticias del momento que mueven a los mercados (p. ej., un encuentro de los presidentes de EE. UU., Rusia y China). Verificarlas con fuente y fecha, explicar qué puede significar para quien invierte sin predecir el mercado, y no confundirlas con «datos macro» (PIB, DANE), que siguen descartados.
- **Ya publicados (Lady, 22 nov 2026: «ya no tengo contenido represado»):** los 5 adaptados de sus referencias. Desde ahora, crear videos nuevos cada día.
- **Videos adaptados (publicados) (19 nov 2026), adaptados del tema de 5 referencias de Lady:** `entregas/titan/palas_fiebre`, `hacer_plata_riqueza`, `regla_cerrajero`, `sueldo_techo`, `tiempo_o_plata` (TikTok + Short + portada + PUBLICACION.md cada uno). Kit: `tools/pal|riq|cer|sue|tie/film.js`.
- Serie «La cuenta que nadie hace»: ya está hecha (una acción vs. diversificar, momento perfecto, US$100 al mes, comisión del 1 %, dólar, gigantes 2006). Ver `entregas/titan/CATALOGO_VIDEOS.md`.
- **Pendiente (17 nov 2026, otro canal de clips):** Lady quiere un canal aparte de clips. Solo con permiso: no resubir contenido de otros creadores (p. ej., Westcol) sin autorización escrita; no se encontró programa público de clips de Westcol. Opciones: campañas pagadas de clips (Whop, Clip Tech), alguien del equipo que juegue y grabe (revisar antes la política de videos de Rockstar) y videos propios de datos de GTA 6 en el estilo TITÁN. Bajar videos por enlace (yt-dlp) fue bloqueado por el sistema de seguridad de la sesión: pedir el archivo o que Lady autorice.
- Auditoría del 7 nov 2026: `AUDITORIA_RESPALDO.md`. Revisar sus pendientes al inicio de cada sesión hasta que estén cerrados.
- **Cuenta personal de Lady (20 nov 2026):** también se le hacen videos para su TikTok personal (no TITÁN ni NAS100), p. ej. «rojo/verde» frente a las pantallas (`entregas/personal/rojo_verde/`). La música de tendencia la pone ella en TikTok con «Usar este sonido»; se entrega sin música.
- **Lección de «Apple vs. Colombia» (20 nov 2026, comentario en TikTok):** no mezclar en el gancho un valor acumulado (valor en bolsa) con un flujo anual (PIB). Comparar lo mismo con lo mismo: bolsa con bolsa, o ventas con PIB (citando la fuente). Si se usa una comparación para dimensionar, aclararlo en los primeros 5 s y también en el Short.
- **Referencias pendientes de Lady (22 nov 2026, «tenerlos pendientes para cuando los veas necesarios»):** en `entregas/titan/referencias_pendientes/`. Solo el tema, con estilo TITÁN y nada copiado.
  - `ref_el_elegido.mp4`: reflexión de superación («nadie recuerda al que lo tuvo fácil», caídas y levantadas, el camino no es recto). Para una reflexión con varios personajes (plantilla `tools/env/`), llevada a la disciplina de invertir.
  - `ref_si_te_alcanza_justo.mov`: «si te alcanza justo, no te alcanza»: vivir al día vs. ganar poco, imprevistos (llanta, mascota, muela), «importa cuánto te sobra». Línea B: colchón para imprevistos, con cifras de ejemplo marcadas como hipotéticas.
- **Advertencia de TikTok (1 dic 2026, video «Baloto 99.000 años»):** TikTok lo marcó por juegos de azar aunque el video desincentiva apostar. Desde ahora, en TikTok no se usan marcas de loterías o apuestas (Baloto, chance, casinos), ni tómbolas, balotas, tiquetes o premios en pantalla o portada. Si el tema es probabilidad o apuestas, decir «la lotería» y usar calendarios, relojes o gráficos. Lady apeló; existe una versión sin marca en `entregas/titan/baloto/tiktok_sin_marca/` (`tools/bal/film_tt.js`), que solo se sube si la apelación sale mal y unos días después. Nunca resubir el mismo video marcado.
- **Retención (30 nov 2026):** los videos se estancaron en 500–700 vistas. Lady pidió temas más interesantes, con morbo y la cifra fuerte en el gancho, y cerrar SIEMPRE con una pregunta para los comentarios. La duración se mantiene.
- **Noticia de la Fed (9 dic 2026):** «Mañana la Fed decide» tenía 1.431 vistas y 49 me gusta a las 10 h, por encima del rango de 500–700. Las noticias con fecha y hora concretas («mañana a las 2:00 p. m.») funcionan; vale hacerles seguimiento el mismo día con el resultado verificado.
- **«¿Cuánto te queda del mínimo?» (13 dic 2026): 18.000 vistas y 272 me gusta en ~19 h**, el mejor resultado reciente. Confirma que los temas de plata del bolsillo en Colombia (nómina, mínimo, descuentos) son los que más funcionan. Lección de los comentarios («¿cuál es el punto?»): decir la conclusión en los primeros 5 s (p. ej., «y buena parte de esa plata es tuya») y no solo al final. Cuidar el tono: no sugerir que el trabajador «recibe de regalo» lo que paga la empresa. Segundo comentario (Eli, 14 dic): la audiencia es sobre todo de trabajadores y se ofende si el video suena a «qué caro es tener empleados». En temas de nómina, contar desde el lado del trabajador («cuánto vale tu trabajo», «lo que es tuyo y puedes exigir») y evitar frases que suenen a quejarse del costo laboral.
- **Enfoque de inversión siempre (14 dic 2026, Lady):** «¿Cuánto te queda del mínimo?» llegó a 70.000 vistas y 1.000 me gusta, pero TITÁN es un fondo de inversión: los temas de plata del bolsillo (nómina, cesantías, congresistas, etc.) sirven de gancho, pero cada video debe llevar al tema de invertir (qué hacer con lo que sobra, interés compuesto, diversificar, rentabilidad del fondo de cesantías o pensiones) sin prometer rentabilidades ni invitar a invertir en el fondo. No abrirse a temas sueltos de política o laborales sin ese puente.
- **«Mañana cambian 5 cosas en tu plata» (31 dic 2026): 117.600 vistas, 1.379 me gusta y 34 comentarios en menos de un día**, el mejor resultado hasta ahora. Fórmula: lista numerada de cambios al bolsillo, con fecha concreta («mañana»), cifras exactas y pregunta «¿cuál te pega más?». Los comentarios piden más datos del bolsillo (gasolina, energía).
- **Lección del IVA a pedidos (2 ene 2027):** el video de los 5 cambios (31 dic) dijo que los pedidos del exterior de hasta US$200 «no pagaban» IVA. Impreciso: la exclusión solo cubría a EE. UU.; lo de China ya debía pagarlo. Antes de decir «antes no pagaba», leer la norma derogada, no solo la prensa.
- **Créditos (1 ene 2027):** ElevenLabs quitó el descuento del 50 %: cada voz cuesta otra vez ~1.000–1.100 créditos.
- **Salario mínimo 2026 (verificado 25 nov 2026):** $1.750.905 por el **Decreto 0159 de 2026 (transitorio)**, porque el Consejo de Estado suspendió el 1469 de 2025. Auxilio de transporte: $249.095 (Decreto 1470 de 2025). Citar el 0159, no el 1469.
- Hay que avisarle a Lady en cuanto algo requiera una acción suya desde el computador; ella lo pidió así.
- El repositorio `naicocardona/lukas-app` es el código de la app LUKAS (otro equipo); no guardar videos ahí.
- `tools/sfx_mix.py` y `tools/tts_local_any.py` se reconstruyeron el 7 nov 2026 con la misma interfaz (las originales se perdieron en una carpeta temporal). Las demás herramientas se recuperaron textuales. Las fuentes, el logo y GSAP están en `tools/kit/tq-3d/`.
