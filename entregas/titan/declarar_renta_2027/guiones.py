# TITÁN · «Te tocaría declarar renta» (lunes 28 dic 2026) · video único TikTok + Shorts
# Texto de la Ley 2646 de 2026 (PDF firmado, estatuto.co/descargas/ley-2646-de-2026.pdf):
#   art. 54 (num. 1 del art. 592 ET): no declara quien, sin ser responsable de IVA, tenga ingresos brutos < 1.040 UVT, renta líquida gravable ≤ 720 UVT y patrimonio ≤ 4.500 UVT.
#   art. 48 (art. 241 ET): 0 % hasta 720 UVT; 9 % entre 720 y 1.090 UVT. art. 47: exención laboral del 25 % con tope de 630 UVT.
# UVT 2027 = $55.673 es PROYECTO de la DIAN (25 nov 2026) → 1.040 UVT = $57.899.920 al año = $4.824.993 al mes (total anual / 12); 720 UVT = $40.084.560.
# Aplica al año gravable 2027 (se declara en 2028); lo de 2026 se declara en 2027 con 1.400 UVT de $52.374 = $73.323.600 (Infobae, Siempre al Día).
# La ley no menciona los topes de tarjetas, compras y consignaciones (art. 594-3 ET): no se afirma nada sobre ellos en el video.
TK = [
 ("gancho", "Si ganas unos cuatro millones ochocientos mil pesos al mes, te tocaría declarar renta. Aunque nunca lo hayas hecho."),
 ("ley", "La nueva ley bajó el tope: de mil cuatrocientas a mil cuarenta UVT. Son unos cincuenta y ocho millones al año, sumando todo: sueldo, primas, arriendos y hasta lo que ganas invirtiendo."),
 ("cuando", "Pero no es para ya. Cuenta lo que ganes en dos mil veintisiete, y se declara en dos mil veintiocho."),
 ("pagar", "Y ojo: declarar no es lo mismo que pagar. Pagarías si, después de restar salud, pensión y lo que está exento, te quedan más de cuarenta millones en el año, más o menos."),
 ("lista", "Desde enero, guarda tres cosas: tu certificado de ingresos, los extractos del banco y los soportes de tus inversiones."),
 ("invertir", "Y aprovecha la cuenta: cuánto entra, cuánto sale y cuánto te queda. Eso que te queda cada mes es lo que puedes poner a trabajar en una inversión."),
 ("cierre", "¿Tú ya declaras, o sería tu primera vez? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("cuatro millones ochocientos mil pesos", "$4.800.000"), ("mil cuatrocientas", "1.400"), ("mil cuarenta", "1.040"), ("cincuenta y ocho millones", "$58 millones"), ("dos mil veintisiete", "2027"), ("dos mil veintiocho", "2028"),
       ("cuarenta millones", "$40 millones"), ("tres cosas", "3 cosas")]
PAUSAS = {"tk": []}
