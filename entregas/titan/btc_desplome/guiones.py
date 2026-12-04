# TITÁN · Noticia: «Bitcoin se desplomó hasta 41.800» (jue 4 dic 2026) · voz Juan · cierra con pregunta · sin predecir el mercado
# Datos (Yahoo Finance BTC-USD, datos/): cierre 2 dic 58.868; mínimo horario 41.825 (4 dic 23:00 UTC = 6 p. m. Colombia), el más bajo desde el 29 ene 2024;
#   caída 2 dic→mínimo −29,0 %; máximo histórico 126.198 (6 oct 2025) → mínimo −66,9 %.
# Causas (AP vía Yahoo Finance, 4 dic 2026): la NSA, con la Oficina del Director Nacional Cibernético y CISA, dijo que empresas de IA le advirtieron de
#   «una amenaza significativa» a la criptografía combinada con avances en computación cuántica, aunque «no representa una amenaza inmediata y generalizada».
#   CoinShares (Butterfill): no hay ningún ataque demostrado contra Bitcoin. Coinbase (nota de Colin Basco): los ETF spot de bitcoin en EE. UU. tuvieron en noviembre
#   su mayor salida neta mensual desde su lanzamiento. Liquidaciones > 1.000 millones de dólares en 24 h (Crypto Briefing, 4 dic 2026).
SH = [
 ("gancho", "Bitcoin se desplomó casi treinta por ciento en dos días. Pasó de casi cincuenta y nueve mil a cuarenta y un mil ochocientos dólares. Y casi nadie sabe por qué."),
 ("nsa", "La razón: agencias de seguridad de Estados Unidos advirtieron que la inteligencia artificial y la computación cuántica podrían amenazar la criptografía. No hay ningún ataque demostrado, pero el miedo bastó."),
 ("prestada", "Y en veinticuatro horas se liquidaron más de mil millones de dólares de gente que invirtió con plata prestada. Eso lo hundió más."),
 ("cierre", "La lección no es adivinar el rebote: es tamaño pequeño, sin plata prestada y diversificado. ¿Tú compraste, vendiste o no hiciste nada? Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "Bitcoin se desplomó casi treinta por ciento en dos días. Pasó de casi cincuenta y nueve mil a cuarenta y un mil ochocientos dólares. Y casi nadie sabe por qué."),
 ("maximo", "En octubre del año pasado valía ciento veintiséis mil dólares. Esta semana llegó a estar sesenta y siete por ciento abajo: su nivel más bajo desde enero de dos mil veinticuatro."),
 ("nsa", "¿Qué pasó? La Agencia de Seguridad Nacional de Estados Unidos advirtió que la inteligencia artificial y la computación cuántica podrían amenazar la criptografía. Y Bitcoin depende de ella."),
 ("calma", "Pero aclaró que no es una amenaza inmediata, y no hay ningún ataque demostrado. El miedo llegó antes que el peligro."),
 ("fondos", "Además, los fondos de Bitcoin en la bolsa de Estados Unidos tuvieron en noviembre su mayor salida de plata desde que existen."),
 ("prestada", "Y luego vino el efecto dominó: en veinticuatro horas se liquidaron más de mil millones de dólares de gente que invirtió con plata prestada. Les venden a la fuerza, y eso lo hunde más."),
 ("leccion", "¿La lección? No es adivinar si rebota. Un activo que puede caer sesenta y siete por ciento pide tamaño pequeño, nada de plata prestada y un portafolio diversificado."),
 ("cierre", "Nadie sabe qué hará mañana. ¿Tú qué hiciste esta semana: compraste, vendiste o no hiciste nada? Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("treinta por ciento", "30 %"), ("casi cincuenta y nueve mil", "casi 59.000"), ("cuarenta y un mil ochocientos dólares", "41.800 dólares"),
       ("ciento veintiséis mil dólares", "126.000 dólares"), ("sesenta y siete por ciento", "67 %"), ("dos mil veinticuatro", "2024"),
       ("veinticuatro horas", "24 horas"), ("mil millones de dólares", "1.000 millones de dólares")]
PAUSAS = {"sh": [("por qué.", 0.4)], "tk": []}
