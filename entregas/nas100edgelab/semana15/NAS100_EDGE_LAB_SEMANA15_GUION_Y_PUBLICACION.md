# NAS100 EDGE LAB · Reporte semanal #15 (23–27 nov. 2026) · semana de Acción de Gracias sin trades

Esta semana no hubo trades (Lady, 29 nov. 2026). La bitácora sigue en el #033. El video no dice por qué no se operó: solo lo registra.

| Archivo | Formato | Duración | Peso |
|---|---|---|---|
| `NAS100_EDGE_LAB_SEMANA15_TIKTOK.mp4` | 1080×1920 · 30 fps · −16 LUFS | 66,3 s | ~17 MB |
| `NAS100_EDGE_LAB_SEMANA15_SHORTS.mp4` | 1080×1920 · 30 fps · −14 LUFS | 40,1 s | ~12 MB |
| `NAS100_EDGE_LAB_SEMANA15_PORTADA.jpg` | «0 TRADES» · «SEMANA DE ACCIÓN DE GRACIAS» · «NASDAQ 100: +6,8 %» · «REPORTE #15» | — | — |

## Datos usados (Nasdaq 100, índice de referencia del NAS100 · Yahoo Finance · copia en `datos/`)
- Cierre vie. 20 nov.: 25.028,98.
- **Lun. 23:** 26.746,10 → **+6,86 %** en el día.
- **Mié. 25:** mínimo 24.970,66 → **−20,38 %** desde el máximo del 6 oct. (31.361,37). Cerró en 26.046,90 (**−0,64 %** en el día): **+1.076 puntos** desde el mínimo.
- **Jue. 26:** mercado cerrado por Acción de Gracias.
- **Vie. 27:** media jornada (cierre a la 1:00 p. m. de Nueva York) → 26.726,39 (**+2,61 %**).
- **Semana:** **+6,78 %**. En total fueron 3 sesiones completas y una media jornada.
- Sin dinero ni lotes en ningún cuadro, y sin capturas de bróker porque no hubo operaciones.

## Guion (voz A del Explorador: Kokoro em_alex 0,92)
- **TikTok:** `tools/s15/script.py` (TK).
- **Short:** `tools/s15/script.py` (SH), con edición propia.
- **Pronunciación:** Whisper verificó todas las frases.

## Texto para publicar
**Título:** Reporte semanal #15: 0 trades en semana de Acción de Gracias

**Descripción:** Esta semana no abrimos operaciones. Fue semana de Acción de Gracias: jueves cerrado y viernes de media jornada. Aun así, el Nasdaq 100 subió 6,9 % el lunes, el miércoles llegó a estar 20 % abajo de su máximo de octubre y cerró casi igual, y terminó la semana +6,8 %. Sin trades no hay puntos que sumar ni que restar: la bitácora sigue en el #033. Contenido educativo · No es asesoría financiera · Operar implica riesgo de pérdida.
#NAS100 #trading #nasdaq #backtesting #disciplina

## Armado reproducible
1. **Voz:**
   - `tools/tts_local_any.py 29 0.92 tts/<id>.wav "<texto>"` por frase de `tools/s15/script.py`;
   - luego `tools/s15/assemble.py` en `$BITRANS_WORK/s15`.
2. **Armado:** `python3 tools/build_s15.py`, `python3 tools/mix_s15.py` y `python3 tools/cover_s15.py`.
3. **Render**, desde `s15-tiktok/` y `s15-shorts/`:
   - `npx -y hyperframes@0.8.134 check`;
   - `npx -y hyperframes@0.9.64 render --fps 30 --output ...`.

## Revisión antes de entregar
- `hyperframes check` sin errores en las dos versiones.
- `qa_video`: sin cuadros negros, nada quieto más de 2 s y sin silencios.
- Cifras verificadas contra Yahoo Finance.
