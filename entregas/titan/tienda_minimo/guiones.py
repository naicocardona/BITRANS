# TITÁN · Línea A/B (negocios) · «¿Cuánto tiene que vender una tienda para pagar un mínimo?» (14 dic 2026) · VIDEO ÚNICO. Voz Juan.
# Costo empresa de un mínimo: $2.715.573/mes (cálculo propio del 13 dic 2026, ver entregas/titan/minimo_descuentos/guiones.py; empresa exonerada art. 114-1 E.T., ARL I).
# EJEMPLO HIPOTÉTICO (marcado en pantalla): la tienda gana 20 pesos de cada 100 que vende (margen bruto 20 %).
#   Ventas necesarias = 2.715.573 / 0,20 = $13.577.865 al mes ≈ $13,6 M · ÷ 30 días = $452.596 diarios ≈ $450.000.
# Sin juicios sobre dueños ni empleados. Cierra con pregunta.
TK = [
 ("gancho", "Para pagarle un mínimo a un solo empleado, una tienda puede necesitar vender casi catorce millones de pesos al mes. Y eso, sin ganar nada para el dueño."),
 ("costo", "Un empleado del mínimo le cuesta al negocio unos dos millones setecientos quince mil pesos al mes, con aportes y prestaciones."),
 ("margen", "Ahora, un ejemplo hipotético: la tienda gana veinte pesos por cada cien que vende. Lo demás se va en comprar la mercancía."),
 ("cuenta", "Para sacar esos dos millones setecientos mil de ganancia, tiene que vender unos trece millones seiscientos mil al mes. O sea, unos cuatrocientos cincuenta mil pesos diarios, todos los días."),
 ("falta", "Y todavía falta el arriendo, los servicios y el sueldo del dueño."),
 ("familia", "Por eso muchas tiendas de barrio las atiende la misma familia. Antes de contratar, hay que hacer la cuenta."),
 ("cierre", "¿Tú cuánto crees que vende al día la tienda de tu barrio? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("catorce millones de pesos", "$14.000.000"), ("dos millones setecientos quince mil pesos", "$2.715.000"), ("veinte pesos por cada cien", "20 pesos por cada 100"),
       ("dos millones setecientos mil", "$2.700.000"), ("trece millones seiscientos mil", "$13.600.000"), ("cuatrocientos cincuenta mil pesos", "$450.000")]
PAUSAS = {"tk": []}
