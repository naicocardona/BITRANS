# TITÁN · Línea B · «La cuesta de enero empieza el 16 de diciembre» · para publicar el 8 dic 2026. Voz Juan. Cierra con pregunta.
# Dato: la novena de aguinaldos va del 16 al 24 de diciembre (9 noches; tradición). Las cifras de gasto son EJEMPLO HIPOTÉTICO:
#   9 × 30.000 = 270.000 · regalos 300.000 · estrenos 250.000 · salidas 300.000 → 1.120.000. Sin tasas de tarjeta (no se citan cifras de intereses).
# No repite el video de la prima (25 nov): aquí el foco son los gastos de diciembre y las cuotas que llegan en el año siguiente.
SH = [
 ("gancho", "La cuesta de enero no empieza en enero. Empieza el dieciséis de diciembre, con la primera novena."),
 ("lista", "Nueve noches de buñuelos y natilla, el intercambio, los regalos, la ropa para estrenar y el famoso ya que es diciembre."),
 ("cuenta", "Ejemplo: treinta mil pesos por novena, más regalos, estrenos y salidas, y se te van más de un millón cien mil pesos en un mes."),
 ("cierre", "Y si va a la tarjeta a doce cuotas, en junio sigues pagando la natilla. Ponle un número a diciembre antes de gastar. ¿Cuánto llevas este diciembre? Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "La cuesta de enero no empieza en enero. Empieza el dieciséis de diciembre, con la primera novena."),
 ("novenas", "Son nueve noches seguidas: buñuelos, natilla, el aguinaldo para los niños y la vaca para la comida."),
 ("lista", "Después vienen el intercambio, los regalos, la ropa para estrenar el veinticuatro y el treinta y uno, y el famoso: ya que es diciembre."),
 ("cuenta", "Hagamos una cuenta de ejemplo: treinta mil pesos por novena son doscientos setenta mil. Súmale trescientos mil en regalos, doscientos cincuenta mil en estrenos y trescientos mil en salidas. Más de un millón cien mil pesos en un solo mes."),
 ("tarjeta", "Y si todo eso se va a la tarjeta a doce cuotas, en junio todavía estás pagando la natilla de diciembre."),
 ("leccion", "No se trata de no celebrar. Se trata de ponerle un número a diciembre antes de gastar: un tope para regalos, otro para salidas, y lo que no cabe, no se compra."),
 ("cierre", "¿Cuánto llevas gastado este diciembre? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("dieciséis de diciembre", "16 de diciembre"), ("Nueve noches", "9 noches"), ("nueve noches", "9 noches"), ("treinta mil pesos", "30.000 pesos"),
       ("doscientos setenta mil", "270.000"), ("trescientos mil", "300.000"), ("doscientos cincuenta mil", "250.000"),
       ("un millón cien mil pesos", "1.100.000 pesos"), ("doce cuotas", "12 cuotas"), ("el veinticuatro y el treinta y uno", "el 24 y el 31")]
PAUSAS = {"sh": [], "tk": []}
