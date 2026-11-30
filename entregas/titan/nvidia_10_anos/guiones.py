# TITÁN · «Mil dólares en Nvidia hace 10 años… y en Kraft Heinz» · línea A · dato curioso · voz Juan (ElevenLabs) · cierra con pregunta
# Yahoo Finance, cierres mensuales ajustados (incluyen dividendos y splits), datos/: cierre dic. 2016 → 30 nov. 2026.
#   NVDA 2,623 → 152,55: USD 1.000 → USD 58.168 (×58,2). KHC 55,06 → 25,35: USD 1.000 → USD 460 (−54 %). S&P 500 (índice, solo precio) 2.238,83 → 7.344,73: USD 1.000 → USD 3.281.
# Pronunciación: «Envidia» (Nvidia) y «Craft Jáinz» (Kraft Heinz); en pantalla se corrigen con MAP.
SH = [
 ("gancho", "Si a finales de dos mil dieciséis hubieras metido mil dólares en Envidia, hoy tendrías más de cincuenta y ocho mil dólares."),
 ("otra", "Pero si los hubieras metido en Craft Jáinz, la del kétchup, hoy tendrías cuatrocientos sesenta. Perdiste más de la mitad."),
 ("sesgo", "Hoy sabemos cuál ganó. En dos mil dieciséis, nadie lo sabía: las dos eran empresas grandes y conocidas. Por eso hay quien no apuesta todo a una sola."),
 ("cierre", "Si hubieras tenido que escoger una sola, ¿cuál habrías escogido? Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "Si a finales de dos mil dieciséis hubieras metido mil dólares en Envidia, hoy tendrías más de cincuenta y ocho mil dólares."),
 ("dato", "Cincuenta y ocho veces tu plata en casi diez años. Suena fácil, ¿cierto?"),
 ("otra", "Pero si esos mismos mil dólares los hubieras metido en Craft Jáinz, la del kétchup, hoy tendrías cuatrocientos sesenta. Perdiste más de la mitad."),
 ("indice", "Y en el ese ene pe quinientos, el índice de las quinientas grandes de Estados Unidos, tendrías unos tres mil doscientos ochenta, sin contar dividendos."),
 ("sesgo", "El truco es que hoy sabemos cuál ganó. En dos mil dieciséis, nadie sabía cuál iba a ser Envidia y cuál Craft Jáinz. Las dos eran empresas grandes y conocidas."),
 ("leccion", "Por eso hay quien no apuesta todo a una sola acción: diversificar no te da el premio mayor, pero te protege del peor caso."),
 ("cierre", "Si en dos mil dieciséis hubieras tenido que escoger una sola, ¿cuál habrías escogido? Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("dos mil dieciséis", "2016"), ("mil dólares", "USD 1.000"), ("Envidia", "Nvidia"), ("cincuenta y ocho mil dólares", "USD 58.168"), ("Cincuenta y ocho veces", "58 veces"),
       ("casi diez años", "casi 10 años"), ("Craft Jáinz", "Kraft Heinz"), ("cuatrocientos sesenta", "USD 460"), ("ese ene pe quinientos", "S&P 500"), ("quinientas grandes", "500 grandes"),
       ("tres mil doscientos ochenta", "USD 3.281")]
