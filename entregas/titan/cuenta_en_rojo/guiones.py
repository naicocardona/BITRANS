# TITÁN · Línea A · «Tu cuenta en rojo» (inspirado en un comentario: «mi cuenta en -900k», sin nombrar a nadie) · para publicar el 9 dic 2026. Voz Juan. Cierra con pregunta.
# Fuente (copia en datos/): J.P. Morgan Asset Management, Guide to the Markets – U.S., datos al 30 sep 2026, pág. 16
#   «Despite average intra-year drops of 14.2%, annual returns were positive in 35 of 46 years» · años 1980–2025 · solo precio, sin dividendos ·
#   caída dentro del año = mayor caída de pico a valle. Gráfico: 2020 −34 % dentro del año y +16 % al cierre; 2025 −19 % y +16 %.
# «Menos novecientos mil» es un ejemplo (no un dato). Sin decir a nadie que compre o venda; aclara que una sola acción puede no volver.
SH = [
 ("gancho", "Tu cuenta en menos novecientos mil, y sientes que ya perdiste. Mira esto: en dos mil veinte el es y pe quinientos llegó a caer treinta y cuatro por ciento, y cerró el año ganando dieciséis."),
 ("normal", "No es raro. Desde mil novecientos ochenta, cada año tuvo en algún momento una caída promedio de catorce por ciento, y aun así terminó en positivo treinta y cinco de cuarenta y seis años."),
 ("ojo", "Ojo: eso es el índice, quinientas empresas juntas. Una sola acción puede caer y no volver."),
 ("cierre", "Estar en rojo no es lo mismo que perder: lo que pesa es si tu plan contaba con caídas. ¿Qué es lo más rojo que has visto tu cuenta? Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "Tu cuenta en menos novecientos mil, y sientes que ya perdiste. Mira esto: en dos mil veinte el es y pe quinientos llegó a caer treinta y cuatro por ciento, y cerró el año ganando dieciséis."),
 ("normal", "Y no fue un caso raro. Desde mil novecientos ochenta, cada año tuvo en algún momento una caída promedio de catorce por ciento."),
 ("verde", "Aun así, el índice terminó en positivo treinta y cinco de cuarenta y seis años."),
 ("pasado", "El año pasado pasó otra vez: llegó a caer diecinueve por ciento en abril, y cerró el año arriba dieciséis."),
 ("rojo", "Estar en rojo no es lo mismo que perder. La pérdida se vuelve real cuando vendes, y muchos venden justo en el peor momento."),
 ("ojo", "Pero ojo: eso es el índice, quinientas empresas juntas. Una sola acción puede caer y no volver nunca."),
 ("plan", "Por eso, antes de una caída, hazte tres preguntas: ¿vas a necesitar esa plata pronto? ¿Está toda en una sola cosa? ¿Tu plan contaba con caídas?"),
 ("cierre", "¿Qué es lo más rojo que has visto tu cuenta? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("menos novecientos mil", "−900.000"), ("dos mil veinte", "2020"), ("treinta y cuatro por ciento", "34 %"), ("ganando dieciséis", "ganando 16 %"),
       ("mil novecientos ochenta", "1980"), ("catorce por ciento", "14 %"), ("treinta y cinco de cuarenta y seis", "35 de 46"),
       ("diecinueve por ciento", "19 %"), ("arriba dieciséis", "arriba 16 %"), ("quinientas empresas", "500 empresas")]
PAUSAS = {"sh": [], "tk": []}
