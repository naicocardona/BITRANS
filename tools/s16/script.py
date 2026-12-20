# NAS100 EDGE LAB · REPORTE #16 (30 nov – 11 dic 2026; actualizado el 14 dic para publicarlo ese día: Lady no lo subió el 9 y sigue sin trades) · TERCERA semana seguida SIN trades (la #15 tampoco tuvo; Lady, 9 dic) (Lady, 9 dic 2026: «el mercado no se ha juntado… es mejor esperar»). La bitácora sigue en el #033.
# Datos: Nasdaq 100 (índice, referencia del NAS100) · Yahoo Finance (entregas/nas100edgelab/semana16/datos)
#   cierre vie 27 nov 26.726,39 → mié 9 dic 26.852,44 (+0,47 %) · máx. jue 3 dic 27.747,08 · mín. lun 7 dic 26.342,65 → recorrido 1.404,43 pts
#   vie 4 dic −2,59 % · lun 7 −1,64 % · mar 8 +0,90 % · mié 9 +0,60 % (día de la Fed: subió 0,25 a 4 %–4,25 %, 2:00 p. m. de Nueva York)
#   jue 10 −3,25 % (cierre 25.980,12; mín. 25.946,64) · vie 11 +1,28 % (cierre 26.312,85) · periodo 27 nov → 11 dic: −1,55 % · recorrido 27.747,08 − 25.946,64 = 1.800,44 pts
#   mié 9, velas de 5 min: 13:55 → 26.775,53 · mín. 15:20 → 26.360,70 (−414,8 pts en 85 min) · cierre 16:00 → 26.852,44 (+491,7 pts en 40 min)
# Sin dinero ni lotes. Voz A del Explorador (Kokoro em_alex 0,92): treid = trade. Números en palabras para la voz y en cifras en pantalla.
TK = [
 ("g1", "Tres semanas seguidas, y el laboratorio no abrió ningún treid. Cero operaciones", "Tres semanas seguidas, y el laboratorio|no abrió ningún trade.|Cero operaciones."),
 ("g2", "No es descuido: las condiciones del sistema no se juntaron. Y mira lo que hizo el Nasdaq cien desde el último reporte", "No es descuido: las condiciones|del sistema no se juntaron.|Y mira lo que hizo el Nasdaq 100|desde el último reporte."),
 ("a1", "Hace dos semanas: el jueves tocó veintisiete mil setecientos cuarenta y siete puntos. Y el viernes cayó dos coma seis por ciento", "Hace dos semanas: el jueves tocó|27.747 puntos.|Y el viernes cayó −2,6 %."),
 ("a2", "La semana pasada: lunes, otro uno coma seis por ciento abajo. Martes, rebote de cero coma nueve", "La semana pasada: lunes,|otro −1,6 %.|Martes, rebote de +0,9 %."),
 ("b1", "Miércoles, día de la Fed. Después del anuncio de las dos de la tarde, el índice cayó más de cuatrocientos puntos en hora y media", "Miércoles, día de la Fed.|Después del anuncio de las 2:00 p. m.,|el índice cayó más de 400 puntos|en hora y media."),
 ("b2", "Y en los últimos cuarenta minutos los recuperó todos. Cerró arriba cero coma seis por ciento", "Y en los últimos 40 minutos|los recuperó todos.|Cerró arriba +0,6 %."),
 ("b3", "Pero al otro día, el jueves, se desplomó tres coma dos por ciento. Y el viernes rebotó uno coma tres", "Pero al otro día, el jueves,|se desplomó −3,2 %.|Y el viernes rebotó +1,3 %."),
 ("t1", "Balance: más de mil ochocientos puntos de recorrido, y el índice terminó uno coma cinco por ciento abajo. Y en la bitácora, cero treids", "Balance: más de 1.800 puntos|de recorrido,|y el índice terminó −1,5 %.|Y en la bitácora, cero trades."),
 ("l1", "Uno: cuando las condiciones no se juntan, no hay treid. Esperar también es una decisión", "Uno: cuando las condiciones|no se juntan, no hay trade.|Esperar también es una decisión."),
 ("l2", "Dos: un día de noticia puede barrerte en las dos direcciones en la misma tarde. El riesgo se mide antes de entrar", "Dos: un día de noticia puede barrerte|en las dos direcciones|en la misma tarde.|El riesgo se mide antes de entrar."),
 ("l3", "Tres: sin operaciones, no hay puntos que sumar ni que restar. La bitácora sigue en el treid treinta y tres", "Tres: sin operaciones, no hay puntos|que sumar ni que restar.|La bitácora sigue en el trade #033."),
 ("x1", "Es mejor esperar que forzar una entrada. Buscamos ventaja estadística", "Es mejor esperar|que forzar una entrada.|Buscamos ventaja estadística."),
]
SH = [
 ("s1", "Tres semanas seguidas sin treids en el laboratorio. Las condiciones no se juntaron", "Tres semanas seguidas sin trades|en el laboratorio.|Las condiciones no se juntaron."),
 ("s2", "El Nasdaq cien tocó veintisiete mil setecientos cuarenta y siete puntos, y al otro día cayó dos coma seis por ciento", "El Nasdaq 100 tocó 27.747 puntos,|y al otro día cayó −2,6 %."),
 ("s3", "El miércoles pasado, con la Fed, cayó más de cuatrocientos puntos en hora y media", "El miércoles pasado, con la Fed,|cayó más de 400 puntos|en hora y media."),
 ("s3b", "Y en cuarenta minutos los recuperó todos", "Y en 40 minutos|los recuperó todos."),
 ("s3c", "Y al día siguiente se desplomó tres coma dos por ciento", "Y al día siguiente|se desplomó −3,2 %."),
 ("s5", "Balance: más de mil ochocientos puntos de recorrido, y el índice terminó uno coma cinco por ciento abajo", "Balance: más de 1.800 puntos|de recorrido,|y el índice terminó −1,5 %."),
 ("s6", "Cuando las condiciones no se juntan, no hay treid. Esperar también es una decisión", "Cuando las condiciones no se juntan,|no hay trade.|Esperar también es una decisión."),
 ("s7", "Sin treids, no hay puntos que sumar ni que restar", "Sin trades, no hay puntos|que sumar ni que restar."),
 ("s8", "Es mejor esperar que forzar una entrada. Buscamos ventaja estadística", "Es mejor esperar|que forzar una entrada.|Buscamos ventaja estadística."),
]
GAP = {"g1": 0.2, "a1": 0.35, "a2": 0.3, "b1": 0.35, "b3": 0.3, "s3c": 0.3, "t1": 0.35, "l1": 0.35, "l2": 0.35, "l3": 0.35, "x1": 0.35,
       "s1": 0.2, "s2": 0.3, "s3": 0.3, "s3b": 0.3, "s5": 0.45, "s6": 0.45, "s7": 0.45, "s8": 0.45}
ON_SCREEN = {}
