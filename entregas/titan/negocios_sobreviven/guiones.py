# TITÁN · Línea A/B · «¿Cuántos negocios sobreviven en Colombia?» (13 dic 2026, tendencia «Negocios» en TikTok) · VIDEO ÚNICO. Voz Juan.
# Fuente única: Confecámaras, «Profundizando en la Movilidad Empresarial» (publicado 3 oct 2025; PDF en fuentes/):
#   306.607 empresas creadas en 2019 → 98.383 activas en 2024 = 32 % (pág. 6 y 20). 100 − 32 = 68 de cada 100 ya no estaban.
#   Sociedades sobreviven 47 % a 5 años; personas naturales 27 % (pág. 20).
#   Regiones: Caribe 25 %, Eje Cafetero 36 % (pág. 21). Unión Europea ≈ 45 % (Eurostat/OECD, citado pág. 20).
#   64.017 renovaron registro los 5 años; de 58.764 microempresas, 3.576 crecieron y solo 15 llegaron a grandes (pág. 21).
#   Factores (pág. 7): capital inicial +13 a +16 pp; socios ≈ +4 pp; experiencia +3 pp; estrategia documentada +5 pp; dificultad de crédito −9 pp.
# Sin recomendar ni desanimar: «haz la cuenta». Cierra con pregunta. Sin palabras de azar/apuestas (regla TikTok).
TK = [
 ("gancho", "De cada cien negocios que se abrieron en Colombia en dos mil diecinueve, sesenta y ocho ya no existían cinco años después."),
 ("dato", "Lo dice Confecámaras: de trescientas seis mil empresas creadas ese año, solo noventa y ocho mil seguían activas en dos mil veinticuatro. El treinta y dos por ciento."),
 ("tipo", "Y depende de cómo arrancas. Las sociedades, con socios, sobreviven el cuarenta y siete por ciento. Los negocios a nombre de una sola persona, apenas el veintisiete."),
 ("region", "En el Caribe sobrevive uno de cada cuatro. En el Eje Cafetero, treinta y seis de cada cien."),
 ("crecer", "Y crecer es aún más difícil: de casi cincuenta y nueve mil microempresas que siguieron, solo quince llegaron a ser grandes."),
 ("ayuda", "¿Qué ayuda, según el estudio? Arrancar con más capital, tener socios, experiencia y una estrategia escrita. Lo que más frena: no conseguir crédito."),
 ("canasta", "Montar un negocio es poner muchos huevos en una sola canasta. No está mal, pero haz la cuenta antes."),
 ("cierre", "¿Tú tienes negocio o lo estás pensando? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("cien negocios", "100 negocios"), ("dos mil diecinueve", "2019"), ("sesenta y ocho", "68"), ("trescientas seis mil", "306.000"),
       ("noventa y ocho mil", "98.000"), ("dos mil veinticuatro", "2024"), ("treinta y dos por ciento", "32 %"), ("cuarenta y siete por ciento", "47 %"),
       ("veintisiete", "27 %"), ("treinta y seis de cada cien", "36 de cada 100"), ("cincuenta y nueve mil", "59.000"), ("quince", "15")]
PAUSAS = {"tk": []}
