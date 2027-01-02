# TITÁN · «Pasar tu propia plata de un banco a otro ya no paga 4x1.000» (sábado 2 ene 2027) · video único TikTok + Shorts
# Ley 2646 de 2026, art. 137 (texto leído): modifica el num. 14 del art. 879 del Estatuto Tributario. Exentos los traslados entre cuentas corrientes, de ahorros, ahorro programado o contractual,
#   depósitos electrónicos y de bajo monto «a nombre de un mismo y único titular», en la misma o en diferentes entidades vigiladas por la Superfinanciera o la Supersolidaria.
# Vigencia: art. 166, «rige a partir de su promulgación» (Diario Oficial 53.733, 24 dic 2026); el 137 no trae fecha propia.
# No cubre terceros, efectivo ni cuentas de dos titulares (El Espectador, 1 ene 2027; Canal Trece, 29 dic 2026). Sigue el cupo general de 350 UVT al mes.
# Cuentas: 5.000.000 × 4/1.000 = 20.000 · × 12 = 240.000 (ejemplo hipotético, cuenta sin exención).
# Diferente de «cuatro_por_mil» (nov 2026), que explicaba el cobro y el cupo.
TK = [
 ("gancho", "Te cobraban por pasar tu propia plata de un banco a otro. Eso acaba de cambiar."),
 ("cambio", "Desde el veinticuatro de diciembre, mover plata entre cuentas que están solo a tu nombre ya no paga cuatro por mil. Aunque sean de bancos distintos."),
 ("antes", "Antes, si tu cuenta no tenía exención, pasar cinco millones te costaba veinte mil pesos. Y si lo hacías cada mes, doscientos cuarenta mil al año. Solo por mover lo tuyo."),
 ("aplica", "Aplica entre cuentas de ahorros, corrientes y billeteras digitales, siempre que tú seas el único titular."),
 ("ojo", "Pero ojo: no cubre mandarle plata a otra persona, ni sacar efectivo, ni las cuentas con dos titulares. Ahí siguen las reglas de siempre."),
 ("reclamo", "Algunos bancos pueden demorarse, así que revisa tu extracto. Si te lo cobran, reclama por escrito y menciona el artículo ciento treinta y siete de la nueva ley."),
 ("jugada", "¿Y para qué te sirve? Para separar tu plata sin pagar por moverla: una cuenta para el gasto, otra para tu colchón y otra para invertir."),
 ("cierre", "¿Tu banco ya dejó de cobrártelo? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("veinticuatro de diciembre", "24 de diciembre"), ("cuatro por mil", "4x1.000"), ("cinco millones", "$5.000.000"), ("veinte mil pesos", "$20.000"), ("doscientos cuarenta mil", "$240.000"), ("ciento treinta y siete", "137")]
PAUSAS = {"tk": [("doscientos cuarenta mil al año.", .4)]}
