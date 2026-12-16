# TITÁN · Reflexión con varios personajes · «El que se queda» (tema de la referencia de Lady, 10 dic 2026: el que llega intentó y cayó más veces) · para el 11 dic 2026. Voz Juan.
# SITUACIÓN HIPOTÉTICA (cinco amigos), marcada en pantalla. Sin cifras inventadas: no se dan rentabilidades ni montos. Sin frases de la referencia.
# Cuidados: no promete que la bolsa siempre se recupera; aclara plata que no necesitas pronto y no todo en una sola cosa. Cierra con pregunta.
SH = [
 ("gancho", "Cinco amigos empezaron a invertir el mismo año. Hoy solo uno sigue. Y no es el más inteligente."),
 ("caidas", "En la primera caída, dos vendieron. En la segunda, se salieron otros dos."),
 ("queda", "El que quedó no adivinó nada. Solo invirtió plata que no iba a necesitar pronto, no la puso toda en una sola cosa, y su plan ya contaba con caídas."),
 ("ves", "Años después, todos ven su resultado. Nadie vio las noches mirando la cuenta en rojo."),
 ("cierre", "¿Tú serías de los que se salen, o de los que se quedan? Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", "Cinco amigos empezaron a invertir el mismo año. Hoy solo uno sigue. Y no es el más inteligente."),
 ("caida1", "Primera caída: la cuenta en rojo. Dos venden, y dicen que la bolsa es un casino."),
 ("caida2", "Segunda caída: se salen dos más. Uno porque necesitaba esa plata; el otro porque no aguantó ver los números."),
 ("queda", "Queda uno. No sabía más que los demás, y tampoco adivinó cuándo iba a subir. Solo invirtió plata que no iba a necesitar pronto, y su plan ya contaba con caídas."),
 ("ves", "Años después, todos ven su resultado. Nadie vio las noches mirando la cuenta en rojo."),
 ("leccion", "En la bolsa no gana el que nunca pierde. Muchas veces, el que llega es el que se queda. Pero ojo: quedarse solo tiene sentido con plata que no vas a necesitar, y sin ponerla toda en una sola cosa."),
 ("cierre", "¿Tú serías de los que se salen, o de los que se quedan? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = []
PAUSAS = {"sh": [], "tk": []}
