# TITÁN · Línea A · «¿Y si le regalas una acción en vez de un juguete?» (para publicar el 19 dic 2026) · VIDEO ÚNICO TikTok + Shorts. Voz Juan.
# Datos verificados el 18 dic 2026 (ejemplo hipotético, sin dividendos, en dólares):
#   S&P 500 cierre 31 dic 2008: 903,25 (CBS News, Macrotrends). Cierre 31 dic 2007: 1.468,36 (Macrotrends). 2008: −38,5 %.
#   S&P 500 cierre 17 dic 2026: 7.196,60 (CNBC).
#   100 USD desde 2008: 100 × 7.196,60 / 903,25 = 796,7 → ~797 (×7,97). Desde 2007: 100 × 7.196,60 / 1.468,36 = 490,1 → ~490 (×4,9).
# Sin nombrar apps ni brokers. No promete rentabilidades.
TK = [
 ("gancho", "¿Y si este diciembre le regalas a un niño una acción en vez de un juguete? Mira lo que pasa cuando cumple dieciocho años."),
 ("dato", "Ejemplo hipotético: cien dólares en el es y pe quinientos al cierre de dos mil ocho. Hoy, sin contar dividendos, valdrían unos setecientos noventa y siete dólares. Casi ocho veces."),
 ("crisis", "Y eso que arrancó en plena crisis. Si hubiera entrado un año antes, justo antes de la caída, igual tendría unos cuatrocientos noventa: casi cinco veces."),
 ("juguete", "El juguete, en cambio, a esa edad probablemente ya ni existe."),
 ("leccion", "No tiene que ser mucha plata. Lo poderoso es el tiempo: dieciocho años dejando que crezca sola. Y si le sumas un poquito en cada cumpleaños, mejor todavía. Eso sí: la bolsa sube y baja, y en el camino hubo años de caídas fuertes. Por eso es plata de largo plazo, y mejor diversificada."),
 ("cierre", "¿Qué te hubiera gustado que te regalaran de niño: un juguete o una acción? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("es y pe quinientos", "S&P 500"), ("dieciocho años", "18 años"), ("cien dólares", "100 dólares"), ("dos mil ocho", "2008"),
       ("setecientos noventa y siete dólares", "797 dólares"), ("ocho veces", "8 veces"), ("cuatrocientos noventa", "490"), ("cinco veces", "5 veces")]
PAUSAS = {"tk": []}
