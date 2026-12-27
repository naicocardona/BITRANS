# TITÁN · Línea B → inversión · «Tu tinto de cada día: ¿cuánto te cuesta en 10 años?» (domingo 20 dic 2026) · VIDEO ÚNICO TikTok + Shorts. Voz Juan.
# Precio del tinto: $1.500 (Lady, 20 dic 2026). Cuentas propias con meses de 30 días:
#   1.500 × 30 = 45.000/mes · 540.000/año · 10 años = 5.400.000 · 20 años = 10.800.000.
#   Ejemplo hipotético al 8 % efectivo anual (tasa mensual 1,08^(1/12) − 1), aporte al final de cada mes:
#   10 años ≈ 8.105.592 · 20 años ≈ 25.604.958. La rentabilidad no está garantizada; sin descontar inflación ni impuestos.
TK = [
 ("gancho", "Un tinto de mil quinientos pesos no es nada, ¿cierto? Pero hagamos la cuenta que casi nadie hace."),
 ("cuenta", "Mil quinientos pesos todos los días son cuarenta y cinco mil al mes. Quinientos cuarenta mil al año. Y en diez años, cinco millones cuatrocientos mil pesos, sin que te des cuenta."),
 ("rinde", "Ahora, un ejemplo hipotético: si esos cuarenta y cinco mil al mes los pones a rendir al ocho por ciento anual, que no está garantizado, en diez años tendrías unos ocho millones cien mil."),
 ("veinte", "Y en veinte años, más de veinticinco millones, cuando solo pusiste diez millones ochocientos mil. La diferencia la hizo el tiempo."),
 ("ojo", "Ojo: no se trata de dejar el tinto. Si lo disfrutas, tómatelo. Se trata de saber cuánto suman los gastos chiquitos, porque casi nunca es uno solo."),
 ("cierre", "La plata que se va de a poquitos también puede crecer de a poquitos. ¿Cuál es el gasto chiquito que más se te va al mes? Te leo en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("mil quinientos pesos", "$1.500"), ("Mil quinientos pesos", "$1.500"), ("cuarenta y cinco mil", "$45.000"), ("Quinientos cuarenta mil", "$540.000"),
       ("diez años", "10 años"), ("cinco millones cuatrocientos mil pesos", "$5.400.000"), ("ocho por ciento", "8 %"), ("ocho millones cien mil", "$8,1 millones"),
       ("veinte años", "20 años"), ("veinticinco millones", "$25 millones"), ("diez millones ochocientos mil", "$10,8 millones")]
PAUSAS = {"tk": []}
