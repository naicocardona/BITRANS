# TITÁN · Línea B · «¿Cuánto te queda del mínimo?» (13 dic 2026) · VIDEO ÚNICO TikTok + Shorts. Voz Juan.
# Datos verificados el 13 dic 2026:
#   Mínimo 2026: $1.750.905 (Decreto 0159 de 2026, transitorio). Auxilio de transporte: $249.095 (Decreto 1470 de 2025).
#   Descuentos al trabajador (Ley 100 de 1993): salud 4 % = $70.036 y pensión 4 % = $70.036 → $140.072. El auxilio no es base de aportes.
#   Neto: 1.750.905 − 140.072 + 249.095 = $1.859.928.
#   Costo empresa (cálculo propio; empresa exonerada de salud, SENA e ICBF por el art. 114-1 del E.T.; ARL riesgo I 0,522 %):
#     salario 1.750.905 + auxilio 249.095 + pensión 12 % 210.109 + ARL 9.140 + caja 4 % 70.036
#     + prima 8,33 % de 2.000.000 = 166.667 + cesantías 166.667 + intereses 1 % mes = 20.000 + vacaciones 1.750.905/24 = 72.954
#     = $2.715.573. Sin exoneración (+ salud 8,5 % 148.827 + SENA 2 % 35.018 + ICBF 3 % 52.527) ≈ $2.951.945.
#     Contraste: Alegra $2.863.225; Forbes ≈ $2,88 M; Valora Analitik ≈ $3 M (según exoneración y supuestos).
#   Diferencia costo − neto: 2.715.573 − 1.859.928 = $855.645.
#   Prima: mitad a más tardar el 30 de junio y mitad el 20 de diciembre (CST art. 306). Cesantías al fondo antes del 14 de febrero (Ley 50 de 1990).
# Sin opinar. Cierra con pregunta.
TK = [
 ("gancho", "El mínimo es un millón setecientos cincuenta mil novecientos cinco pesos. Pero a tu cuenta no llega eso, y a la empresa le cuesta mucho más."),
 ("descuentos", "Te descuentan cuatro por ciento de salud y cuatro de pensión: ciento cuarenta mil setenta y dos pesos. Y te suman el auxilio de transporte: doscientos cuarenta y nueve mil noventa y cinco."),
 ("neto", "A tu cuenta llegan un millón ochocientos cincuenta y nueve mil novecientos veintiocho."),
 ("empresa", "La empresa paga doce por ciento más de pensión, la caja de compensación y el seguro de riesgos. Y aparta para tu prima, tus cesantías con intereses y tus vacaciones."),
 ("total", "En total le cuestas unos dos millones setecientos quince mil pesos al mes. Más de ochocientos cincuenta mil que no ves en tu cuenta."),
 ("tuya", "Pero ojo: buena parte sí es tuya. La prima te llega en junio y diciembre, las cesantías van a un fondo a tu nombre y la pensión es tu ahorro."),
 ("cierre", "¿Sabías cuánto cuesta de verdad un mínimo? ¿Y qué haces con tu prima? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("un millón setecientos cincuenta mil novecientos cinco pesos", "$1.750.905"), ("cuatro por ciento", "4 %"), ("cuatro de pensión", "4 % de pensión"),
       ("ciento cuarenta mil setenta y dos pesos", "$140.072"), ("doscientos cuarenta y nueve mil noventa y cinco", "$249.095"),
       ("un millón ochocientos cincuenta y nueve mil novecientos veintiocho", "$1.859.928"), ("doce por ciento", "12 %"),
       ("dos millones setecientos quince mil pesos", "$2.715.000"), ("ochocientos cincuenta mil", "$850.000")]
PAUSAS = {"tk": []}
