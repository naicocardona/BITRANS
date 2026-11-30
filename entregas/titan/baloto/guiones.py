# TITÁN · «Baloto: 99.000 años» · línea B · plata del día a día · voz Juan (ElevenLabs) · cierra con pregunta (Lady, 30 nov 2026)
# Probabilidad del premio mayor: 1 en 15.401.568 = C(43,5) × 16 (Portafolio; cálculo verificado). Sorteos: lunes, miércoles y sábado (3 por semana = 156 al año).
# 15.401.568 / 156 ≈ 98.728 años en promedio. Bogotá: ~7,9 millones de habitantes (DANE, proyección) → 15,4 M ≈ casi 2 Bogotás.
# EJEMPLO HIPOTÉTICO: apuesta de ~$6.000 (precio reportado por la prensa en jul. 2026; otras notas dicen $5.700) × 156 = $936.000 al año.
SH = [
 ("gancho", "Si juegas Baloto en todos los sorteos, tres veces por semana, te lo ganarías en promedio en noventa y nueve mil años."),
 ("prob", "La probabilidad del premio mayor es una en quince millones cuatrocientas mil. Y que el acumulado esté gigante no la cambia."),
 ("plata", "Ejemplo hipotético: con apuestas de unos seis mil pesos, jugar todos los sorteos te cuesta casi novecientos cuarenta mil pesos al año."),
 ("cierre", "Si juegas, que sea por diversión, no como plan. ¿Tú juegas Baloto? ¿Cuánto crees que te has gastado este año? Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "Si juegas Baloto en todos los sorteos, tres veces por semana, te lo ganarías en promedio en noventa y nueve mil años."),
 ("prob", "La probabilidad del premio mayor es una en quince millones cuatrocientas mil. Cinco números de cuarenta y tres, más la superbalota de dieciséis."),
 ("tamano", "Es como acertarle a una sola persona entre casi dos ciudades del tamaño de Bogotá."),
 ("plata", "Ejemplo hipotético: si cada apuesta te cuesta unos seis mil pesos y juegas los tres sorteos de la semana, son casi novecientos cuarenta mil pesos al año."),
 ("acum", "Y ojo: que el acumulado esté gigante no cambia la probabilidad. Sigue siendo una en quince millones."),
 ("leccion", "No se trata de no jugar nunca. Si juegas, que sea por diversión y con plata que no te haga falta. Es entretenimiento, no un plan."),
 ("cierre", "¿Tú juegas Baloto? ¿Cuánto crees que te has gastado este año? Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("noventa y nueve mil años", "99.000 años"), ("quince millones cuatrocientas mil", "15.401.568"), ("cuarenta y tres", "43"), ("dieciséis", "16"),
       ("seis mil pesos", "$6.000"), ("novecientos cuarenta mil pesos", "$936.000"), ("quince millones", "15 millones")]
