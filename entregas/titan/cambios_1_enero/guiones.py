# TITÁN · «Mañana cambian 5 cosas en tu plata» (jueves 31 dic 2026) · video único TikTok + Shorts
# 1 Mínimo 2027 $1.927.746 + auxilio $294.254 (Decretos 1985 y 1986 de 2026); neto $2.067.780 (El Tiempo) − neto 2026 $1.859.928 = +$207.852.
# 2 IVA 19 %: celulares y tabletas de hasta 22 UVT (≈ $1,2 M), computadores de hasta 50 UVT y envíos del exterior de hasta US$200 pierden la exclusión (El Colombiano, El Tiempo; Ley 2646 de 2026).
# 3 Bebidas azucaradas con 9 g o más por 100 ml: $68 (2026) → $72 (2027): 1,5 L = $1.020 → $1.080 (Actualícese, art. 61).
# 4 Salud del trabajador dependiente: hasta 3 mínimos 4 %; >3 a 4: 4,5 %; >4 a 10: 5,5 %… (El Espectador, El Colombiano, Resolución 3111 de Minsalud).
#   $8.000.000 = 4,15 mínimos → 4 % $320.000 → 5,5 % $440.000 = +$120.000.
# 5 Renta: tope de ingresos 1.400 → 1.040 UVT ($57.899.920 con UVT 2027 $55.673; antes serían $77.942.200). Aplica a los ingresos de 2027 (ver declarar_renta_2027).
TK = [
 ("gancho", "Mañana cambian cinco cosas en tu plata. Una te da más. Las otras cuatro te pueden costar."),
 ("minimo", "Uno: el salario mínimo. Con auxilio de transporte, y ya con los descuentos, llegan casi doscientos ocho mil pesos más al mes."),
 ("iva", "Dos: los celulares de hasta un millón doscientos mil, más o menos, no pagaban IVA. Ahora pagan diecinueve por ciento. Y los pedidos del exterior de hasta doscientos dólares, también."),
 ("gaseosa", "Tres: las gaseosas con más azúcar. El impuesto de una de litro y medio sube de mil veinte a mil ochenta pesos."),
 ("salud", "Cuatro: la salud. Si ganas más de tres mínimos, te descuentan más. Con un sueldo de ocho millones, son ciento veinte mil pesos más al mes."),
 ("renta", "Y cinco: la renta. El tope para declarar baja a unos cincuenta y ocho millones de ingresos en el año. Con la regla anterior serían casi setenta y ocho."),
 ("decide", "Entonces, antes de que el aumento se te vaya en todo esto, decide hoy cuánto vas a apartar. Primero para tu colchón, y después, para invertir."),
 ("cierre", "¿Cuál de las cinco te pega más duro? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("doscientos ocho mil pesos", "$208.000"), ("un millón doscientos mil", "$1.200.000"), ("diecinueve por ciento", "19 %"), ("doscientos dólares", "US$200"), ("mil veinte", "$1.020"), ("mil ochenta pesos", "$1.080"),
       ("ocho millones", "$8 millones"), ("ciento veinte mil pesos", "$120.000"), ("cincuenta y ocho millones", "$58 millones"), ("setenta y ocho", "$78 M")]
PAUSAS = {"tk": []}
