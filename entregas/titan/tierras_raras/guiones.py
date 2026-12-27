# TITÁN · «Puede causar muchos problemas, pero la voy a firmar» · tierras raras (sábado 26 dic 2026) · video único TikTok + Shorts
# Verificado el 26 dic 2026:
#   Trump a NBC News, 24 dic: «I think it's a bill that can cause lots of problems, but I'm going to sign it» (Arab News/Reuters). Firma SIN confirmar al 26 dic.
#   Reuters exclusiva, 23 dic: China estudia nuevas restricciones a las tierras raras, «including a possible outright ban»; dos fuentes anónimas; no se sabe si ya decidió.
#   Cancillería china, 25 dic: amenaza de «contramedidas».
#   AIE: China hizo el 94 % de los imanes permanentes en 2024; cerca de 50 % en 2005.
#   Vie 25 dic: China Rare Earth Resources llegó a subir hasta 10 % en el día (Investing.com/Yahoo Finance). Nvidia −4,6 % el 22 dic (CNBC).
TK = [
 ("gancho", "Puede causar muchos problemas, pero la voy a firmar. Eso dijo Trump sobre la ley que le limita a China los chips más avanzados. Y China ya estaría pensando cómo responder."),
 ("respuesta", "Según Reuters, estudia frenar la venta de tierras raras, y hasta prohibirla del todo. Ojo: lo dicen fuentes anónimas, no hay nada oficial."),
 ("que", "¿Tierras raras? Son metales con los que se hacen imanes muy potentes. Están en carros eléctricos, en turbinas de viento y hasta en tu celular."),
 ("dato", "Y aquí está el poder de China: en dos mil veinticuatro fabricó noventa y cuatro de cada cien de esos imanes. En dos mil cinco, eran cerca de la mitad."),
 ("bolsa", "La bolsa ya se está moviendo. El martes, Envidia cayó cuatro coma seis por ciento por esa ley. Y este viernes, una empresa china de tierras raras llegó a subir diez por ciento."),
 ("leccion", "La misma pelea hunde a unas empresas y dispara a otras. Y nadie sabe cómo termina. Por eso no se trata de adivinar al ganador, sino de no tener toda tu plata en un solo sector, ni en un solo país."),
 ("cierre", "¿Quién tiene más que perder: Estados Unidos o China? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("dos mil veinticuatro", "2024"), ("noventa y cuatro de cada cien", "94 de cada 100"), ("dos mil cinco", "2005"), ("Envidia", "Nvidia"), ("cuatro coma seis por ciento", "4,6 %"), ("diez por ciento", "10 %")]
PAUSAS = {"tk": []}
