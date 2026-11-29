# NAS100 EDGE LAB · REPORTE SEMANAL #15 (23–27 nov 2026) · semana SIN trades (Lady, 29 nov 2026: «no hicimos trades»). La bitácora sigue en el #033.
# Datos: Nasdaq 100 (índice, referencia del NAS100) · Yahoo Finance (entregas/nas100edgelab/semana15/datos): cierre vie 20: 25.028,98 · lun 23: 26.746,10 (+6,86 %)
#   mié 25: mín. 24.970,66 (−20,38 % vs. máx. 6 oct 31.361,37) → cierre 26.046,90 (+1.076 pts desde el mínimo; −0,64 % en el día) · jue 26 cerrado (Acción de Gracias)
#   Semana de Acción de Gracias: 3 sesiones completas + media jornada.
#   vie 27 (media jornada, cierre 1 p. m. de Nueva York): 26.726,39 (+2,61 %) · semana +6,78 %. Sin dinero ni lotes. (id, voz, subtítulo con | por línea)
# Voz (Kokoro em_alex 0,92 · Explorador): treid = trade. Números en palabras para la voz y en cifras en pantalla.
TK = [
 ("g1", "Esta semana, el laboratorio no abrió ningún treid. Cero operaciones", "Esta semana, el laboratorio|no abrió ningún trade.|Cero operaciones."),
 ("g2", "Fue semana de Acción de Gracias: tres sesiones y media. Y aun así, el Nasdaq cien vivió una semana de extremos", "Fue semana de Acción de Gracias:|tres sesiones y media.|Y aun así, el Nasdaq 100|vivió una semana de extremos."),
 ("a1", "Lunes: subió seis coma nueve por ciento en un solo día", "Lunes: +6,9 %|en un solo día."),
 ("b1", "Miércoles: llegó a estar veinte por ciento abajo de su máximo de octubre", "Miércoles: llegó a estar −20 %|abajo de su máximo de octubre."),
 ("b2", "Y cerró solo cero coma seis por ciento abajo. Más de mil puntos de recuperación en una sesión", "Y cerró solo −0,6 %.|Más de 1.000 puntos de recuperación|en una sesión."),
 ("c1", "Jueves, mercado cerrado por Acción de Gracias. Viernes, media jornada, y otro dos coma seis por ciento arriba", "Jueves, mercado cerrado|por Acción de Gracias.|Viernes, media jornada,|y otro +2,6 %."),
 ("t1", "Balance: el índice subió seis coma ocho por ciento en la semana. Y en la bitácora, cero treids", "Balance: el índice subió +6,8 %|en la semana.|Y en la bitácora, cero trades."),
 ("l1", "Uno: sin operaciones, no hay puntos que sumar ni que restar. La bitácora sigue en el treid treinta y tres", "Uno: sin operaciones, no hay puntos|que sumar ni que restar.|La bitácora sigue en el trade #033."),
 ("l2", "Dos: en semanas así, un solo día puede moverse más de mil puntos. El riesgo se mide antes de entrar, no después", "Dos: en semanas así, un solo día|puede moverse más de 1.000 puntos.|El riesgo se mide antes de entrar,|no después."),
 ("l3", "Tres: operar no es obligatorio. Una semana sin treids también queda registrada", "Tres: operar no es obligatorio.|Una semana sin trades|también queda registrada."),
 ("x1", "No buscamos operar todos los días. Buscamos ventaja estadística", "No buscamos operar todos los días.|Buscamos ventaja estadística."),
]
SH = [
 ("s1", "Semana de Acción de Gracias: cero treids en el laboratorio", "Semana de Acción de Gracias:|cero trades en el laboratorio."),
 ("s2", "Y el Nasdaq cien, lunes: más seis coma nueve por ciento en un día", "Y el Nasdaq 100, lunes:|+6,9 % en un día."),
 ("s3", "Miércoles: veinte por ciento abajo de su máximo, y al cierre, quedó casi igual", "Miércoles: −20 % abajo de su máximo,|y al cierre, quedó casi igual."),
 ("s3b", "Más de mil puntos de recuperación en una sola sesión", "Más de 1.000 puntos de recuperación|en una sola sesión."),
 ("s4", "Jueves, mercado cerrado. Viernes, media jornada: más dos coma seis por ciento", "Jueves, mercado cerrado.|Viernes, media jornada:|+2,6 %."),
 ("s5", "Balance: más seis coma ocho por ciento en la semana, y cero operaciones en la bitácora", "Balance: +6,8 % en la semana,|y cero operaciones en la bitácora."),
 ("s6", "Sin treids, no hay puntos que sumar ni que restar. El riesgo se mide antes de entrar", "Sin trades, no hay puntos|que sumar ni que restar.|El riesgo se mide antes de entrar."),
 ("s7", "Operar no es obligatorio", "Operar no es obligatorio."),
 ("s8", "Buscamos ventaja estadística", "Buscamos ventaja estadística."),
]
GAP = {"g1": 0.2, "a1": 0.35, "b1": 0.35, "c1": 0.35, "t1": 0.35, "l1": 0.35, "l2": 0.35, "l3": 0.35, "x1": 0.35,
       "s1": 0.2, "s2": 0.3, "s3": 0.3, "s3b": 0.3, "s4": 0.4, "s5": 0.45, "s6": 0.45, "s7": 0.5, "s8": 0.45}
ON_SCREEN = {}
