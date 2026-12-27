# TITÁN · Línea A · «Las 10 más grandes del mundo hace 20 años: solo una sigue arriba» · serie «La cuenta que nadie hace» (idea 6). Voz Juan. Cierra con pregunta.
# Fuente: Wikipedia, «List of public corporations by market capitalization» (texto crudo guardado en datos/, consultado 7 dic 2026):
#   4.º trimestre 2006 (lista del Financial Times, miles de millones US$): ExxonMobil 446,9 · General Electric 383,6 · Microsoft 293,5 · Citigroup 273,7 · Gazprom 271,5 ·
#   ICBC 254,6 · Toyota 241,2 · Bank of America 239,8 · Royal Dutch Shell 225,8 · BP 218,6.
#   3.er trimestre 2026 (al 1 oct 2026, CompaniesMarketCap): Nvidia 5.514 · Apple 4.860 · Alphabet 4.167 · Microsoft 3.808 · Amazon 2.687 · TSMC 2.366 · SpaceX 1.987 ·
#   Meta 1.847 · Broadcom 1.676 · Tesla 1.401.  → Solo Microsoft está en las dos listas. 5.514 / 446,9 = 12,3 veces.
# Citigroup: Tesoro de EE. UU. invirtió 45.000 millones de dólares (TARP, oct-nov 2008) y luego los recuperó con ganancia (Treasury, press release tg995 / SIGTARP).
SH = [
 ("gancho", "De las diez empresas más grandes del mundo en dos mil seis, hoy solo una sigue en el top diez. Una sola."),
 ("antes", "En dos mil seis mandaban el petróleo y los bancos: Exxon, General Electric, Citigroup, Gazprom."),
 ("hoy", "Hoy mandan Envidia, Apple, Alphabet, Amazon y Meta. Y solo Microsoft estuvo en las dos listas."),
 ("citi", "Citigroup, que era la cuarta más grande, necesitó en dos mil ocho que el gobierno de Estados Unidos le metiera cuarenta y cinco mil millones de dólares."),
 ("cierre", "Ni las gigantes son eternas. Por eso no le apuestes todo a una sola. ¿Cuál de las de hoy crees que ya no estará en veinte años? Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "De las diez empresas más grandes del mundo en dos mil seis, hoy solo una sigue en el top diez. Una sola."),
 ("antes", "En dos mil seis mandaban el petróleo, los bancos y las fábricas: Exxon, General Electric, Microsoft, Citigroup, Gazprom, bancos chinos, Toyota y petroleras europeas."),
 ("hoy", "Hoy la lista es otra: Envidia, Apple, Alphabet, Microsoft, Amazon, TSMC, SpaceX, Meta, Broadcom y Tesla. Casi todas de tecnología."),
 ("sola", "¿Cuál aguantó? Solo Microsoft."),
 ("tamano", "Y mira el tamaño: la más grande de dos mil seis valía cuatrocientos cuarenta y siete mil millones de dólares. La más grande de hoy vale cinco billones y medio. Doce veces más."),
 ("citi", "Y hay caídas que asustan: Citigroup, que era la cuarta más grande, necesitó en dos mil ocho que el gobierno de Estados Unidos le metiera cuarenta y cinco mil millones de dólares para no caerse."),
 ("leccion", "¿La lección? Ni las gigantes son eternas. Si le apuestas todo a una sola empresa, por grande que sea, dependes de adivinar cuál sobrevive. Diversificar es no tener que adivinar."),
 ("cierre", "¿Cuál de las diez de hoy crees que ya no estará en veinte años? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("las diez empresas", "las 10 empresas"), ("top diez", "top 10"), ("las diez de hoy", "las 10 de hoy"), ("dos mil seis", "2006"), ("dos mil ocho", "2008"),
       ("cuatrocientos cuarenta y siete mil millones de dólares", "447.000 millones de dólares"), ("cinco billones y medio", "5,5 billones"), ("Doce veces", "12 veces"),
       ("cuarenta y cinco mil millones de dólares", "45.000 millones de dólares"), ("veinte años", "20 años"), ("Envidia", "Nvidia")]
PAUSAS = {"sh": [("Una sola.", 0.4)], "tk": [("Una sola.", 0.4), ("Solo Microsoft.", 0.4)]}
