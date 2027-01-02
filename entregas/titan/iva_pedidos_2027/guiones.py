# TITÁN · «Tu pedido de $100.000 puede llegar a $119.000» (sábado 2 ene 2027) · video único TikTok + Shorts
# Ley 2646 de 2026 (Diario Oficial 53.733, 24 dic 2026; texto leído): art. 166 num. 4 lit. a) deroga desde el 1 ene 2027 el literal j) del art. 428 del Estatuto Tributario.
#   Ese literal solo excluía del IVA envíos de hasta US$200 de países con tratado que obliga a no cobrarlo (en la práctica, EE. UU.) y sin fines comerciales.
#   Lo de China ya debía pagar IVA (Siempre al Día, 1 ene 2027; guía con corte 26 dic 2026). NO decir que «ahora» paga lo de China.
# Art. 122: la plataforma retiene el 100 % del IVA; exigible 12 meses después de la resolución de la DIAN. Mientras tanto se cobra en la importación y no entregan sin acreditar el pago.
# Art. 124: el Gobierno PUEDE quitar el arancel de 0 % a países sin TLC (no es automático; DIAN, Comunicado 157 del 31 dic 2026). No se menciona en la voz.
# Fecha que cuenta: la de importación (El Colombiano, 23 dic 2026).
# Cuentas: 100.000 × 19 % = 19.000 → 119.000 · 19.000 × 12 = 228.000 (ejemplo; la base puede incluir el envío).
TK = [
 ("gancho", "Si pides algo de Estados Unidos por internet, una compra de cien mil pesos ahora te puede costar ciento diecinueve mil."),
 ("mito", "Ojo, que lo están contando a medias. Lo que viene de China ya debía pagar IVA. Lo nuevo son los pedidos de Estados Unidos de hasta doscientos dólares: antes no lo pagaban, y desde el primero de enero pagan el diecinueve por ciento."),
 ("fecha", "Y hay una trampa: no cuenta el día en que compraste, sino el día en que el paquete entra al país. ¿Pediste en diciembre y llega en enero? Te puede tocar."),
 ("quien", "¿Quién te lo cobra? Por ahora se paga al entrar al país, antes de que te entreguen el paquete. Más adelante, la misma plataforma te lo sumará al pagar."),
 ("cuenta", "Haz la cuenta: si pides cien mil pesos cada mes, son diecinueve mil de impuesto. Al año, doscientos veintiocho mil."),
 ("jugada", "Por eso, antes de comprar, espera un día. Si ya no lo quieres, esa plata va primero a tu colchón, y después, a invertir."),
 ("cierre", "¿Qué fue lo último que pediste por internet? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("ciento diecinueve mil", "$119.000"), ("doscientos veintiocho mil", "$228.000"), ("cien mil pesos", "$100.000"), ("diecinueve mil", "$19.000"), ("diecinueve por ciento", "19 %"), ("doscientos dólares", "US$200"), ("primero de enero", "1 de enero")]
PAUSAS = {"tk": [("ciento diecinueve mil.", .5), ("doscientos veintiocho mil.", .6)]}
