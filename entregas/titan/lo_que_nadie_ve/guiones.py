# TITÁN · Línea A · «Lo que nadie ve» (tema de la referencia de Lady, 10 dic 2026: del que triunfa solo ves lo que le salió bien) · para el 11 dic 2026. Voz Juan. Cierra con pregunta.
# Fuente (copia en datos/): Berkshire Hathaway, carta a los accionistas 2017, pág. 10 — «Berkshire shares have suffered four truly major dips»:
#   March 1973–January 1975: 93 → 38 (59.1%) · 10/2/87–10/27/87: 4,250 → 2,675 (37.1%) · 6/19/98–3/10/2000: 80,900 → 41,300 (48.9%) · 9/19/08–3/5/09: 147,000 → 72,400 (50.7%)
#   «This table offers the strongest argument I can muster against ever using borrowed money to own stocks. There is simply no telling how far stocks can fall in a short period.»
#   pág. 10: «And sometimes I will make expensive mistakes.» · «Year by year, we have moved forward.»
# Pronunciación: «Báfet», «Bérkshir» (MAP los corrige en pantalla). «Cerca de la mitad» porque una de las tres es 48,9 %. Nada de frases de la referencia; sin decir que compre o venda.
SH = [
 ("gancho", "La acción de la empresa de Warren Báfet perdió cerca de la mitad de su valor tres veces. Y eso es justo lo que nadie te muestra."),
 ("arriba", "De él solo ves la parte de arriba: la fortuna, la fama, las frases que todos citan."),
 ("abajo", "Debajo están las caídas. Entre mil novecientos setenta y tres y setenta y cinco, la acción de Bérkshir perdió cincuenta y nueve por ciento. En la crisis de dos mil ocho, cincuenta y uno."),
 ("cierre", "Ninguna de esas caídas lo sacó del juego. ¿Cuántas veces has estado a punto de tirar la toalla con tu inversión? Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "La acción de la empresa de Warren Báfet perdió cerca de la mitad de su valor tres veces. Y otra vez, treinta y siete por ciento en veinticinco días. Eso es lo que nadie te muestra."),
 ("arriba", "Del inversionista más famoso del mundo solo ves la parte de arriba: la fortuna, la fama, las frases que todos citan."),
 ("abajo", "Pero debajo está todo lo demás. Entre mil novecientos setenta y tres y setenta y cinco, la acción de Bérkshir perdió cincuenta y nueve por ciento."),
 ("caidas", "En octubre de mil novecientos ochenta y siete, treinta y siete por ciento. Entre mil novecientos noventa y ocho y dos mil, cuarenta y nueve. Y en la crisis de dos mil ocho, cincuenta y uno."),
 ("errores", "Él mismo escribió, en su carta a los accionistas de dos mil diecisiete, que a veces va a cometer errores caros."),
 ("deuda", "Y dejó una advertencia: esa tabla es su mejor argumento para nunca comprar acciones con plata prestada. Nadie sabe qué tanto puede caer la bolsa en poco tiempo."),
 ("giro", "Ninguna de esas caídas lo sacó del juego. Lo que ves arriba se construyó encima de todo lo que nadie ve."),
 ("cierre", "¿Cuántas veces has estado a punto de tirar la toalla con tu inversión? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("Báfet", "Buffett"), ("Bérkshir", "Berkshire"), ("mil novecientos setenta y tres", "1973"), ("setenta y cinco", "1975"), ("cincuenta y nueve por ciento", "59 %"), ("dos mil ocho", "2008"), ("cincuenta y uno", "51 %"),
       ("treinta y siete por ciento", "37 %"), ("veinticinco días", "25 días"), ("mil novecientos ochenta y siete", "1987"), ("mil novecientos noventa y ocho", "1998"),
       ("dos mil", "2000"), ("cuarenta y nueve", "49 %"), ("dos mil diecisiete", "2017")]
PAUSAS = {"sh": [], "tk": []}
