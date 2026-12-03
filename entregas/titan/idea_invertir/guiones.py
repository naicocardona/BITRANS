# TITÁN · Reflexión «Esa idea de invertir que no se te quita» · tema tomado de una referencia de Lady (3 dic 2026: la idea de volverse rico que regresa);
# texto, estructura y escenas propias de TITÁN (nada de sus frases ni de su look de reflector negro). Varios personajes del kit híbrido. Voz Juan. Cierra con pregunta.
# Dato real: BVC, informe de renta variable (citado por La República, 3 sep 2026): del total de operaciones de compra en lo corrido de 2026, solo 10,97 % corresponde a personas naturales.
#   (Se dice «de cada cien compras, solo once»; NO se usa el «1,16 % de los colombianos» porque el artículo no da fuente ni método.)
SH = [
 ("gancho", "En la bolsa de Colombia, de cada cien compras, solo once las hace una persona común. Casi nadie piensa en serio en invertir. Si tú sí, quédate."),
 ("idea", "Esa idea vuelve sola: en la noche, en el bus, cuando ves una tienda llena y piensas cuánto se gana."),
 ("despues", "Y casi todos la guardan para después. Cuando gane más. Cuando entienda. Y el después nunca llega."),
 ("pasos", "Esta semana, aprende qué es diversificar. Y aparta tu primer ahorro, aunque sea poquito."),
 ("cierre", "La idea no se cumple sola: se cumple paso a paso. ¿Hace cuánto tienes esa idea en la cabeza? Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "En la bolsa de Colombia, de cada cien compras, solo once las hace una persona común. Casi nadie piensa en serio en invertir. Si tú sí, quédate."),
 ("quienes", "Las demás son de extranjeros, comisionistas y fondos. La bolsa no es solo de ellos, pero casi nadie más se asoma."),
 ("idea", "Y esa idea aparece sola. Ves una tienda llena y te preguntas cuánto se gana. Pagas el celular y piensas: ¿y si yo tuviera un pedacito de esa empresa?"),
 ("noche", "Vuelve en la noche, en el bus, en la fila del banco. No es codicia: es que dejaste de verlo como algo de otros."),
 ("familia", "Y en la casa te dicen: eso es para ricos. Eso es muy arriesgado. Mejor no te compliques."),
 ("despues", "El problema es que casi todos la guardan para después. Cuando gane más. Cuando entienda. Cuando el mercado baje. Y el después nunca llega."),
 ("pasos", "Así que no la dejes quieta. Esta semana, aprende una sola cosa: qué es diversificar. Aparta tu primer ahorro, aunque sea poquito. Y antes de comprar algo, entiende qué estás comprando."),
 ("cierre", "La idea no se cumple sola: se cumple paso a paso. ¿Hace cuánto tienes esa idea en la cabeza? Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("cada cien compras", "cada 100 compras"), ("solo once", "solo 11")]
PAUSAS = {"sh": [("quédate.", 0.5), ("nunca llega.", 0.6)], "tk": [("nunca llega.", 0.5)]}
