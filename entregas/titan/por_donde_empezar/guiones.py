# TITÁN · Línea B · «¿Y si no te sobra nada? Por dónde empezar» (15 dic 2026, para publicar el 16) · VIDEO ÚNICO TikTok + Shorts. Voz Juan.
# Nace del comentario de JuanG97 en «Congresistas»: «¿a quién le sobran 100 mil pesos al mes? Al contrario, nos toca prestar». Idea aprobada por Lady.
# Lady (15 dic): no nombrar apps ni plataformas (no hay publicidad pagada); el dato de costos va genérico.
# Fuentes:
#   Usura dic 2026: 29,27 % E.A. (Superfinanciera, Resolución 1908 de 2026) — ver entregas/titan/gota_gota_2/guiones.py. Las tarjetas pueden cobrar hasta ese tope.
#   Gota a gota: 20 % mensual ≈ 791,6 % E.A. (cálculo del video «Gota a gota, parte 2»).
#   Intereses de cesantías: 12 % anual, se pagan al trabajador a más tardar el 31 de enero (Ley 52 de 1975).
#   «Comisión cero no es costo cero»: en apps para comprar acciones de EE. UU. desde Colombia, la compra puede no tener comisión pero el depósito
#     por PSE cuesta ~0,45 % con mínimo de ~1,99–2,99 USD (Rankia, FinanzasPlus, 2026). EJEMPLO HIPOTÉTICO en el video: depositar 10 USD y pagar 2 USD = 20 %.
TK = [
 ("gancho", "¿Te dicen que inviertas, pero no te sobra ni un peso? Tranquilo: invertir no es el primer paso. Es el cuarto."),
 ("deudas", "Paso uno: salir de las deudas caras. Una tarjeta puede cobrarte hasta veintinueve por ciento al año, y un gota a gota, muchísimo más. Es muy difícil que una inversión te dé eso."),
 ("reclama", "Paso dos: reclama lo que es tuyo. La prima, las cesantías y, en enero, los intereses de las cesantías."),
 ("colchon", "Paso tres: arma un colchón para imprevistos, aunque sea de a poquito. Así, una llanta o una muela no te devuelven a las deudas."),
 ("empieza", "Paso cuatro: empieza a invertir con poquito. Pero ojo: comisión cero no es costo cero. Si depositas diez dólares y te cobran dos por meterlos, perdiste el veinte por ciento antes de empezar. Mejor junta y deposita menos veces."),
 ("cierre", "Nadie empieza con mucho. Lo que hace la diferencia es la constancia y el tiempo. ¿En qué paso vas tú? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("veintinueve por ciento", "29 %"), ("diez dólares", "10 dólares"), ("cobran dos", "cobran 2"), ("veinte por ciento", "20 %")]
PAUSAS = {"tk": []}
