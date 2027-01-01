# TITÁN · «La gasolina subió $1.770. ¿Cuánto te cuesta al año?» (viernes 1 ene 2027) · video único TikTok + Shorts
# Bogotá, corriente: $16.331 (dic 2026) → $18.101 (1 ene 2027) = +$1.770 (10,8 %); $1.639 son mayores impuestos. Medellín $18.019, Cúcuta $14.570.
#   Circular 393 de 2026 de la CREG, leída en El Colombiano (31 dic 2026) y Semana (1 ene 2027); no se leyó la circular.
# Cuentas (hipotéticas): 6 galones × 1.770 = $10.620 al mes; 20 × 1.770 = $35.400 al mes; × 12 = $424.800 al año.
TK = [
 ("gancho", "Desde hoy, la gasolina cuesta mil setecientos setenta pesos más por galón en Bogotá. ¿Sabes cuánta plata es eso al año?"),
 ("precio", "El galón pasó de dieciséis mil trescientos treinta y uno, a dieciocho mil ciento uno. Y de esa subida, mil seiscientos treinta y nueve pesos son impuestos."),
 ("moto", "Hagamos la cuenta. Si tu moto gasta seis galones al mes, son diez mil seiscientos veinte pesos más."),
 ("carro", "Y si tu carro gasta veinte, son treinta y cinco mil cuatrocientos más al mes. En un año, casi cuatrocientos veinticinco mil pesos."),
 ("ciudad", "No cuesta igual en todo el país: en Medellín quedó en dieciocho mil diecinueve, y en Cúcuta, en catorce mil quinientos setenta."),
 ("comida", "Y aunque no tengas carro ni moto, te puede tocar, si sube lo que cuesta transportar la comida."),
 ("decide", "El error es sacar esa plata de lo que ya apartabas. Hazlo al revés: el día que te pagan, separa primero tu ahorro o tu inversión. Y después ajusta la gasolina: junta vueltas, comparte el viaje y compara estaciones."),
 ("cierre", "¿Tienes moto o carro, y cuánto tanqueas al mes? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("mil setecientos setenta pesos", "$1.770"), ("dieciséis mil trescientos treinta y uno", "$16.331"), ("dieciocho mil ciento uno", "$18.101"), ("mil seiscientos treinta y nueve pesos", "$1.639"), ("seis galones", "6 galones"),
       ("diez mil seiscientos veinte pesos", "$10.620"), ("gasta veinte", "gasta 20"), ("treinta y cinco mil cuatrocientos", "$35.400"), ("cuatrocientos veinticinco mil pesos", "$425.000"), ("dieciocho mil diecinueve", "$18.019"), ("catorce mil quinientos setenta", "$14.570")]
PAUSAS = {"tk": [("veinte pesos más.", 0.5), ("veinticinco mil pesos.", 0.4)]}
