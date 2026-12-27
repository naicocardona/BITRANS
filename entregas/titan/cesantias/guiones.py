# TITÁN · Línea B · «Tus cesantías: la plata tuya que casi nadie mira» (14 dic 2026) · VIDEO ÚNICO. Voz Juan. Seguimiento de «¿Cuánto te queda del mínimo?» (18.000 vistas).
# Fuentes verificadas:
#   Ley 50 de 1990, art. 99 (texto oficial, Normograma Cancillería): liquidación el 31 de dic; intereses 12 % anual; «se consignará antes del 15 de febrero del año
#     siguiente, en cuenta individual a nombre del trabajador en el fondo de cesantía que el mismo elija. El empleador que incumpla el plazo señalado deberá pagar
#     un día de salario por cada día de retardo.»
#   Ley 52 de 1975 + Decreto 116 de 1976, art. 1: intereses del 12 % anual sobre el saldo al 31 de dic, pagados en enero del año siguiente, directo al trabajador.
#   CST art. 249: un mes de salario por cada año de servicios. Base incluye auxilio de transporte (Ley 1 de 1963, art. 7).
#   Retiros: vivienda (CST art. 256; Ley 50 de 1990 art. 102), educación (Ley 1809 de 2016), terminación del contrato.
# Cuentas 2026: (1.750.905 + 249.095) = $2.000.000 al año · intereses 12 % = $240.000 · un día de salario = 1.750.905 / 30 = $58.363.
TK = [
 ("gancho", "Si tu empresa no consigna tus cesantías antes del quince de febrero, te debe un día de salario por cada día de retraso. Y esa plata es tuya."),
 ("que", "Las cesantías son un mes de salario por cada año trabajado. Con el mínimo y el auxilio de transporte, son unos dos millones de pesos al año."),
 ("intereses", "Además, en enero la empresa te paga directamente intereses del doce por ciento: unos doscientos cuarenta mil pesos."),
 ("fondo", "Las cesantías van a un fondo a tu nombre, el que tú elijas. Y no se sacan para cualquier cosa: solo para vivienda, estudio o cuando termina tu contrato."),
 ("multa", "Si a mitad de febrero no aparecen en tu fondo, revisa. Por ley, te deben un día de salario por cada día de retraso. Con el mínimo, son unos cincuenta y ocho mil pesos por día."),
 ("ahorro", "Es un ahorro obligatorio que se va juntando sin que lo toques. Puede ser el comienzo de tu casa o de tu estudio."),
 ("cierre", "¿Tú sabes en qué fondo están tus cesantías? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("quince de febrero", "15 de febrero"), ("dos millones de pesos", "$2.000.000"), ("doce por ciento", "12 %"), ("doscientos cuarenta mil pesos", "$240.000"),
       ("cincuenta y ocho mil pesos", "$58.000")]
PAUSAS = {"tk": []}
