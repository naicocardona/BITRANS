# TITÁN · Línea B · «Mínimo 2027: ¿cuánto más te llega de verdad?» (15 dic 2026, noticia del día) · VIDEO ÚNICO TikTok + Shorts. Voz Juan.
# Seguimiento de «Mínimo 2027: 6,77 % o 16 %» (minimo_2027) y de «¿Cuánto te queda del mínimo?» (minimo_descuentos, 70.000+ vistas).
# Datos verificados el 15 dic 2026 (acuerdo en la mesa de concertación; falta expedir los decretos):
#   Mínimo 2027: $1.927.746 (+10,1 %); auxilio de transporte: $294.254 (+18,13 %); total: $2.222.000. Rigen desde el 1 ene 2027.
#     Noticias Caracol, Infobae, Vanguardia, ABC Economía (15 dic 2026).
#   Mínimo 2026: $1.750.905 (Decreto 0159 de 2026); auxilio 2026: $249.095 (Decreto 1470 de 2025).
#   Inflación a nov 2026: 6,62 % anual (DANE, 7 dic 2026).
# Cuentas propias: salud 4 % + pensión 4 % = 2 × $77.110 = $154.220 → neto 1.927.746 − 154.220 + 294.254 = $2.067.780;
#   neto 2026 $1.859.928 → +$207.852 al mes. 10,1 − 6,62 = 3,48 puntos (real ≈ 3,3 %). Prima completa = 2.222.000 / 2 = $1.111.000.
TK = [
 ("gancho", "Ya hay acuerdo: el salario mínimo de dos mil veintisiete sube diez coma uno por ciento. Pero, ¿cuánto más te llega de verdad a la cuenta?"),
 ("cifras", "Queda en un millón novecientos veintisiete mil setecientos cuarenta y seis pesos. Con el auxilio de transporte, que sube a doscientos noventa y cuatro mil doscientos cincuenta y cuatro, son dos millones doscientos veintidós mil."),
 ("neto", "Después de salud y pensión, a tu cuenta llegan unos dos millones sesenta y siete mil pesos. Son unos doscientos ocho mil más que este año."),
 ("inflacion", "Y la inflación, a noviembre, iba en seis coma seis dos por ciento. O sea que el aumento le gana a los precios por unos tres puntos."),
 ("prima", "Dato extra: con el mínimo nuevo, cada prima completa será de un millón ciento once mil pesos."),
 ("cierre", "El truco: aparta una parte del aumento desde enero, antes de que el bolsillo se acostumbre, y ponla a trabajar con constancia. ¿Qué vas a hacer con tu aumento? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("dos mil veintisiete", "2027"), ("diez coma uno por ciento", "10,1 %"), ("un millón novecientos veintisiete mil setecientos cuarenta y seis pesos", "$1.927.746"),
       ("doscientos noventa y cuatro mil doscientos cincuenta y cuatro", "$294.254"), ("dos millones doscientos veintidós mil", "$2.222.000"),
       ("dos millones sesenta y siete mil pesos", "$2.067.780"), ("doscientos ocho mil", "$208.000"), ("seis coma seis dos por ciento", "6,62 %"),
       ("tres puntos", "3 puntos"), ("un millón ciento once mil pesos", "$1.111.000")]
PAUSAS = {"tk": []}
