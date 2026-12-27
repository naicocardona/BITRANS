# TITÁN · Línea B · «¿Trabajas el 25? Te deben pagar casi el doble» (15 dic 2026) · VIDEO ÚNICO TikTok + Shorts. Voz Juan.
# Fuentes verificadas (15 dic 2026):
#   Recargo dominical y festivo: 90 % desde el 1 jul 2026 (Ley 2466 de 2025, reforma laboral; 80 % desde jul 2025, 100 % desde jul 2027).
#     Bloomberg Línea 1 jul 2026; Portafolio («si gana el mínimo»); El Espectador.
#   Jornada máxima: 42 horas semanales desde el 15 jul 2026 (Ley 2101 de 2021) → 210 horas al mes (Forvis Mazars).
#   Trabajo nocturno: de 7:00 p. m. a 6:00 a. m. desde el 25 dic 2025 (Ley 2466 de 2025), recargo del 35 % (El Tiempo); se suma al festivo.
#   Mínimo 2026: $1.750.905 (Decreto 0159 de 2026).
# Cuentas (propias): hora ordinaria 1.750.905 / 210 = $8.337,6 · hora festiva ×1,9 = $15.841,5 · 8 horas = $126.732.
# Calendario: jue 24 dic y jue 31 dic son días hábiles; vie 25 dic y vie 1 ene 2027 son festivos (el 1 ene sigue al 90 %: el 100 % es desde jul 2027).
TK = [
 ("gancho", "¿Te toca trabajar el veinticinco de diciembre? Cada hora te la tienen que pagar casi al doble. Y ojo: el veinticuatro no es festivo."),
 ("ley", "Desde julio, con la reforma laboral, el recargo por trabajar un domingo o un festivo subió al noventa por ciento."),
 ("hora", "Con el mínimo, una hora normal vale unos ocho mil trescientos pesos. Ese día, cada hora vale unos quince mil ochocientos."),
 ("turno", "Un turno de ocho horas el veinticinco: unos ciento veintiséis mil pesos. Y lo mismo el primero de enero."),
 ("noche", "El veinticuatro y el treinta y uno son días normales. Pero si trabajas de noche, desde las siete, te suman el treinta y cinco por ciento. Y desde la medianoche, ya es festivo."),
 ("revisa", "Revisa tu desprendible de enero. Si no aparece, es plata tuya y la puedes reclamar."),
 ("cierre", "Y esa plata extra no tiene que irse en diciembre. Si apartas una parte y la inviertes con constancia, el tiempo trabaja a tu favor. ¿Te toca trabajar el veinticinco o el primero? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("veinticinco de diciembre", "25 de diciembre"), ("veinticuatro", "24"), ("veinticinco", "25"), ("treinta y uno", "31"),
       ("noventa por ciento", "90 %"), ("ocho mil trescientos pesos", "$8.338"), ("quince mil ochocientos", "$15.842"),
       ("ocho horas", "8 horas"), ("ciento veintiséis mil pesos", "$126.700"), ("primero de enero", "1.º de enero"),
       ("las siete", "las 7 p. m."), ("treinta y cinco por ciento", "35 %"), ("el primero?", "el 1.º?")]
PAUSAS = {"tk": []}
