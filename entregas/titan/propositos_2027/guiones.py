# TITÁN · «¿Los propósitos no sirven? Un estudio dice otra cosa» (viernes 1 ene 2027) · video único TikTok + Shorts
# Norcross, Mrykalo y Blagys (2002), Journal of Clinical Psychology 58(4): 159 con propósito y 123 sin él (282); a los 6 meses 46 % vs. 4 % decía lograrlo (autorreporte; cada quien eligió, no prueba causa).
# Oscarsson y otros (2020), PLOS ONE, Suecia, N = 1.066: metas de hacer algo 58,9 % vs. metas de evitar 47,1 % (autorreporte, un año).
# Cuenta: $100.000 × 12 = $1.200.000 (sin rendimientos, ejemplo).
TK = [
 ("gancho", "Dicen que los propósitos de Año Nuevo no sirven para nada. Pero un estudio encontró otra cosa."),
 ("estudio", "Siguieron a doscientas ochenta y dos personas que querían cambiar algo en su vida. Unas hicieron un propósito, y las otras no."),
 ("seis", "Seis meses después, de cada cien que se lo propusieron, cuarenta y seis decían que lo estaban logrando. ¿Y de las otras? Solo cuatro."),
 ("ojo", "Ojo: es un estudio pequeño, de hace más de veinte años, y no prueba que el propósito haga la magia."),
 ("truco", "Pero hay otro, con más de mil personas en Suecia, que trae un truco. A quienes se propusieron hacer algo, les fue mejor que a quienes se propusieron dejar de hacer algo."),
 ("plata", "Llévalo a tu plata. No digas: voy a dejar de gastar. Di: voy a apartar cien mil pesos cada mes, el día que me pagan. En un año es un millón doscientos mil."),
 ("decide", "Primero arma tu colchón, y después empieza a invertir, poco a poco."),
 ("cierre", "¿Cuál es tu propósito de plata para dos mil veintisiete? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("doscientas ochenta y dos personas", "282 personas"), ("Seis meses", "6 meses"), ("cada cien que", "cada 100 que"), ("cuarenta y seis", "46"), ("Solo cuatro", "Solo 4"), ("más de veinte años", "más de 20 años"), ("más de mil personas", "más de 1.000 personas"),
       ("cien mil pesos", "$100.000"), ("un millón doscientos mil", "$1.200.000"), ("dos mil veintisiete", "2027")]
PAUSAS = {"tk": [("Solo cuatro.", 0.6), ("dejar de hacer algo.", 0.5), ("doscientos mil.", 0.4)]}
