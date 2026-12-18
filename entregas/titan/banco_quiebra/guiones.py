# TITÁN · Línea B → inversión · «Si tu banco quiebra mañana, ¿cuánto te devuelven?» (para publicar el 20 dic 2026) · VIDEO ÚNICO TikTok + Shorts. Voz Juan.
# Datos verificados el 18 dic 2026:
#   Seguro de depósitos de Fogafín: automático y gratuito para el ahorrador; hasta $50.000.000 por persona y por entidad inscrita
#     (fogafin.gov.co; El Tiempo/Enter.co consultó Fogafín el 14 nov 2026; La República: subió de $20 M a $50 M).
#   Cubre: cuentas corrientes, de ahorro (incluida nómina), CDT, depósitos de bajo monto/ordinarios (billeteras digitales) de entidades inscritas.
#   Varios productos en la misma entidad se suman; el excedente sobre el tope se reclama al liquidador (ABC Fogafín, ejemplo de $97 M pagados hasta $50 M).
#   Cooperativas: seguro de Fogacoop (otro fondo). Ejemplo de $80 M: hipotético.
TK = [
 ("gancho", "Si tu banco quiebra mañana, ¿cuánto de tu plata te devuelven? Hay un seguro que casi nadie conoce."),
 ("dato", "Se llama seguro de depósitos de Fogafín. Es automático, no te cuesta nada y cubre hasta cincuenta millones de pesos por persona, en cada entidad."),
 ("cubre", "Cubre cuentas de ahorro, la cuenta de nómina, cuentas corrientes, CDT y hasta billeteras digitales de entidades inscritas. Si ahorras en una cooperativa, el seguro es otro: Fogacoop."),
 ("suma", "Ojo: si en un mismo banco tienes varios productos, se suman. Si allí tienes ochenta millones, el seguro te paga cincuenta. El resto lo reclamas en la liquidación, y puede tardar o no recuperarse completo."),
 ("leccion", "No es para asustarse, es para saber. Y es otra razón para no tener toda tu plata en un solo lugar: repartir entre entidades, y entre ahorro e inversión, también es diversificar."),
 ("cierre", "¿Sabías que tu plata tenía seguro? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("cincuenta millones de pesos", "$50 millones"), ("ochenta millones", "$80 millones"), ("cincuenta.", "$50 millones.")]
PAUSAS = {"tk": []}
