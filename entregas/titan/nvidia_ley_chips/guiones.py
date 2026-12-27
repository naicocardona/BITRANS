# TITÁN · «Nvidia cayó 4,6 % en un día por una ley» (miércoles 23 dic 2026, noticia de ayer) · video único TikTok + Shorts
# Verificado el 23 dic 2026:
#   Nvidia −4,6 %, a US$134,93 el 22 dic 2026 (CNBC, Eurasia Business News). S&P 500 −0,42 %, a 7.318,07 (AP, CEO Economy). Índice PHLX de semiconductores −4,57 %; AMD −5,80 % (CEO Economy).
#   Ley: Senado por unanimidad (dom 20 dic); Cámara 331-0 (lun 21 dic). Prohíbe exportar a China los chips de IA más avanzados (NPR, ABC News, CNBC).
#   Trump, 22 dic: «we'll see»; tiene 10 días para vetarla antes de que se vuelva ley (ABC News, CNBC). Sin firmar al 23 dic.
#   Rebaja de calificación de S&P a Nvidia ese día: solo una fuente la reporta; NO se usa en el video.
# Cuenta propia (ejemplo hipotético, sin contar el dólar ni comisiones): $1.000.000 × 4,6 % = $46.000; × 0,42 % = $4.200.
TK = [
 ("gancho", "Ayer, Envidia cayó cuatro coma seis por ciento en un solo día. ¿Qué pasó? Una votación en el Congreso de Estados Unidos. Y te muestro por qué esto importa si inviertes."),
 ("ley", "El Congreso aprobó una ley que prohíbe venderle a China los chips de inteligencia artificial más avanzados. En la Cámara, la votación fue trescientos treinta y uno a cero."),
 ("golpe", "El golpe fue para todo el sector: el índice de los fabricantes de chips también bajó cerca de cuatro coma seis por ciento."),
 ("firma", "Y falta el final: la firma de Trump. Le preguntaron si la va a firmar y respondió: ya veremos. Tiene diez días para decidir si la veta."),
 ("cuenta", "Ahora mira esto. Ejemplo: con un millón de pesos solo en Envidia, ayer perdías cuarenta y seis mil. Con ese mismo millón repartido en las empresas del es y pe quinientos, perdías cerca de cuatro mil doscientos."),
 ("leccion", "Diversificar no evita las caídas. Pero hace que una sola noticia no decida por toda tu plata."),
 ("cierre", "¿Tú cuánto tienes en una sola acción? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("Envidia", "Nvidia"), ("cuatro coma seis por ciento", "4,6 %"), ("trescientos treinta y uno a cero", "331 a 0"), ("diez días", "10 días"),
       ("un millón de pesos", "$1 millón"), ("cuarenta y seis mil", "$46.000"), ("cuatro mil doscientos", "$4.200")]
PAUSAS = {"tk": []}
