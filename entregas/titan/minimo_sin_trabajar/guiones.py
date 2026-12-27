# TITÁN · «¿Cuánta plata necesitas para ganarte un mínimo sin trabajar?» (miércoles 23 dic 2026) · video único TikTok + Shorts
# Datos: mínimo 2026 $1.750.905 (Decreto 0159 de 2026); CDT por encima de 13 % E.A. (Portafolio, 18 dic 2026); inflación anual nov 2026 6,62 % (DANE).
# Cuentas propias (ejemplo, antes de impuestos; intereses del año divididos en 12):
#   1.750.905 × 12 = $21.010.860; ÷ 0,13 = $161.622.000 (≈ $162 millones).
#   Poder de compra de una suma quieta tras 10 años al 6,62 %: 1/1,0662^10 = 52,7 %.
#   Tasa real = 1,13/1,0662 − 1 = 5,98 % → 21.010.860 / 0,0598 = $351,1 millones.
#   $300.000 al mes al 10 % E.A. (hipotético) → $162 millones en 17,5 años (aportas ≈ $63 millones). Sin invertir: 162.000.000 / 300.000 = 540 meses = 45 años.
TK = [
 ("gancho", "¿Cuánta plata necesitas para ganarte un salario mínimo al mes sin trabajar, solo con intereses? Cerca de ciento sesenta y dos millones de pesos."),
 ("cuenta", "La cuenta es así. El mínimo de este año, por doce meses, son veintiún millones. Y para que un CDT al trece por ciento anual te dé eso, necesitas ciento sesenta y dos millones. Antes de impuestos."),
 ("trampa", "Pero hay una trampa. Si te gastas todos los intereses, tu plata se queda quieta y los precios no. Con la inflación de hoy, en diez años esos millones perderían casi la mitad de su valor."),
 ("real", "Para que no pierda valor, tienes que reinvertir una parte. Y ahí la cifra cambia: necesitas cerca de trescientos cincuenta y un millones."),
 ("camino", "¿Suena imposible? Mira este ejemplo: trescientos mil pesos al mes, debajo del colchón, tardan cuarenta y cinco años en llegar a ciento sesenta y dos millones. Invertidos al diez por ciento anual, unos diecisiete años y medio."),
 ("cierre", "La diferencia la hace el tiempo. ¿Con cuánto al mes vivirías sin trabajar? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("ciento sesenta y dos millones de pesos", "$162 millones"), ("ciento sesenta y dos millones", "$162 millones"), ("doce meses", "12 meses"), ("veintiún millones", "$21 millones"),
       ("trece por ciento", "13 %"), ("diez años", "10 años"), ("trescientos cincuenta y un millones", "$351 millones"), ("trescientos mil pesos", "$300.000"),
       ("cuarenta y cinco años", "45 años"), ("diez por ciento", "10 %"), ("diecisiete años y medio", "17 años y medio")]
# La frase de la inflación se regrabó aparte (la primera toma decía «comprarían casi la mitad», pero la cuenta da 52,7 %: pierden 47,3 %).
PAUSAS = {"tk": []}
