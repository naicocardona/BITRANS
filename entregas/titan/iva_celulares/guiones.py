# TITÁN · «Tu próximo celular costaría $171.000 más desde enero» (sábado 26 dic 2026) · video único TikTok + Shorts
# Ley de Rescate Fiscal/Económico (Ley 2646 de 2026 según Infobae), sancionada el 24 dic 2026. Desde el 1 ene 2027:
#   celulares y tabletas de hasta 22 UVT (≈ $1,2 M) y computadores de hasta 50 UVT (≈ $2,8 M) pierden la exclusión de IVA → 19 % (El Colombiano, Infobae, El Tiempo).
#   Los envíos del exterior de hasta US$200 pierden la exclusión de IVA → 19 % (mismas fuentes).
#   Ejemplos (El Tiempo): celular $900.000 → $1.071.000; pedido $250.000 → $47.500 de IVA. Supone que el vendedor traslada todo el IVA.
# Cuenta propia: $900.000 a 24 cuotas a la tasa de usura de dic 2026 (29,27 % E.A., Superfinanciera, Res. 1908): 2,1625 % mensual →
#   intereses $243.280 (abono constante a capital) o $263.145 (cuota fija). «Más de doscientos cuarenta mil» cubre ambos. IVA evitado: $171.000.
TK = [
 ("gancho", "Quedan cinco días. Desde el primero de enero, un celular de novecientos mil pesos pasaría a costar un millón setenta y un mil. ¿La razón? El IVA."),
 ("ley", "Con la nueva ley de impuestos, los celulares y las tabletas de hasta un millón doscientos mil, más o menos, y los computadores de hasta dos millones ochocientos mil, pasan de no pagar IVA a pagar diecinueve por ciento."),
 ("pedidos", "También las compras por internet que llegan de afuera y cuestan hasta doscientos dólares. Un pedido de doscientos cincuenta mil pesos pagaría cuarenta y siete mil quinientos."),
 ("correr", "¿Hay que correr a comprar? Depende. Si ya lo necesitabas y tienes la plata lista, te puedes ahorrar ese IVA."),
 ("cuotas", "Pero si lo sacas a veinticuatro cuotas, a la tasa máxima de diciembre, pagarías más de doscientos cuarenta mil pesos en intereses. Más que el IVA que querías evitar."),
 ("invertir", "Y si no lo necesitas, el mejor descuento es no gastar. Esos novecientos mil pueden ser tu colchón, o el comienzo de tu inversión."),
 ("cierre", "¿Tú lo compras ya, o te esperas? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("cinco días", "5 días"), ("primero de enero", "1.º de enero"), ("novecientos mil pesos", "$900.000"), ("un millón setenta y un mil", "$1.071.000"), ("un millón doscientos mil", "$1.200.000"),
       ("dos millones ochocientos mil", "$2.800.000"), ("diecinueve por ciento", "19 %"), ("doscientos dólares", "US$200"), ("doscientos cincuenta mil pesos", "$250.000"), ("cuarenta y siete mil quinientos", "$47.500"),
       ("veinticuatro cuotas", "24 cuotas"), ("doscientos cuarenta mil pesos", "$240.000"), ("novecientos mil", "$900.000")]
PAUSAS = {"tk": []}
