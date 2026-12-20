# TITÁN · «La natillera: ¿quién responde por tu plata?» · línea B · plata del día a día · voz Juan (ElevenLabs)
# Supersociedades (ABC de la captación ilegal, 2018): natilleras, cadenas, roscas y fondos familiares son formas informales de ahorro que carecen de una regulación que las ampare;
#   captar masivamente (p. ej., de más de 20 personas) sin autorización de la Superfinanciera o la Supersolidaria es captación ilegal.
# Fogafín: seguro de depósitos hasta $50 millones por persona y por entidad inscrita (bancos y otras entidades vigiladas por la SFC; La FM 2026, La República; fogafin.gov.co).
# EJEMPLO HIPOTÉTICO: $50.000 cada quincena × 24 = $1.200.000. No se acusa a nadie: muchas natilleras salen bien.
SH = [
 ("gancho", "En diciembre se reparten las natilleras. Pero antes de meter tu plata en una, hazte una pregunta: si algo sale mal, ¿quién responde?"),
 ("riesgo", "La natillera no está vigilada por ninguna superintendencia. Si quien la maneja se va, o le roban la plata, no hay seguro que responda."),
 ("ejemplo", "Ejemplo hipotético: cincuenta mil pesos cada quincena, todo el año. Un millón doscientos mil pesos en juego."),
 ("banco", "En un banco o una entidad inscrita en Fogafín, tus depósitos tienen un seguro de hasta cincuenta millones de pesos."),
 ("cierre", "No es desconfiar de todos: es saber qué riesgo corres. Haz tu cuenta. Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "En diciembre se reparten las natilleras. Pero antes de meter tu plata en una el otro año, hazte una pregunta: si algo sale mal, ¿quién responde?"),
 ("que", "La natillera es un ahorro entre amigos, familia o compañeros de trabajo. Funciona por confianza, y muchas veces sale bien."),
 ("riesgo", "Pero no está vigilada por ninguna superintendencia. Si quien la maneja se enferma, se va, o le roban la plata, no hay seguro que responda."),
 ("ejemplo", "Ejemplo hipotético: Carlos puso cincuenta mil pesos cada quincena, todo el año. Un millón doscientos mil pesos. Si la natillera se pierde, los pierde todos."),
 ("banco", "En cambio, en un banco o una entidad inscrita en Fogafín, tus depósitos tienen un seguro de hasta cincuenta millones de pesos por persona y por entidad."),
 ("ojo", "Y ojo: si alguien recibe plata de mucha gente prometiendo ganancias, puede ser captación ilegal. Eso lo advierte la Superintendencia de Sociedades."),
 ("cierre", "No se trata de desconfiar de todos, sino de saber qué riesgo corres. Haz tu cuenta. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("cincuenta mil pesos", "$50.000"), ("Un millón doscientos mil pesos", "$1.200.000"), ("cincuenta millones de pesos", "$50 millones")]
