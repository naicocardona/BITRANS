# TITÁN · Línea B · «Cada puente te sale más caro de lo que crees» · para el festivo del 8 dic 2026. Voz Juan. Cierra con pregunta.
# Festivos 2026 en Colombia (Ley 51 de 1983, «Ley Emiliani»; calculados con la Pascua del 5 abr 2026): 18 festivos.
#   Lunes: 12 ene, 23 mar, 18 may, 8 jun, 15 jun, 29 jun, 20 jul, 17 ago, 12 oct, 2 nov, 16 nov (11) · viernes: 1 may, 7 ago, 25 dic (3) · jueves y viernes santos 2-3 abr ·
#   jueves 1 ene · martes 8 dic.  → 15 fines de semana largos (11 lunes + 3 viernes + Semana Santa).
# Cifras de gasto: EJEMPLO HIPOTÉTICO (200.000 pesos por puente). Salario mínimo 2026: $1.750.905 (Decreto 0159 de 2026). 3.000.000 / 1.750.905 = 1,71.
SH = [
 ("gancho", "Este año Colombia tiene dieciocho festivos y quince fines de semana largos. Y cada puente te sale más caro de lo que crees."),
 ("gastos", "No es solo el paseo: es el almuerzo afuera, el domicilio, la gasolina, los peajes y el famoso ya que estamos."),
 ("cuenta", "Ejemplo: si en cada puente se te van doscientos mil pesos que no tenías planeados, en quince puentes son tres millones al año. Casi dos salarios mínimos."),
 ("cierre", "No se trata de no descansar: ponle un tope al puente y lo que sobre, apártalo. ¿Cuánto se te va a ti en un puente? Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "Este año Colombia tiene dieciocho festivos y quince fines de semana largos. Y cada puente te sale más caro de lo que crees."),
 ("emiliani", "Desde mil novecientos ochenta y tres, una ley pasa muchos festivos para el lunes. Por eso tenemos tantos puentes."),
 ("gastos", "Y el puente no es solo el paseo. Es el almuerzo afuera, el domicilio, la gasolina, los peajes, el antojo y el famoso ya que estamos."),
 ("cuenta", "Hagamos una cuenta de ejemplo: si en cada puente se te van doscientos mil pesos que no tenías planeados, en quince puentes son tres millones de pesos al año."),
 ("salario", "Eso es casi dos salarios mínimos. Y casi nadie lo anota."),
 ("tope", "No se trata de no descansar. Se trata de decidir antes: ponle un tope a cada puente, y lo que no gastes, apártalo ese mismo día."),
 ("invertir", "Si una parte de esa plata la separas para ahorrar o invertir, el puente también trabaja para ti."),
 ("cierre", "¿Cuánto se te va a ti en un puente? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("dieciocho festivos", "18 festivos"), ("quince fines de semana", "15 fines de semana"), ("quince puentes", "15 puentes"),
       ("doscientos mil pesos", "200.000 pesos"), ("tres millones", "3 millones"), ("dos salarios mínimos", "2 salarios mínimos"),
       ("mil novecientos ochenta y tres", "1983")]
PAUSAS = {"sh": [], "tk": []}
