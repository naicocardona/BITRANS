# TITÁN · «Una acción ×8 y otra −62 %: la mejor y la peor de 2026» (martes 29 dic 2026) · video único TikTok + Shorts
# Datos al cierre del 28 dic 2026: Moderna +696 % (de US$29,49 a US$234,82; History of Market y TopStocksYTD) → $1.000.000 × 7,96 = $7.960.000.
#   Fair Isaac (FICO) −62,1 % (History of Market, Redstone) → $379.000. S&P 500 +8,38 % (cierre 7.418,97) → $1.084.000. 157 de 497 acciones en pérdida (31,6 %).
#   Moderna: de casi US$500 en 2021 a US$29,49 al cerrar 2025 → más de −90 %.
# Montos en pesos hipotéticos: sin comisiones, impuestos ni cambio del dólar.
TK = [
 ("gancho", "En dos mil veintiséis, una acción multiplicó la plata casi por ocho. Y otra, de la misma bolsa, perdió más de la mitad."),
 ("ganadora", "La mejor del es y pe quinientos este año es Moderna. Un millón de pesos puesto al empezar enero sería hoy casi ocho millones."),
 ("pasado", "Suena fácil, ¿cierto? Pero esa misma acción venía de caer más de noventa por ciento desde dos mil veintiuno. ¿Tú la habrías comprado?"),
 ("perdedora", "La peor es Fer Áisac, la del puntaje de crédito en Estados Unidos. Ese mismo millón serían hoy unos trescientos ochenta mil."),
 ("tercio", "Y no está sola: casi una de cada tres acciones del índice va perdiendo este año."),
 ("indice", "¿Y si hubieras comprado un poquito de las quinientas? Tendrías cerca de un millón ochenta mil. Menos emocionante, pero sin tener que adivinar."),
 ("leccion", "En diciembre es fácil decir cuál era la buena. En enero, nadie te avisa. Por eso, si quieres probar con una sola acción, que sea con una parte pequeña de tu plata."),
 ("cierre", "¿Tú qué prefieres: una sola, o las quinientas? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("dos mil veintiséis", "2026"), ("dos mil veintiuno", "2021"), ("casi ocho millones", "casi $8 millones"), ("Un millón de pesos", "$1 millón"), ("noventa por ciento", "90 %"), ("Fer Áisac", "Fair Isaac"),
       ("trescientos ochenta mil", "$380.000"), ("un millón ochenta mil", "$1.080.000"), ("una de cada tres", "1 de cada 3"), ("las quinientas", "las 500")]
PAUSAS = {"tk": []}
