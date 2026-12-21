# TITÁN · «El reto de las 52 semanas» (lunes 21 dic 2026) · video único TikTok + Shorts
# Cuentas: 1.000 × (1+2+…+52) = 1.378.000 · semanas 1–5 = 15.000 · semanas 49–52 = 202.000.
# Inflación: 6,62 % anual a noviembre de 2026 (DANE, boletín IPC publicado el 7 dic 2026).
TK = [
 ("gancho", "Mil pesos esta semana. Dos mil la siguiente. Y así, hasta la semana cincuenta y dos. ¿Sabes cuánto tienes en diciembre? Un millón trescientos setenta y ocho mil pesos."),
 ("cuenta", "Es el reto de las cincuenta y dos semanas. Al principio ni se siente: en las primeras cinco semanas apartas apenas quince mil pesos."),
 ("trampa", "Pero ojo con la trampa: en las últimas cuatro semanas te toca guardar más de doscientos mil pesos, justo en diciembre, cuando más gastas. Por eso muchos lo abandonan."),
 ("reves", "El truco: hazlo al revés. Empieza en enero con cincuenta y dos mil y termina guardando mil pesos en diciembre. Llegas al mismo millón trescientos setenta y ocho mil."),
 ("rendir", "Y lo más importante: no lo dejes quieto. En noviembre, la inflación en Colombia fue de seis coma seis por ciento. La plata quieta pierde valor; ponerla a rendir hace que tu esfuerzo valga más."),
 ("cierre", "¿Te le mides al reto en dos mil veintisiete? ¿Lo harías de menos a más, o al revés? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("cincuenta y dos mil","$52.000"),("Mil pesos","$1.000"),("Dos mil","$2.000"),("cincuenta y dos","52"),("Un millón trescientos setenta y ocho mil pesos","$1.378.000"),("millón trescientos setenta y ocho mil","$1.378.000"),("cinco semanas","5 semanas"),("quince mil pesos","$15.000"),("cuatro semanas","4 semanas"),("doscientos mil pesos","$200.000"),("mil pesos","$1.000"),("seis coma seis por ciento","6,6 %"),("dos mil veintisiete","2027")]
PAUSAS = {"tk": []}
