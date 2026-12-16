# TITÁN · Línea A/B · «2026: ¿dónde rindió tu plata?» (para el 13 dic 2026) · VIDEO ÚNICO TikTok + Shorts. Voz Juan.
# Datos: Yahoo Finance, cierre 31 dic 2025 → 11 dic 2026 (bitcoin 12 dic):
#   Bitcoin 87.508,83 → 47.705,63 (−45,48 %); oro (futuros GC=F) 4.341,1 → 3.743,7 (−13,76 %); dólar/peso (COP=X) 3.740,46 → 3.538,68 (−5,39 %);
#   S&P 500 6.845,50 → 7.066,17 (+3,22 %) → en pesos: 1,0322 × 0,9461 − 1 = −2,35 % (cálculo propio).
#   Bolsa colombiana: ETF iColcap (Yahoo, cierres semanales) 20.480,5 (29 dic 2025) → 23.261,5 (10 dic 2026) = +13,6 %; MSCI Colcap 2.343,94 al 4 dic 2026 (Valora Analitik)
#   frente a ≈ 2.068 al cierre de 2025 (deducido de enero +19,67 % a 2.474,76, Valora Analitik) ≈ +13 % → «cerca de 13 %».
#   Inflación Colombia a noviembre 2026: 6,62 % anual (DANE).
# No predice ni recomienda. Cierra con pregunta.
TK = [
 ("gancho", "Si en enero metiste plata en bitcoin, hoy perdiste casi la mitad. Y no fue lo único que cayó en dos mil veintiséis."),
 ("ranking", "En lo que va del año, hasta el once de diciembre: el bitcoin, menos cuarenta y cinco por ciento. El oro, menos catorce. El dólar frente al peso, menos cinco."),
 ("sp", "El es y pe quinientos subió tres por ciento. Pero ojo: si lo compraste con pesos, el dólar bajó, y tu cuenta queda en menos dos."),
 ("colcap", "¿Y el que más subió? La bolsa colombiana: el Colcap va cerca de trece por ciento arriba."),
 ("inflacion", "Y la inflación en Colombia va en seis coma seis dos. Lo que no le ganó a eso, en realidad perdió poder de compra."),
 ("leccion", "En enero nadie sabía cuál iba a ganar. Por eso no se trata de adivinar, sino de no tenerlo todo en un solo lugar."),
 ("cierre", "¿Tú dónde tenías la plata este año? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("dos mil veintiséis", "2026"), ("once de diciembre", "11 de diciembre"), ("menos cuarenta y cinco por ciento", "−45 %"), ("menos catorce", "−14 %"), ("menos cinco", "−5 %"),
       ("tres por ciento", "3 %"), ("menos dos", "−2 %"), ("trece por ciento", "13 %"), ("seis coma seis dos", "6,62 %")]
PAUSAS = {"tk": [("casi la mitad.", 0.6), ("menos cuarenta y cinco por ciento.", 0.6), ("menos cinco.", 0.6), ("menos dos.", 0.7), ("por ciento arriba.", 0.7), ("poder de compra.", 0.6), ("un solo lugar.", 0.6)]}
