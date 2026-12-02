# TITÁN · «El 97 % de la fortuna de Buffett llegó después de los 65» · línea A · 2.º video del día de Buffett (Lady, 2 dic 2026) · voz Juan · cierra con pregunta
# Fuente: Morgan Housel, «The Psychology of Money» (2020; en español «La psicología del dinero»): de USD 84.500 millones de patrimonio neto (cifra de ese momento),
#   USD 81.500 millones llegaron después de los 65 años (Housel lo resume como «97 %» en entrevistas). Hipotético del libro: si hubiera empezado a los 30 y se hubiera retirado
#   a los 60 con la misma rentabilidad (~22 % anual), tendría USD 11,9 millones. Empezó a invertir a los 11 años (Biography.com) y murió a los 96 (1 dic 2026) → más de 80 años.
# No se dibuja a Buffett (regla: nada de personas reales). Pronunciación: «Báfet», «Morgan Jáusel».
SH = [
 ("gancho", "El noventa y siete por ciento de la fortuna de Warren Báfet llegó después de que cumplió sesenta y cinco años."),
 ("dato", "Lo cuenta Morgan Jáusel en La psicología del dinero: de ochenta y cuatro mil quinientos millones de dólares, ochenta y un mil quinientos llegaron después de los sesenta y cinco."),
 ("hipo", "Si hubiera empezado a los treinta y se hubiera retirado a los sesenta, tendría unos once coma nueve millones. Su secreto fue el tiempo."),
 ("cierre", "¿A qué edad empezaste tú a invertir? ¿O todavía no has empezado? Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "El noventa y siete por ciento de la fortuna de Warren Báfet llegó después de que cumplió sesenta y cinco años."),
 ("dato", "Lo cuenta Morgan Jáusel en su libro La psicología del dinero: de ochenta y cuatro mil quinientos millones de dólares, ochenta y un mil quinientos llegaron después de los sesenta y cinco."),
 ("porque", "No fue solo que fuera un genio. Empezó a invertir a los once años y nunca paró. Fueron más de ochenta años de interés compuesto."),
 ("hipo", "El mismo libro hace una cuenta hipotética: si hubiera empezado a los treinta, con la misma rentabilidad, y se hubiera retirado a los sesenta, tendría unos once coma nueve millones de dólares. Mucha plata, pero casi nada al lado de su fortuna real."),
 ("curva", "Así funciona el interés compuesto: los primeros años parece que no pasa nada. Lo grande llega al final."),
 ("tu", "Tú no necesitas ser Báfet. Necesitas empezar, ser constante y darle tiempo."),
 ("cierre", "¿A qué edad empezaste tú a invertir? ¿O todavía no has empezado? Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("Báfet", "Buffett"), ("Jáusel", "Housel"), ("noventa y siete por ciento", "97 %"), ("sesenta y cinco años", "65 años"), ("sesenta y cinco.", "65."),
       ("ochenta y cuatro mil quinientos millones de dólares", "USD 84.500 millones"), ("ochenta y un mil quinientos", "USD 81.500 millones"), ("once años", "11 años"),
       ("ochenta años", "80 años"), ("treinta", "30"), ("sesenta", "60"), ("once coma nueve millones de dólares", "USD 11,9 millones"), ("once coma nueve millones", "USD 11,9 millones")]
