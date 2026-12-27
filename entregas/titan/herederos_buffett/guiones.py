# TITÁN · Línea A · «Los hijos de Buffett no heredan la plata» (para el 14 dic 2026) · VIDEO ÚNICO TikTok + Shorts. Voz Juan.
# Datos (verificados el 11 dic 2026):
#   Buffett murió el 1 dic 2026 (96 años), lo comunicó Berkshire (ver entregas/titan/warren_buffett).
#   Acciones restantes de Berkshire ≈ US$157.000 millones (Newsweek ~157.500; Fox Business ~156.600; Bloomberg ~160.000) → «unos 157.000 millones».
#   Van a cuatro fundaciones de la familia (Susan Thompson Buffett, Sherwood, Howard G. Buffett, NoVo); los hijos Susie, Howard y Peter las reparten;
#   plazo: 31 dic 2034 (Newsweek, Fox Business, Fortune 7 dic 2026).
#   Unanimidad: carta de Buffett, nov 2024 (Berkshire Hathaway News Release, Business Wire): «all foundation actions will require a unanimous vote»;
#   motivo: que a ningún hijo lo presionen solo por un sí; tres sucesores designados, «somewhat younger than my children».
#   Fundación Gates: más de US$47.000 millones en acciones de Berkshire entre 2006 y 2025; ya no recibe más (Yahoo Finance; Fox Business).
#   Frase de Buffett (Fortune, 1986): dejar a los hijos «suficiente para que puedan hacer cualquier cosa, pero no tanto como para que no hagan nada».
TK = [
 ("gancho", "Warren Buffett dejó unos ciento cincuenta y siete mil millones de dólares en acciones. Y sus tres hijos no se quedan con esa plata: les toca regalarla."),
 ("frase", "Buffett decía que a los hijos hay que dejarles lo suficiente para hacer cualquier cosa, pero no tanto como para no hacer nada."),
 ("plan", "Las acciones van a cuatro fundaciones de la familia. Susie, Howard y Peter deciden a dónde va, con plazo: hasta el treinta y uno de diciembre de dos mil treinta y cuatro."),
 ("regla", "Y hay una regla rara: cada decisión tiene que ser unánime. Si uno de los tres dice que no, no se hace. Buffett lo explicó en una carta de dos mil veinticuatro: así a ninguno lo presionan a solas por un sí."),
 ("gates", "¿Y la Fundación Gates? Recibió más de cuarenta y siete mil millones de dólares desde dos mil seis. Ahora no recibe nada más."),
 ("leccion", "La lección: una herencia no es solo plata, es un plan. Quién decide, con qué reglas y hasta cuándo."),
 ("cierre", "Si te tocara repartir con tus hermanos, ¿se pondrían de acuerdo en todo? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("ciento cincuenta y siete mil millones de dólares", "US$157.000 millones"), ("treinta y uno de diciembre de dos mil treinta y cuatro", "31 de diciembre de 2034"),
       ("dos mil veinticuatro", "2024"), ("cuarenta y siete mil millones de dólares", "US$47.000 millones"), ("dos mil seis", "2006")]
PAUSAS = {"tk": []}
