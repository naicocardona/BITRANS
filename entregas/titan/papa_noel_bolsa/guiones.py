# TITÁN · Línea A · Dato curioso de temporada · «Papá Noel no llegó a la bolsa 3 años seguidos» (para publicar el 19 dic 2026) · VIDEO ÚNICO TikTok + Shorts. Voz Juan.
# Datos verificados el 18 dic 2026:
#   Rally de Papá Noel (Yale Hirsch, Stock Trader's Almanac): últimos 5 días hábiles del año + 2 primeros de enero;
#     S&P 500 «average gain of 1.3% since 1950» (stocktradersalmanac.com, alerta 5 ene 2026).
#   «From 1950 to 2025, the S&P 500 has posted positive returns 78% of the time during this period» (Motley Fool, 9 ene 2026).
#   «For the first time since at least 1950, the S&P 500 delivered negative returns during this window for three consecutive years»:
#     −0,9 % (ventana que terminó en ene 2024), −0,3 % (ene 2025), −0,1 % (ene 2026: 6.909,79 → 6.902,05, Almanac) (Motley Fool).
#   Años completos: 2024 +23 % (Motley Fool); 2025 +16,4 % (6.845,50 al 31 dic 2025, Kiplinger/Reuters).
#   2026 hasta el 17 dic: 7.196,60 (CNBC) / 6.845,50 = +5,1 %.
#   Ventana 2026-27: 24 dic (25 es festivo en EE. UU.), 28, 29, 30 y 31 dic + 4 y 5 ene 2027 (1 ene festivo).
# No predice el mercado ni dice que compres o vendas.
TK = [
 ("gancho", "Hay siete días en los que la bolsa casi siempre sube: el rally de Papá Noel. Pero los últimos tres años, Papá Noel no llegó."),
 ("dato", "Son los últimos cinco días de bolsa del año y los dos primeros de enero. Desde mil novecientos cincuenta, el es y pe quinientos subió en esos días setenta y ocho de cada cien veces."),
 ("tres", "Pero los tres más recientes terminaron en rojo, algo que no pasaba desde al menos mil novecientos cincuenta."),
 ("paso", "¿Y la bolsa en esos años? En dos mil veinticuatro subió veintitrés por ciento. En dos mil veinticinco, dieciséis. Y este año, hasta el diecisiete de diciembre, va arriba cinco por ciento."),
 ("leccion", "Siete días no deciden tu año. Quien intenta adivinar la semana perfecta se arriesga a perderse los días buenos. Lo que sí ha funcionado es invertir constante y diversificar."),
 ("cierre", "Este año la ventana va del veinticuatro de diciembre al cinco de enero, y nadie sabe qué pasará. ¿Tú crees que esta vez sí llega Papá Noel? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("es y pe quinientos", "S&P 500"), ("mil novecientos cincuenta", "1950"), ("setenta y ocho de cada cien", "78 de cada 100"),
       ("dos mil veinticuatro", "2024"), ("dos mil veinticinco", "2025"), ("dos mil veintiséis", "2026"),
       ("veintitrés por ciento", "23 %"), ("dieciséis", "16 %"), ("diecisiete de diciembre", "17 de diciembre"), ("cinco por ciento", "5 %"),
       ("veinticuatro de diciembre", "24 de diciembre"), ("cinco de enero", "5 de enero"), ("Siete días", "7 días"), ("siete días", "7 días"), ("tres años", "3 años")]
PAUSAS = {"tk": []}
