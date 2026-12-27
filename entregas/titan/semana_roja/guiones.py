# TITÁN · Línea A · «La semana roja: no todas cayeron igual» (semana 7–11 dic 2026, para publicar el sáb 12 dic) · VIDEO ÚNICO TikTok + Shorts. Voz Juan.
# Datos (Yahoo Finance, cierres 4 dic → 11 dic 2026; conteo propio sobre los 503 integrantes de la lista de Wikipedia; ver datos/sp500_cierres_dic2026.json):
#   S&P 500 7.297,07 → 7.066,17 (−3,16 %); 425 de 503 integrantes cayeron en la semana.
#   Tesla 410,65 → 349,17 (−14,97 %); motivo: Tesla y SpaceX terminaron las conversaciones de fusión (Yahoo Finance / CNBC, dic 2026).
#   Nvidia 138,81 → 127,53 (−8,13 %).
#   Broadcom 317,18 → 350,80 (+10,60 %); motivo: superó ventas y ganancias esperadas y subió su meta de chips de IA para 2027 (US$125.000 millones); +8,72 % el viernes.
#   Meta 625,70 → 687,34 (+9,85 %).
#   Cuenta hipotética con US$1.000: Tesla ≈ 850; Broadcom ≈ 1.106; S&P 500 ≈ 968.
# No predice el mercado ni dice qué comprar.
TK = [
 ("gancho", "Esta semana, cuatrocientas veinticinco de las quinientas tres acciones del es y pe quinientos cayeron. El índice perdió tres por ciento. Pero no todas cayeron igual."),
 ("caen", "Tesla se desplomó casi quince por ciento, después de que se cayeron sus conversaciones para unirse con SpaceX. Envidia perdió ocho."),
 ("suben", "Y mientras casi todo caía, Broadcom subió más de diez por ciento: vendió más de lo esperado y subió su meta de chips de inteligencia artificial. Meta subió casi diez."),
 ("cuenta", "Haz la cuenta con mil dólares, como ejemplo. Solo en Tesla, te quedan unos ochocientos cincuenta. Solo en Broadcom, unos mil ciento seis. En el índice completo, unos novecientos sesenta y ocho."),
 ("leccion", "Una sola acción te puede salvar la semana o arruinarla. El índice reparte el golpe. Y el lunes, nadie sabía cuál iba a subir."),
 ("cierre", "¿Tú tienes una sola acción o el índice completo? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("cuatrocientas veinticinco", "425"), ("quinientas tres", "503"), ("tres por ciento", "3 %"), ("quince por ciento", "15 %"), ("Envidia", "Nvidia"),
       ("diez por ciento", "10 %"), ("mil dólares", "US$1.000"), ("ochocientos cincuenta", "US$850"), ("mil ciento seis", "US$1.106"), ("novecientos sesenta y ocho", "US$968")]
PAUSAS = {"tk": []}
