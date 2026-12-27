# TITÁN · Línea B · «Mínimo 2027: 6,77 % o 16 %» (10 dic 2026, para publicar el 11 dic, día de mesa) · VIDEO ÚNICO TikTok + Shorts. Voz Juan.
# Datos verificados el 10 dic 2026:
#   Mínimo 2026: $1.750.905 (Decreto 0159 de 2026, transitorio).
#   Propuestas (Mintrabajo / Infobae / El Universal, 10 dic 2026): empresarios +6,77 % (= +$118.536 → $1.869.441); sindicatos +16 % (→ $2.031.049).
#   Inflación Colombia a noviembre 2026: 6,62 % anual (DANE, boletín IPC nov 2026, publicado el 7 dic).
#   Fechas (Infobae, 10 dic 2026): mesa el 11, 14 y 15 de diciembre; sin acuerdo, decreto del Gobierno a más tardar el 30 de diciembre.
#   Cuenta propia: 118.536 / 30 ≈ 3.951 pesos al día; 6,77 − 6,62 = 0,15 puntos por encima de la inflación.
# Sin opinar qué cifra es la correcta. Cierra con pregunta.
TK = [
 ("gancho", "Los empresarios piden que el salario mínimo suba seis coma siete siete por ciento. Los sindicatos, dieciséis. Y esta semana se sientan a negociar."),
 ("cifras", "Hoy el mínimo es un millón setecientos cincuenta mil novecientos cinco pesos. Con la propuesta de los empresarios, serían ciento dieciocho mil quinientos treinta y seis pesos más al mes. Con la de los sindicatos, quedaría en dos millones treinta y un mil cuarenta y nueve."),
 ("dia", "La cuenta que nadie hace: ciento dieciocho mil pesos al mes son unos tres mil novecientos cincuenta pesos al día."),
 ("inflacion", "Y la inflación, a noviembre, va en seis coma seis dos por ciento. O sea que casi todo ese aumento solo te devuelve lo que ya subieron los precios."),
 ("fechas", "Las fechas: hay mesa el once, el catorce y el quince de diciembre. Si no hay acuerdo, el Gobierno lo fija por decreto, a más tardar el treinta."),
 ("cierre", "Sea cual sea la cifra, la cuenta que importa es cuánto te sobra. ¿Cuánto crees que debería subir el mínimo? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("seis coma siete siete por ciento", "6,77 %"), ("dieciséis", "16 %"), ("un millón setecientos cincuenta mil novecientos cinco pesos", "$1.750.905"),
       ("ciento dieciocho mil quinientos treinta y seis pesos", "$118.536"), ("dos millones treinta y un mil cuarenta y nueve", "$2.031.049"),
       ("ciento dieciocho mil pesos", "$118.000"), ("tres mil novecientos cincuenta pesos", "$3.950"), ("seis coma seis dos por ciento", "6,62 %"),
       ("once", "11"), ("catorce", "14"), ("quince de diciembre", "15 de diciembre"), ("treinta", "30")]
PAUSAS = {"tk": []}
