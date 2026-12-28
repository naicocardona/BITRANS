# TITÁN · «EE. UU. atacó Cuba. ¿Y la bolsa?» (lunes 28 dic 2026) · video único TikTok + Shorts
# Hechos (CNBC, Al Jazeera, 28 dic 2026): ataque hacia las 3 a. m. de La Habana; Trump: destruyó una instalación militar y un astillero en el puerto
#   (drones aéreos y marinos). Díaz-Canel: «ataque limitado pero completamente injustificado», una persona herida.
# Bolsa: S&P 500 −0,52 % a las 9:53 a. m. ET (Reuters) y −0,4 % (AP); parte de la caída viene de los chips. Aún no había cierre al grabar.
# Historia: tabla de LPL Research (2 mar 2026, republicada por Investing.com). 26 eventos con datos; 22 se recuperaron en < 60 días (conteo propio).
#   Misiles 1962: −6,6 %, 18 días. Pearl Harbor: −19,8 %, 307 días. Los otros: Corea 82, Kuwait 189, Tet 65. La tabla no aclara si son días hábiles o calendario.
TK = [
 ("gancho", "Estados Unidos atacó Cuba esta madrugada. ¿Y la bolsa? Esta mañana caía menos de uno por ciento."),
 ("que", "Trump dice que destruyó drones militares en el puerto de La Habana. Cuba lo llamó un ataque injustificado y reportó una persona herida."),
 ("miedo", "Con una noticia así, dan ganas de vender todo. Pero mira la historia."),
 ("misiles", "En mil novecientos sesenta y dos, con la crisis de los misiles en Cuba, la bolsa de Estados Unidos cayó seis coma seis por ciento. ¿Cuánto tardó en recuperarse? Dieciocho días."),
 ("estudio", "Un estudio revisó veintiséis sustos así: guerras, atentados y ataques. En veintidós, la bolsa se recuperó en menos de sesenta días."),
 ("pero", "Pero no siempre. Después de Pearl Harbor cayó casi veinte por ciento, y tardó trescientos siete días. Y nadie sabe cuál le toca."),
 ("leccion", "Por eso el plan va antes que el susto: invertir plata que no necesites pronto, repartirla en varios sectores y países, y no decidir con la noticia en la mano."),
 ("cierre", "Cuando ves una noticia así, ¿vendes, esperas o compras? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("uno por ciento", "1 %"), ("mil novecientos sesenta y dos", "1962"), ("seis coma seis por ciento", "6,6 %"), ("Dieciocho días", "18 días"), ("veintiséis sustos", "26 sustos"), ("En veintidós", "En 22"),
       ("sesenta días", "60 días"), ("veinte por ciento", "20 %"), ("trescientos siete días", "307 días")]
PAUSAS = {"tk": []}
