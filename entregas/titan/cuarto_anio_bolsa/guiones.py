# TITÁN · «Cuarto año seguido subiendo. ¿Y el quinto?» (jueves 31 dic 2026) · video único TikTok + Shorts
# S&P 500 al cierre del 30 dic 2026: 7.331,44 (+7,10 % en el año; cierre de 2025: 6.845,50). Para romper la racha tendría que caer 6,6 % el 31 dic.
# 2023 +24,2 %, 2024 +23,3 %, 2025 +16,4 %. Cuatro alzas seguidas solo cinco veces desde 1928; quinto año: 1946 −12 %, 1953 −7 %, 1986 +14,6 %, 1999 +19,5 %, 2007 +3,5 %; 2008 −38,5 %
#   (Yahoo Finance / 24/7 Wall St., 29 dic 2026). Antes de 1957 el índice tenía menos de 500 acciones.
# Cuenta: cierre de 2022 3.839,50 → 7.331,44 = ×1,909 → $1.000.000 ≈ $1.909.000 (hipotético, sin dividendos, comisiones, impuestos ni cambio del dólar).
TK = [
 ("gancho", "La bolsa de Estados Unidos está a punto de cerrar su cuarto año seguido subiendo. ¿Y sabes qué pasó las otras veces, en el quinto año?"),
 ("cuenta", "Primero, la cuenta: un millón de pesos que entró al empezar dos mil veintitrés sería hoy cerca de un millón novecientos mil."),
 ("rara", "Pero una racha así es rara. Desde mil novecientos veintiocho, solo se había visto cinco veces."),
 ("quinto", "¿Y el quinto año? Tres veces subió, y dos veces cayó: doce por ciento en mil novecientos cuarenta y seis, y siete por ciento en el cincuenta y tres."),
 ("ultima", "La última fue en dos mil siete. Ese año subió tres y medio por ciento. Y al siguiente, la bolsa se desplomó treinta y ocho por ciento."),
 ("nadie", "¿Entonces en dos mil veintisiete se cae? Nadie lo sabe. Cinco casos son muy poquitos para adivinar el futuro."),
 ("decide", "Lo que sí puedes decidir es cómo inviertes: poco a poco, repartiendo tu plata, y sin meter la que vas a necesitar pronto."),
 ("cierre", "¿Tú qué crees: dos mil veintisiete sube, o baja? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("un millón de pesos", "$1 millón"), ("un millón novecientos mil", "$1.900.000"), ("dos mil veintitrés", "2023"), ("dos mil veintisiete", "2027"), ("dos mil siete", "2007"), ("mil novecientos veintiocho", "1928"), ("mil novecientos cuarenta y seis", "1946"),
       ("cincuenta y tres", "53"), ("doce por ciento", "12 %"), ("siete por ciento", "7 %"), ("tres y medio por ciento", "3,5 %"), ("treinta y ocho por ciento", "38 %"), ("cinco veces", "5 veces")]
PAUSAS = {"tk": []}
