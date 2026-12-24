# TITÁN · «El SOAT de tu moto subiría en enero» (jueves 24 dic 2026) · video único TikTok + Shorts
# Es un PROYECTO de circular de la Superintendencia Financiera (comentarios del 21 al 28 dic 2026); si se adopta, rige desde el 1 ene 2027.
# Fuentes: Bloomberg Línea (22 dic 2026) e Infobae: +6,30 % para 14 categorías (motos de menos de 200 cc, taxis, buses…); +3,45 % promedio para las otras 23 (autos familiares, camperos, motos de más de 200 cc…).
#   Moto de 100 a 200 cc en 2027: tarifa $238.400 + contribución ADRES 52 % ($123.968) + RUNT $2.400 = $364.768 (≈ $364.800). En 2026: $343.300 (El Nuevo Día); 343.300 × 1,063 = $364.928, coincide.
#   Moto de menos de 100 cc: $256.200 → ≈ $272.200. Auto familiar de menos de 1.500 cc, 0–9 años: $447.300 → ≈ $462.700.
# Cuenta propia: 364.800 / 12 = $30.400 al mes. No se dice que comprar antes del 31 ahorre el alza: ninguna fuente lo confirma.
TK = [
 ("gancho", "¿Tienes moto? El SOAT subiría en enero. Para una moto de cien a doscientos centímetros cúbicos, pasaría de trescientos cuarenta y tres mil a cerca de trescientos sesenta y cinco mil pesos."),
 ("propuesta", "Ojo: todavía es una propuesta de la Superintendencia Financiera. Recibe comentarios hasta el veintiocho de diciembre y, si se aprueba, arranca el primero de enero."),
 ("quienes", "Las motos de hasta doscientos subirían seis coma tres por ciento. Los carros particulares, cerca de tres coma cinco en promedio."),
 ("dato", "Y un dato que pocos miran: de esos trescientos sesenta y cinco mil, unos ciento veinticuatro mil no son la tarifa del seguro. Son un aporte obligatorio para la salud."),
 ("cuenta", "Llega todos los años, así que no es un imprevisto. Divídelo en doce: son unos treinta mil cuatrocientos pesos al mes."),
 ("puente", "Si los apartas desde ya, no te endeudas cuando toque pagar. Y si tienes algo invertido, no lo tienes que sacar antes de tiempo."),
 ("cierre", "Primero lo que ya sabes que viene; después, a invertir con calma. ¿Tienes carro o moto, y cuánto pagaste este año? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("cien a doscientos centímetros cúbicos", "100 a 200 cc"), ("trescientos cuarenta y tres mil", "$343.000"), ("trescientos sesenta y cinco mil pesos", "$365.000"), ("trescientos sesenta y cinco mil", "$365.000"),
       ("veintiocho de diciembre", "28 de diciembre"), ("primero de enero", "1.º de enero"), ("hasta doscientos", "hasta 200 cc"), ("seis coma tres por ciento", "6,3 %"), ("tres coma cinco", "3,5 %"),
       ("ciento veinticuatro mil", "$124.000"), ("treinta mil cuatrocientos pesos", "$30.400")]
PAUSAS = {"tk": []}
