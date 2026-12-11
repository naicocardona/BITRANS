# TITÁN · Noticia · «Hoy cayeron 9 de cada 10» (10 dic 2026) · VIDEO ÚNICO TikTok + Shorts (decisión de Lady, 10 dic 2026). Voz Juan.
# Datos verificados el 10 dic 2026:
#   Cierres (Yahoo Finance, ^GSPC / ^IXIC): S&P 500 7.258,07 → 7.046,57 (−2,91 %); Nasdaq 24.063,38 → 23.334,34 (−3,03 %); Dow −3,13 % a 49.149 (Motley Fool, 10 dic 2026, 5:16 p. m. EST).
#   Amplitud: 465 de 494 integrantes del S&P 500 revisados cayeron (conteo propio con Yahoo Finance; lista de Wikipedia) → «9 de cada 10».
#   Nvidia −5,46 % (conteo propio, Yahoo). Caterpillar −7,77 % (Motley Fool).
#   CPI de EE. UU., noviembre 2026: +3,7 % anual; subyacente 2,9 % (BLS, USDL-26-1764, 10 dic 2026). Fed: +¼ punto el 9 dic (4–4¼ %).
#   Nscale (respaldada por Nvidia) frenó una obra en West Virginia (para Anthropic) mientras consigue financiación (Motley Fool, 10 dic 2026).
# No predice el mercado ni dice que compres o vendas.
TK = [
 ("gancho", "Ayer la Fed subió la tasa. Hoy, nueve de cada diez acciones del es y pe quinientos cayeron."),
 ("golpe", "El índice perdió casi tres por ciento en un solo día. El Nasdaq y el Dow, más de tres."),
 ("razones", "Fueron tres golpes seguidos. Uno: la tasa más alta. Dos: la inflación de Estados Unidos en noviembre salió en tres coma siete por ciento. Tres: Nscale, una empresa que construye centros de datos para inteligencia artificial, con respaldo de Envidia, frenó una obra mientras consigue la plata. Y Envidia cayó cerca de cinco y medio por ciento."),
 ("significa", "¿Qué significa para ti? Que la plata cara y las dudas con la inteligencia artificial pesan. Nadie sabe si mañana sigue cayendo o rebota. Un día rojo no es un plan, y vender por miedo tampoco."),
 ("cierre", "Si hoy viste tu cuenta en rojo, ¿qué hiciste: vendiste, compraste o no tocaste nada? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("nueve de cada diez", "9 de cada 10"), ("tres coma siete por ciento", "3,7 %"), ("Envidia", "Nvidia"), ("cinco y medio por ciento", "5,5 %"), ("tres por ciento", "3 %")]
PAUSAS = {"tk": []}
