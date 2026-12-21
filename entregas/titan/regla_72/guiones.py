# TITÁN · «La regla del 72» (lunes 21 dic 2026) · video único TikTok + Shorts
# Regla: años para duplicar ≈ 72 / tasa. Exacto: 4 % → 17,7 años · 8 % → 9,0 · 12 % → 6,1.
# 30 años: 1,04^30 = 3,24 (1 millón → ~3,2 millones) · 1,12^30 = 29,96 (→ casi 30 millones). Ejemplos hipotéticos.
# Inflación 6,62 % (DANE, nov 2026): 72/6,62 = 10,9 · exacto ln2/ln1,0662 = 10,8 años → «unos once años».
TK = [
 ("gancho", "Hay una cuenta de cinco segundos que te dice en cuántos años se duplica tu plata. Y casi nadie la conoce."),
 ("regla", "Se llama la regla del setenta y dos. Divides setenta y dos entre la rentabilidad anual, y te da los años que tarda en duplicarse."),
 ("ejemplos", "Ejemplos hipotéticos: al cuatro por ciento anual, se duplica en unos dieciocho años. Al ocho por ciento, en nueve. Al doce por ciento, en solo seis."),
 ("treinta", "Y mira la diferencia en treinta años: al cuatro por ciento, un millón de pesos se vuelve unos tres millones doscientos mil. Al doce por ciento, casi treinta millones."),
 ("reves", "Pero la regla también funciona al revés. En noviembre, la inflación en Colombia fue de seis coma seis por ciento. A ese ritmo, la plata quieta pierde la mitad de su valor en unos once años."),
 ("ojo", "Ojo: es un cálculo aproximado, y ninguna rentabilidad está garantizada. Pero te muestra algo clave: la tasa y el tiempo pesan más de lo que parece."),
 ("cierre", "¿En cuántos años crees que se duplica tu plata hoy? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("cinco segundos","5 segundos"),("setenta y dos","72"),("cuatro por ciento","4 %"),("dieciocho años","18 años"),("ocho por ciento","8 %"),("doce por ciento","12 %"),("treinta años","30 años"),("un millón de pesos","$1 millón"),("tres millones doscientos mil","$3,2 millones"),("treinta millones","$30 millones"),("seis coma seis por ciento","6,6 %"),("once años","11 años")]
PAUSAS = {"tk": []}
