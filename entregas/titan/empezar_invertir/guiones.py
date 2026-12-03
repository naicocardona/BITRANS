# TITÁN · «Cómo empezar a invertir con poco: lo que aconsejaba Buffett» · línea A · búsqueda en alza en TikTok («cómo empezar a invertir» 203 mil, +36,5 %) · voz Juan · cierra con pregunta
# Buffett murió el 1 dic. 2026 (Berkshire). Carta 2013: para la herencia de su esposa, 90 % en un fondo indexado del S&P 500 de muy bajo costo y 10 % en bonos de corto plazo.
# EJEMPLO HIPOTÉTICO: $100.000 al mes por 20 años a un 7 % anual SUPUESTO (no es promesa): aportes $24.000.000 → ≈ $50.750.000 (tasa mensual 1,07^(1/12)−1).
# Sin recomendar plataformas, productos ni el fondo TITÁN. Palabras clave en la voz: «cómo empezar a invertir», «mente financiera».
SH = [
 ("gancho", "Cómo empezar a invertir con poco. Warren Báfet, que murió esta semana, dejó escrito un consejo para la mayoría."),
 ("pasos", "Primero, un colchón para imprevistos. Segundo, poco y constante. Tercero, diversificado y barato: él habló de un fondo indexado del ese ene pe quinientos de bajo costo."),
 ("ejemplo", "Ejemplo hipotético: cien mil pesos al mes por veinte años, a un siete por ciento anual supuesto, serían unos cincuenta millones. Tú pusiste veinticuatro."),
 ("cierre", "¿Ya empezaste a invertir, o qué te frena? Cuéntamelo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "Cómo empezar a invertir con poco. Warren Báfet, que murió esta semana, dejó escrito un consejo para la mayoría de la gente. Y no era intentar ser como él."),
 ("colchon", "Primero: un colchón. Plata para imprevistos, para que nunca tengas que vender en el peor momento."),
 ("constante", "Segundo: poco y constante. Ejemplo hipotético: cien mil pesos al mes por veinte años, a un siete por ciento anual supuesto, serían unos cincuenta millones. Tú pusiste veinticuatro. El resto lo hizo el tiempo."),
 ("diversificado", "Tercero: diversificado y barato. En vez de apostarle todo a una sola acción, Báfet dejó escrito para la herencia de su esposa: un fondo indexado del ese ene pe quinientos, de muy bajo costo."),
 ("tiempo", "Y cuarto, lo más difícil: darle tiempo, y no salirte cuando todo se ve en rojo. Eso es tener mente financiera."),
 ("cierre", "¿Ya empezaste a invertir, o qué te frena? Cuéntamelo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("Báfet", "Buffett"), ("cien mil pesos", "$100.000"), ("veinte años", "20 años"), ("siete por ciento", "7 %"), ("cincuenta millones", "$50 millones"),
       ("veinticuatro", "$24 millones"), ("ese ene pe quinientos", "S&P 500")]
