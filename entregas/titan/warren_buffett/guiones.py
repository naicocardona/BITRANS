# TITÁN · «Murió Warren Buffett: quién fue» · línea A · noticia del 1 dic 2026 · voz Juan (ElevenLabs) · cierra con pregunta
# Muerte: martes 1 dic 2026, 96 años; Berkshire Hathaway lo comunicó (ABC, NBC, Al Jazeera, EFE/Yahoo, El Financiero).
# Biografía (Biography.com, Wikipedia, AARP): nació en Omaha (Nebraska) en 1930; a los 11 años compró sus primeras acciones (Cities Service Preferred); estudió con Benjamin Graham (Columbia);
#   en 1965 tomó el control de Berkshire Hathaway (textil); Giving Pledge (2010, con Bill y Melinda Gates) y compromiso de donar el 99 % de su fortuna.
# Carta de Berkshire 2024 (feb. 2025): 1965–2024 Berkshire +5.502.284 % (19,9 % anual) vs. S&P 500 con dividendos +39.054 % (10,4 % anual) → USD 1.000 ≈ USD 55 millones vs. ≈ USD 391.000.
# Carta 2013: instrucción a la fiduciaria del legado para su esposa: 90 % en un fondo indexado del S&P 500 de muy bajo costo y 10 % en bonos del gobierno de corto plazo.
# Nunca se dibuja a Buffett (regla: nada de personas reales): mapa real con pin en Omaha, periódicos, contadores y personas genéricas.
# Pronunciación: «Báfet» (Buffett), «Bérkshir Jázauei» (Berkshire Hathaway), «Bényamin Gréiam» (Benjamin Graham); en pantalla se corrigen con MAP.
SH = [
 ("gancho", "Murió Warren Báfet, a los noventa y seis años. Si en mil novecientos sesenta y cinco le hubieras confiado mil dólares, a finales de dos mil veinticuatro tendrías unos cincuenta y cinco millones."),
 ("berkshire", "A los once años compró sus primeras acciones. En mil novecientos sesenta y cinco tomó una fábrica textil que iba mal, Bérkshir Jázauei, y la convirtió en un gigante."),
 ("consejo", "Pero su consejo para la mayoría fue sencillo: un fondo indexado del ese ene pe quinientos, de bajo costo. Eso dejó escrito para la herencia de su esposa."),
 ("cierre", "Paciencia, interés compuesto y no vender por miedo. ¿Tú habrías tenido la paciencia de esperar sesenta años? Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "Murió Warren Báfet, a los noventa y seis años. Si en mil novecientos sesenta y cinco le hubieras confiado mil dólares, a finales de dos mil veinticuatro tendrías unos cincuenta y cinco millones."),
 ("inicio", "Nació en Omaha, Estados Unidos, en mil novecientos treinta. A los once años compró sus primeras acciones."),
 ("maestro", "Estudió con Bényamin Gréiam, el padre de la inversión en valor: comprar buenas empresas por menos de lo que valen."),
 ("berkshire", "En mil novecientos sesenta y cinco tomó el control de Bérkshir Jázauei, una fábrica textil que iba mal, y la convirtió en una de las empresas más grandes del mundo."),
 ("numeros", "Entre mil novecientos sesenta y cinco y dos mil veinticuatro, sus acciones subieron más de cinco millones quinientos mil por ciento. El ese ene pe quinientos, treinta y nueve mil."),
 ("humilde", "Y aun así vivió casi toda su vida en Omaha, y se comprometió a regalar el noventa y nueve por ciento de su fortuna."),
 ("consejo", "Su consejo para la mayoría no fue copiarlo. En su carta de dos mil trece dejó instrucciones para la herencia de su esposa: noventa por ciento en un fondo indexado del ese ene pe quinientos de bajo costo, y diez por ciento en bonos del gobierno de corto plazo."),
 ("cierre", "Su secreto no fue un truco: fue paciencia, interés compuesto y no vender por miedo. ¿Tú habrías tenido la paciencia de esperar sesenta años? Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("Báfet", "Buffett"), ("noventa y seis años", "96 años"), ("mil novecientos sesenta y cinco", "1965"), ("mil dólares", "USD 1.000"), ("dos mil veinticuatro", "2024"),
       ("cincuenta y cinco millones", "USD 55 millones"), ("once años", "11 años"), ("Bérkshir Jázauei", "Berkshire Hathaway"), ("mil novecientos treinta", "1930"),
       ("Bényamin Gréiam", "Benjamin Graham"), ("cinco millones quinientos mil por ciento", "5.502.284 %"), ("ese ene pe quinientos", "S&P 500"), ("treinta y nueve mil", "+39.054 %"),
       ("noventa y nueve por ciento", "99 %"), ("dos mil trece", "2013"), ("noventa por ciento", "90 %"), ("diez por ciento", "10 %"), ("sesenta años", "60 años")]
