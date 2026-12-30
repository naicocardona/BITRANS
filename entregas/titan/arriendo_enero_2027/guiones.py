# TITÁN · «¿El arriendo sube el 1 de enero?» (miércoles 30 dic 2026) · video único TikTok + Shorts
# Ley 820 de 2003, art. 20 (vivienda urbana): cada 12 meses bajo un mismo precio; tope = 100 % del IPC del año calendario anterior; avisar monto y fecha por
#   servicio postal autorizado o por el mecanismo de notificación personal del contrato. Portafolio (28 dic 2026) y Pulzo (9 dic 2026).
# Inflación anual de noviembre 2026: 6,62 % (DANE, vía Portafolio). Dato de cierre: hacia el 8 de enero de 2027.
# Cuenta (ejemplo): $1.500.000 × 6,62 % = $99.300 al mes. De enero a abril (4 meses) = $397.200.
TK = [
 ("gancho", "¿Te dijeron que el arriendo sube el primero de enero? Ojo: puede que todavía no te lo puedan subir."),
 ("fecha", "En vivienda, la fecha que manda no es año nuevo: es la de tu contrato. Solo te lo pueden subir cuando completas doce meses pagando el mismo precio."),
 ("mayo", "¿Firmaste en mayo? Entonces, hasta mayo de dos mil veintisiete sigues pagando lo mismo."),
 ("tope", "¿Y cuánto pueden subirlo? Máximo lo que subieron los precios en dos mil veintiséis. No lo que subió el salario mínimo. En noviembre, la inflación iba en seis coma sesenta y dos por ciento, y el dato final sale hacia el ocho de enero."),
 ("cuenta", "Si quedara así, un arriendo de un millón y medio subiría máximo noventa y nueve mil trescientos pesos al mes."),
 ("aviso", "Además, te tienen que avisar el monto y la fecha, por correo autorizado o como diga tu contrato."),
 ("jugada", "Y aquí va la jugada: si a ti te sube en mayo, aparta esa diferencia desde enero. Son casi cuatrocientos mil pesos: un buen comienzo para tu colchón, y después, para invertir."),
 ("cierre", "¿A ti cuánto te subieron el arriendo este año? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("primero de enero", "1 de enero"), ("dos mil veintisiete", "2027"), ("dos mil veintiséis", "2026"), ("doce meses", "12 meses"), ("seis coma sesenta y dos por ciento", "6,62 %"), ("ocho de enero", "8 de enero"),
       ("un millón y medio", "$1.500.000"), ("noventa y nueve mil trescientos pesos", "$99.300"), ("cuatrocientos mil pesos", "$400.000")]
PAUSAS = {"tk": []}
