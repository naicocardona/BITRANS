# TITÁN · «¿Diciembre es el mes del regalo en la bolsa?» · línea A · dato curioso (1 dic 2026) · voz Juan (ElevenLabs)
# Cálculo propio con cierres mensuales del S&P 500 (Yahoo Finance, datos/GSPC_mensual.json, desde 1985): diciembres 1985–2025: 30 de 41 positivos (73,2 %), promedio +1,39 %.
#   Últimos 10 diciembres (2016–2025): promedio +0,05 %. 2018: −9,18 %. 2022: −5,90 %. Coincide con LPL (~74 % desde 1950) y Nationwide (~71 % desde 1980).
# «Rally de Santa Claus»: término de Wall Street para los días alrededor de Navidad (Ritholtz/CNBC). Noviembre 2026: semana −8,6 % y luego +5,6 % (S&P, ver mejor_semana).
SH = [
 ("gancho", "Dicen que diciembre es el mes del regalo en la bolsa. Hicimos la cuenta."),
 ("dato", "Desde mil novecientos ochenta y cinco, el ese ene pe quinientos subió en diciembre treinta de cuarenta y un años. El setenta y tres por ciento de las veces."),
 ("pero", "Pero en los últimos diez años, el promedio de diciembre fue casi cero. En dos mil dieciocho cayó nueve por ciento."),
 ("cierre", "Una estadística no es una promesa: siete de cada diez quiere decir que tres de cada diez, no. Haz tu cuenta. Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "Dicen que diciembre es el mes del regalo en la bolsa. ¿Será cierto? Hicimos la cuenta."),
 ("dato", "Desde mil novecientos ochenta y cinco, el ese ene pe quinientos subió en diciembre treinta de cuarenta y un años. Eso es el setenta y tres por ciento de las veces, con un promedio de más uno coma cuatro por ciento."),
 ("santa", "Hasta tiene nombre en Wall Street: el rally de Santa Claus, los días alrededor de Navidad."),
 ("pero", "Pero mira los últimos diez años: el promedio de diciembre fue casi cero. En dos mil dieciocho cayó nueve por ciento. Y en dos mil veintidós, casi seis."),
 ("ojo", "Y este noviembre ya nos mostró que una semana puede caer ocho por ciento, y la siguiente subir cinco."),
 ("leccion", "Una estadística no es una promesa. Que algo pase siete de cada diez veces quiere decir que tres de cada diez, no pasa."),
 ("cierre", "Si tu plan es de largo plazo, un mes no lo cambia. Haz tu cuenta. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("mil novecientos ochenta y cinco", "1985"), ("ese ene pe quinientos", "S&P 500"), ("treinta de cuarenta y un años", "30 de 41 años"), ("setenta y tres por ciento", "73 %"),
       ("más uno coma cuatro por ciento", "+1,4 %"), ("últimos diez años", "últimos 10 años"), ("dos mil dieciocho", "2018"), ("nueve por ciento", "−9 %"), ("dos mil veintidós", "2022"),
       ("ocho por ciento", "8 %"), ("siete de cada diez", "7 de cada 10"), ("tres de cada diez", "3 de cada 10")]
