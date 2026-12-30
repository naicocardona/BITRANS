# TITÁN · «Baja el tope de la tarjeta en enero» (miércoles 30 dic 2026) · video único TikTok + Shorts
# Tasa de usura, consumo y ordinario: ene 2027 28,40 % E.A. (Superfinanciera, Resolución 2148 de 2026, 29 dic 2026); dic 2026 29,27 %; ene 2026 24,36 %.
#   Noticias RCN, La República, Portafolio, Infobae, El Colombiano (29–30 dic 2026).
# Cuentas (ejemplo, $1.000.000 de saldo todo el año a la tasa máxima, sin cuota de manejo ni seguros): 292.700 − 284.000 = $8.700.
TK = [
 ("gancho", "En enero baja lo máximo que te pueden cobrar por la tarjeta de crédito. Pero no celebres todavía."),
 ("tope", "Es la famosa tasa de usura, el tope legal de los intereses. Pasa de veintinueve coma veintisiete, a veintiocho coma cuarenta por ciento al año."),
 ("plata", "¿Cuánto es eso en plata? Si debes un millón de pesos todo el año, a la tasa máxima, te ahorras ocho mil setecientos pesos. En todo el año."),
 ("antes", "Y sigue más alta que hace un año: en enero de dos mil veintiséis, el tope era veinticuatro coma treinta y seis."),
 ("cuesta", "Con el nuevo tope, deber ese millón te cuesta doscientos ochenta y cuatro mil pesos al año, solo en intereses."),
 ("reves", "Ahora míralo al revés: si pagas esa deuda, te ahorras hasta un veintiocho por ciento al año. Ninguna inversión te puede asegurar eso."),
 ("orden", "Por eso el orden importa: primero sales de la deuda cara, después armas tu colchón, y ahí sí, inviertes con calma y diversificando."),
 ("cierre", "Si hoy te llegara un millón, ¿qué harías primero: pagar la tarjeta, o invertir? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("veintinueve coma veintisiete", "29,27 %"), ("veintiocho coma cuarenta por ciento", "28,40 %"), ("ocho mil setecientos pesos", "$8.700"), ("dos mil veintiséis", "2026"),
       ("veinticuatro coma treinta y seis", "24,36 %"), ("doscientos ochenta y cuatro mil pesos", "$284.000"), ("veintiocho por ciento", "28 %"), ("un millón de pesos", "$1 millón")]
PAUSAS = {"tk": []}
