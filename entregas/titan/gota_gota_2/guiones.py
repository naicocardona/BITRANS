# TITÁN · «Gota a gota, parte 2: el préstamo del "solo 20 %"» · línea B · secuela del video más visto · voz Juan · cierra con pregunta
# Usura dic. 2026: 29,27 % E.A. (Superfinanciera, Resolución 1908 de 2026; IBC consumo y ordinario 19,51 %) — La FM, Noticias RCN, Ámbito Jurídico, Infobae.
# Cuenta: 20 % mensual → (1,2^12 − 1) = 791,6 % E.A. ≈ 27 veces la usura (791,6 / 29,27 = 27,0).
# EJEMPLO HIPOTÉTICO: préstamo de $500.000, se pagan $600.000 en un mes (20 %). Si cada mes se refinancia sin pagar: 500.000 × 1,2^12 = $4.458.050.
# La usura es delito: Código Penal (Ley 599 de 2000), art. 305.
SH = [
 ("gancho", "Gota a gota, parte dos. Te prestan quinientos mil pesos y pagas seiscientos mil en un mes. Solo el veinte por ciento, ¿cierto?"),
 ("cuenta", "Pero es al mes. Llevado a un año, como las tasas de los bancos, da setecientos noventa y uno por ciento efectivo anual. La tasa máxima legal para diciembre es veintinueve coma veintisiete. Unas veintisiete veces más."),
 ("delito", "Y cobrar por encima de la usura es un delito en Colombia: artículo trescientos cinco del Código Penal."),
 ("cierre", "¿Alguna vez te ofrecieron un préstamo gota a gota? Cuéntalo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "Gota a gota, parte dos. Te prestan quinientos mil pesos, sin papeles ni preguntas, y pagas seiscientos mil en un mes. Parece poquito: solo el veinte por ciento."),
 ("cuenta", "Pero el veinte por ciento es al mes. Si lo conviertes en una tasa al año, como las de los bancos, da setecientos noventa y uno por ciento efectivo anual."),
 ("usura", "La tasa máxima legal en Colombia para diciembre, la tasa de usura, es de veintinueve coma veintisiete por ciento al año. El gota a gota cobra unas veintisiete veces eso."),
 ("bola", "Ejemplo hipotético: si cada mes no alcanzas a pagar y te refinancian la deuda, en un año esos quinientos mil se vuelven cuatro millones cuatrocientos cincuenta y ocho mil pesos."),
 ("delito", "Y ojo: cobrar por encima de la tasa de usura es un delito en Colombia. Está en el artículo trescientos cinco del Código Penal."),
 ("salida", "Antes de caer ahí, pregunta en un banco, en una cooperativa vigilada o en una entidad regulada. Y si te amenazan, denuncia."),
 ("cierre", "¿Alguna vez te ofrecieron un préstamo gota a gota? Cuéntalo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("quinientos mil pesos", "$500.000"), ("seiscientos mil", "$600.000"), ("veinte por ciento", "20 %"), ("setecientos noventa y uno por ciento", "791 %"),
       ("veintinueve coma veintisiete por ciento", "29,27 %"), ("veintinueve coma veintisiete", "29,27 %"), ("veintisiete veces", "27 veces"), ("quinientos mil", "$500.000"),
       ("cuatro millones cuatrocientos cincuenta y ocho mil pesos", "$4.458.050"), ("trescientos cinco", "305"), ("parte dos", "parte 2")]
