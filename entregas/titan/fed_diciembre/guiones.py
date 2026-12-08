# TITÁN · Noticia (línea A) · «Mañana la Fed decide: qué significa para tu plata» · para publicar el 8 dic 2026. Voz Juan. Cierra con pregunta.
# Fuentes oficiales (copias en datos/): calendario FOMC 2026 (federalreserve.gov): reunión 8-9 dic 2026, con proyecciones; decisión 9 dic, 2:00 p. m. hora del Este = 2:00 p. m. de Colombia.
#   Comunicado del 28 oct 2026: mantuvo el rango en 3,75 % - 4 %; votación 10-2 (12 votantes); Lisa D. Cook y Beth M. Hammack preferían subir 0,25; «Inflation remains elevated».
# Expectativa del mercado (futuros de tasas, citados por medios al 27 nov - 7 dic 2026): subida de 0,25 casi descontada. En pantalla: «expectativa, no decisión».
# Sin predicciones de precio: «puede», y «nadie sabe cómo va a reaccionar la bolsa».
SH = [
 ("gancho", "Mañana a las dos de la tarde, hora de Colombia, doce personas en Estados Unidos toman una decisión que mueve la bolsa y el dólar en todo el mundo."),
 ("ahora", "Es la Reserva Federal. Su tasa hoy está entre tres coma setenta y cinco y cuatro por ciento, y casi todo el mercado espera que la suban un cuarto de punto, porque la inflación sigue alta."),
 ("importa", "Si sube la tasa, guardar plata en dólares paga más, y eso puede pesar en las acciones y mover el dólar frente al peso."),
 ("cierre", "Pero nadie sabe cómo va a reaccionar la bolsa. Se invierte con un plan, no adivinando noticias. ¿Vas a estar pendiente mañana? Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "Mañana a las dos de la tarde, hora de Colombia, doce personas en Estados Unidos toman una decisión que mueve la bolsa y el dólar en todo el mundo."),
 ("quees", "Es la Reserva Federal, el banco central de Estados Unidos. Decide la tasa de interés: el precio de la plata prestada allá."),
 ("ahora", "Hoy esa tasa está entre tres coma setenta y cinco y cuatro por ciento. En octubre la dejaron quieta, pero dos de sus miembros ya querían subirla."),
 ("espera", "Y casi todo el mercado espera que mañana la suban un cuarto de punto, porque la inflación sigue alta."),
 ("importa", "¿Por qué te importa si inviertes desde Colombia? Cuando la tasa sube, guardar plata en dólares paga más. Eso puede pesar en las acciones y mover el dólar frente al peso."),
 ("sorpresa", "Pero ojo: al mercado lo mueve más la sorpresa que la decisión. Si todos ya esperan la subida, la reacción puede ir para cualquier lado."),
 ("leccion", "Nadie sabe qué va a hacer la bolsa mañana. Por eso no se invierte adivinando una noticia: se invierte con un plan que aguante cualquier noticia."),
 ("cierre", "¿Vas a estar pendiente mañana a las dos de la tarde, o ni te enteras? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("tres coma setenta y cinco y cuatro por ciento", "3,75 % y 4 %"), ("un cuarto de punto", "un cuarto de punto (0,25)"), ("las dos de la tarde", "las 2:00 p. m."),
       ("doce personas", "12 personas")]
PAUSAS = {"sh": [], "tk": []}
