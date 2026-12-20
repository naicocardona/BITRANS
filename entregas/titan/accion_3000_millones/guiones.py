# TITÁN · Línea A · «La acción que cuesta casi 3.000 millones de pesos» (para el 13–14 dic 2026) · VIDEO ÚNICO TikTok + Shorts. Voz Juan.
# Datos (Yahoo Finance, cierre 11 dic 2026): BRK-A US$841.420; BRK-B US$560,72 (×1.500 = 841.080 ≈ A); dólar/peso 3.538,68.
#   841.420 × 3.538,68 = $2.977.516.126 → «casi 3.000 millones de pesos». Mínimo 2026 $1.750.905 (Decreto 0159) → 1.700,6 mínimos ≈ 141,7 años.
#   B en pesos: 560,72 × 3.538,68 ≈ $1.984.209 → «cerca de 2 millones».
#   La acción A nunca se ha dividido; la B se creó en 1996 y en 2010 se dividió 50 a 1 (compra del ferrocarril BNSF): hoy 1 A = 1.500 B (CNBC 2022; Yahoo Finance; Motley Fool).
#   Buffett: un precio alto atrae a dueños de largo plazo y desanima la especulación (CNBC, 17 mar 2022; carta de 1995).
# Sin recomendar comprar ni vender. Cierra con pregunta.
TK = [
 ("gancho", "Una sola acción de esta empresa cuesta más de ochocientos cuarenta y un mil dólares. Casi tres mil millones de pesos."),
 ("minimos", "Con el salario mínimo, tendrías que trabajar unos ciento cuarenta y dos años, sin gastar un peso, para comprar una sola."),
 ("quien", "Es la acción A de Berkshire Hathaway, la empresa de Warren Buffett. Y nunca la ha dividido."),
 ("porque", "¿Por qué? Buffett decía que un precio alto atrae a dueños que se quedan años, y espanta al que quiere entrar y salir rápido."),
 ("acb", "Pero en mil novecientos noventa y seis creó la acción B. Hoy, mil quinientas acciones B equivalen a una A. Una B vale unos quinientos sesenta dólares, cerca de dos millones de pesos."),
 ("leccion", "El precio de una acción no te dice si es cara o barata. Lo que importa es cuánto vale el negocio y qué parte de él estás comprando."),
 ("cierre", "¿Sabías que existía una acción de casi tres mil millones? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("ochocientos cuarenta y un mil dólares", "US$841.000"), ("tres mil millones de pesos", "3.000 millones de pesos"), ("ciento cuarenta y dos años", "142 años"),
       ("mil novecientos noventa y seis", "1996"), ("mil quinientas", "1.500"), ("quinientos sesenta dólares", "US$560"), ("dos millones de pesos", "2 millones de pesos"),
       ("tres mil millones", "3.000 millones")]
PAUSAS = {"tk": [("millones de pesos.", 0.6), ("comprar una sola.", 0.6), ("nunca la ha dividido.", 0.5), ("equivalen a una A.", 0.4)]}
