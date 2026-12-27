# TITÁN · Línea A · Noticia · «Hace una semana caían 9 de cada 10. Hoy la bolsa voló» (17 dic 2026) · VIDEO ÚNICO TikTok + Shorts. Voz Juan.
# Seguimiento de «Hoy cayeron 9 de cada 10» (caida_10dic) y «La semana roja» (semana_roja).
# Datos verificados el 17 dic 2026 (cierre; CNBC «Stock market news for Dec. 17, 2026», actualizado 4:27 p. m. EST; Yahoo Finance, ticker con mercado cerrado):
#   S&P 500 +3,19 % a 7.196,60 (+222,52 puntos): «its second largest one-day gain of the year»; «biggest two-day advance since April 2025».
#   Nasdaq Composite +4,14 % a 24.420,18. Dow +2,21 % a 48.973,79.
#   Nvidia y AMD «up more than 11%» (CNBC); Yahoo: «Nvidia jumps nearly 12%». Nvidia había tocado su «lowest level since May 2025» días antes (Yahoo).
#   «the S&P 500 remains off about 8% from its record close» (CNBC).
#   10 dic 2026: 9 de cada 10 acciones del S&P 500 cayeron (video caida_10dic, conteo propio con Yahoo Finance).
# No predice el mercado ni dice que compres o vendas.
TK = [
 ("gancho", "Hace una semana, nueve de cada diez acciones del es y pe quinientos cayeron y daban ganas de vender todo. Hoy, la bolsa tuvo una de sus mejores subidas del año."),
 ("cifras", "El es y pe quinientos subió tres coma diecinueve por ciento en un solo día: su segunda mayor subida de dos mil veintiséis. El Nasdaq, más de cuatro por ciento."),
 ("envidia", "Y Envidia, que días antes había tocado su nivel más bajo desde mayo de dos mil veinticinco, saltó más de once por ciento."),
 ("leccion", "¿La lección? Quien vendió por pánico se perdió justo este día. Los días más fuertes suelen llegar muy cerca de los peores, y nadie sabe cuándo."),
 ("ojo", "Ojo: esto no significa que ya pasó lo peor. El índice todavía está cerca de ocho por ciento por debajo de su récord."),
 ("cierre", "Por eso la clave no es adivinar el mercado, sino tener un plan y seguirlo con constancia. Y tú, cuando cayó, ¿vendiste, compraste o te quedaste quieto? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("es y pe quinientos", "S&P 500"), ("nueve de cada diez", "9 de cada 10"), ("tres coma diecinueve por ciento", "3,19 %"),
       ("dos mil veintiséis", "2026"), ("cuatro por ciento", "4 %"), ("Envidia", "Nvidia"), ("dos mil veinticinco", "2025"),
       ("once por ciento", "11 %"), ("ocho por ciento", "8 %")]
PAUSAS = {"tk": []}
