# TITÁN · Reflexión «¿Tus amigos deciden cuánto vas a ganar?» · tema tomado de una referencia de Lady (3 dic 2026: el entorno decide lo que te parece normal);
# texto, estructura y escenas propias de TITÁN (nada de sus frases ni de su look de reflector negro). Varios personajes del kit híbrido. Voz Juan. Cierra con pregunta.
# Dato real: Chetty et al., «Social capital I», Nature, 2022 (Opportunity Insights, Harvard), 21.000 millones de amistades de Facebook en EE. UU.:
#   si los niños de familias de bajos ingresos crecieran con la «conexión económica» (amigos de ingresos altos) del niño promedio de familia de ingresos altos,
#   sus ingresos de adultos subirían en promedio 20 % (ESTIMACIÓN del estudio). Entre las medidas de capital social, esa conexión fue la que más predijo la movilidad.
SH = [
 ("gancho", "Un estudio con veintiún mil millones de amistades encontró algo incómodo: los niños de familias de bajos ingresos que crecen con amigos de más plata llegan a ganar, en promedio, un veinte por ciento más."),
 ("estudio", "Datos de Estados Unidos, revista Nature, dos mil veintidós. De todo lo que midieron sobre amistades, lo que más pesó fue con quién se juntaban."),
 ("normal", "Lo que te parece normal con la plata lo aprendes de quien te rodea. Si nadie en tu casa invierte, suena a cosa de otros."),
 ("cambia", "No es alejarte de tu familia. Es cambiar la conversación: alguien que ahorre, un buen libro, una charla sin promesas."),
 ("cierre", "Tu entorno no te define, pero sí te entrena. ¿Alguien en tu familia invierte? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "Un estudio con veintiún mil millones de amistades encontró algo incómodo: los niños de familias de bajos ingresos que crecen con amigos de más plata llegan a ganar, en promedio, un veinte por ciento más."),
 ("estudio", "Lo publicó la revista Nature en dos mil veintidós, con datos de Estados Unidos. De todo lo que midieron sobre amistades, lo que más pesó fue con quién se juntaban."),
 ("normal", "¿Por qué? Porque lo que te parece normal con la plata lo aprendes de quien te rodea. Si en tu casa nadie invierte, invertir suena a cosa de otros."),
 ("cuota", "Si el plan de todos es la cuota, la tarjeta y la prima para gastarla, eso se vuelve lo normal. Y nadie te cuenta que hay otra forma."),
 ("ojo", "Ojo: esto no es alejarte de tu familia, ni buscar amigos millonarios."),
 ("cambia", "Es cambiar la conversación. Busca a alguien que ahorre y hable de plata sin pena. Lee un libro de inversión. Escucha a quien ya lo hace, con calma y sin promesas."),
 ("primera", "Y si en tu casa nadie invierte, puedes ser la primera persona que lo hace bien."),
 ("cierre", "Tu entorno no te define, pero sí te entrena. ¿Alguien en tu familia invierte? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("veintiún mil millones", "21.000 millones"), ("veinte por ciento", "20 %"), ("dos mil veintidós", "2022")]
PAUSAS = {"sh": [("veinte por ciento más.", 0.5)], "tk": [("veinte por ciento más.", 0.4)]}
