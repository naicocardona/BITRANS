# TITÁN · «La peor Nochebuena de la bolsa» (jueves 24 dic 2026) · video único TikTok + Shorts
# Fuentes: 24 dic 2018: S&P 500 −2,7 %, cierre 2.351,10; −20,06 % desde su máximo (CNBC, Nasdaq); peor Nochebuena de la historia (UPI). Media jornada.
#   26 dic 2018: S&P 500 +5,0 %, a 2.467,70; mejor día en casi 10 años, desde marzo de 2009 (AP/PBS, NPR).
#   22 dic 2026: S&P 500 cerró en 7.318,07 (AP, CEO Economy). 7.318,07 / 2.351,10 = ×3,11, sin dividendos.
TK = [
 ("gancho", "Un veinticuatro de diciembre como hoy, la bolsa de Estados Unidos vivió la peor Nochebuena de su historia. Y lo más increíble pasó dos días después."),
 ("caida", "Fue en dos mil dieciocho. En media jornada, el es y pe quinientos cayó dos coma siete por ciento. Y ya venía veinte por ciento abajo desde su punto más alto."),
 ("cena", "Imagínate la cena: todos celebrando, y tú mirando tu cuenta en rojo. ¿Vendes o esperas?"),
 ("rebote", "El veinticinco no abrió. Y el veintiséis subió cinco por ciento en un solo día: su mejor día en casi diez años. Quien vendió con miedo en Nochebuena, se lo perdió."),
 ("hoy", "Ese día el índice cerró en dos mil trescientos cincuenta y un puntos. Este martes cerró en siete mil trescientos dieciocho. Más del triple, sin contar dividendos."),
 ("ojo", "Ojo: no siempre se recupera tan rápido, y una sola acción puede no volver. Por eso, la plata que vas a necesitar pronto no debería estar en la bolsa."),
 ("cierre", "El plan se hace antes, con calma, no en medio del susto. ¿Tú habrías vendido esa Nochebuena? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("dos mil dieciocho", "2018"), ("dos coma siete por ciento", "2,7 %"), ("veinte por ciento", "20 %"), ("cinco por ciento", "5 %"), ("diez años", "10 años"),
       ("dos mil trescientos cincuenta y un puntos", "2.351 puntos"), ("siete mil trescientos dieciocho", "7.318"), ("veinticuatro", "24"), ("veinticinco", "25"), ("veintiséis", "26"), ("es y pe quinientos", "S&P 500")]
PAUSAS = {"tk": []}
