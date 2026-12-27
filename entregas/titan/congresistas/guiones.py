# TITÁN · Línea B · «¿Cuánto gana un congresista? La cuenta en mínimos» (14 dic 2026) · VIDEO ÚNICO. Voz Juan.
# Nace del comentario de Glenis en «¿Cuánto te queda del mínimo?» (34.400 vistas): «los senadores cuánto ganan».
# Fuentes verificadas:
#   Asignación 2026 (reajuste 7 %, Decreto 0303 de 2026): básica $13.327.111 + gastos de representación $23.692.648 = $37.019.759
#     (Valora Analitik, 16 jul 2026; coincide con 2025 ×1,07: 12.455.243 y 22.142.662).
#   Prima especial de servicios: Decreto 2170 de 2013, $7.898.445 mensuales, «se reajustará anualmente en el mismo porcentaje en que se
#     reajuste la asignación básica». Valor 2025: $16.914.540 (Presidencia, 20 ene 2026) → 2026 ×1,07 ≈ $18.098.558 («alrededor de $18 millones», Valora).
#   Total ≈ $55.118.317 al mes (RCN: «$55,1 millones»).
#   Decreto 0030 del 19 ene 2026 derogó la prima para quienes se posesionaran desde el 20 jul 2026. El 16 jul 2026 el Consejo de Estado
#     (Sección Segunda, Sala de Conjueces) lo suspendió provisionalmente: la prima sigue mientras se decide la demanda (no es fallo de fondo).
#   Mínimo 2026: $1.750.905 (Decreto 0159 de 2026).
# Cierre cambiado a inversión (Lady, 14 dic 2026): voz = original hasta 57,45 s + voz/cierre_inversion.mp3 (162 créditos).
# Cuentas: 55.118.317 / 30 = $1.837.277 por día (> un mínimo) · 55.118.317 / 1.750.905 = 31,5 mínimos · 31,5 meses ≈ 2 años y 7 meses.
TK = [
 ("gancho", "Un congresista en Colombia gana en un solo día más de lo que tú ganas en un mes con el mínimo. Haz la cuenta conmigo."),
 ("sueldo", "En dos mil veintiséis, un congresista recibe trece millones trescientos mil pesos de sueldo básico, más veintitrés millones setecientos mil de gastos de representación."),
 ("prima", "Y encima, una prima especial de unos dieciocho millones. Total: unos cincuenta y cinco millones de pesos al mes."),
 ("dia", "Divide eso en treinta días: más de un millón ochocientos mil pesos diarios. El mínimo completo es un millón setecientos cincuenta mil."),
 ("decreto", "En enero, el Gobierno quiso quitar esa prima con un decreto. Pero en julio, el Consejo de Estado lo suspendió mientras estudia la demanda. Así que hoy la prima sigue."),
 ("tu", "Con el mínimo, para juntar lo que un congresista gana en un mes, tendrías que trabajar más de dos años y medio sin gastar un peso."),
 ("cierre", "La diferencia no está solo en cuánto ganas, sino en qué haces con lo que te sobra. Aunque sean cien mil pesos al mes, invertidos con constancia y bien diversificados, el tiempo trabaja a tu favor. ¿Tú cuánto apartas cada mes para invertir? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("dos mil veintiséis", "2026"), ("trece millones trescientos mil pesos", "$13,3 millones"), ("veintitrés millones setecientos mil", "$23,7 millones"),
       ("dieciocho millones", "$18 millones"), ("cincuenta y cinco millones de pesos", "$55 millones"), ("treinta días", "30 días"),
       ("un millón ochocientos mil pesos", "$1.800.000"), ("un millón setecientos cincuenta mil", "$1.750.905"), ("cien mil pesos", "$100.000")]
PAUSAS = {"tk": []}
