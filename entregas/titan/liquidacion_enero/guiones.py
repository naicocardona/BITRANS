# TITÁN · Línea B · «¿Renuncias en enero? Esto es lo que te deben» (17 dic 2026) · VIDEO ÚNICO TikTok + Shorts. Voz Juan.
# Nace de los comentarios de la semana (María, David, Lynda, Erika) sobre liquidación y cesantías.
# Datos verificados:
#   Mínimo 2026: $1.750.905 (Decreto 0159 de 2026); auxilio de transporte 2026: $249.095 (Decreto 1470 de 2025).
#   Cesantías: un mes de salario por año (CST art. 249); el auxilio entra en la base (Ley 1 de 1963, art. 7) → $2.000.000.
#   Si el contrato termina antes del 14 de febrero, las cesantías no consignadas se pagan directamente al trabajador
#     (Ley 50 de 1990, art. 99, numerales 3 y 4; verificado el 16 dic 2026 en Gerencie y en el texto de la ley).
#   Intereses sobre cesantías: 12 % anual (Ley 52 de 1975) → $240.000.
#   Vacaciones no disfrutadas: se compensan en dinero al terminar el contrato (CST art. 189); 15 días hábiles por año,
#     liquidados con el salario sin auxilio → 1.750.905 / 30 × 15 = $875.452.
#   EJEMPLO HIPOTÉTICO: año completo 2026 con el mínimo, sin vacaciones tomadas ni cesantías consignadas:
#     2.000.000 + 240.000 + 875.452 = $3.115.452 (≈ «más de tres millones»).
TK = [
 ("gancho", "¿Vas a renunciar en enero? Si ganas el mínimo, trabajaste todo el año y no tomaste vacaciones, te deben más de tres millones de pesos. Y mucha gente firma la liquidación sin revisarla."),
 ("cesantias", "Primero, las cesantías: por todo dos mil veintiséis son dos millones de pesos, porque el auxilio de transporte también cuenta. Y si te vas antes del catorce de febrero y no te las han consignado, te las pagan directo a ti."),
 ("intereses", "Segundo, los intereses: el doce por ciento de tus cesantías, o sea doscientos cuarenta mil pesos."),
 ("vacaciones", "Tercero, las vacaciones que no tomaste: quince días de salario, unos ochocientos setenta y cinco mil pesos."),
 ("extras", "Súmale los días trabajados de enero y la prima proporcional. Pide la liquidación por escrito y revisa cada valor antes de firmar."),
 ("cierre", "Y como esa plata llega toda junta, aparta una parte para el colchón mientras llega lo próximo, y otra ponla a trabajar con constancia. ¿Alguna vez firmaste una liquidación sin revisarla? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("tres millones de pesos", "$3.000.000"), ("dos mil veintiséis", "2026"), ("dos millones de pesos", "$2.000.000"),
       ("catorce de febrero", "14 de febrero"), ("doce por ciento", "12 %"), ("doscientos cuarenta mil pesos", "$240.000"),
       ("quince días", "15 días"), ("ochocientos setenta y cinco mil pesos", "$875.000")]
PAUSAS = {"tk": []}
