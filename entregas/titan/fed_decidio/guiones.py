# TITÁN · Noticia (seguimiento) · «La Fed ya decidió» · para publicar el 9 dic 2026 en la tarde. Voz Juan. Cierra con pregunta.
# BORRADOR con dos versiones. Antes de generar la voz: leer el comunicado oficial del 9 dic 2026 (federalreserve.gov), guardarlo en datos/,
# escoger DEC y completar VOTO y RAZON con el texto real. Nada de esto se publica sin el dato oficial.
# Próxima reunión: 26–27 ene 2027 (calendario FOMC, «tentative until confirmed at the meeting immediately preceding it»).
DEC = "sube"          # "sube" (+0,25 → 4 %–4,25 %) o "quieta" (3,75 %–4 %). Si pasa otra cosa, reescribir.
VOTO = "diez a dos"   # PENDIENTE: votación real del comunicado
RAZON = "porque la inflación sigue alta"   # PENDIENTE: parafrasear el comunicado real

V = {
 "sube": dict(dec="acaba de subir su tasa un cuarto de punto", rango="cuatro y cuatro coma veinticinco por ciento",
              plata="Guardar plata en dólares ahora paga un poco más, y eso puede pesar en las acciones y mover el dólar frente al peso."),
 "quieta": dict(dec="decidió dejar su tasa quieta", rango="tres coma setenta y cinco y cuatro por ciento",
              plata="Por ahora no cambia lo que paga guardar plata en dólares, pero el mercado esperaba una subida, y esa sorpresa puede mover el dólar y las acciones."),
}[DEC]

SH = [
 ("gancho", f"Ya está. La Reserva Federal {V['dec']}. Ahora queda entre {V['rango']}."),
 ("voto", f"La votación fue {VOTO}, {RAZON}."),
 ("plata", V["plata"]),
 ("cierre", "Nadie sabe cómo va a reaccionar la bolsa. Se invierte con un plan, no adivinando noticias. ¿Esta decisión te cambia algo? Contenido educativo. No es una recomendación de inversión."),
]
TK = [
 ("gancho", f"Ya está. La Reserva Federal {V['dec']}. Ahora queda entre {V['rango']}."),
 ("voto", f"La votación fue {VOTO}, {RAZON}."),
 ("plata", "¿Qué cambia para ti si inviertes desde Colombia? " + V["plata"]),
 ("proxima", "La próxima reunión es el veintiséis y veintisiete de enero. Hasta entonces, el mercado va a estar pendiente de cada dato de inflación."),
 ("leccion", "Ayer lo dijimos: nadie sabe cómo va a reaccionar la bolsa. Se invierte con un plan, no adivinando noticias."),
 ("cierre", "¿Esta decisión te cambia algo, o sigues con tu plan? Cuéntame en los comentarios. Contenido educativo. No es una recomendación de inversión."),
]
text = lambda L: " ".join(t for _, t in L)
MAP = [("cuatro y cuatro coma veinticinco por ciento", "4 % y 4,25 %"), ("tres coma setenta y cinco y cuatro por ciento", "3,75 % y 4 %"),
       ("un cuarto de punto", "un cuarto de punto (0,25)"), ("veintiséis y veintisiete de enero", "26 y 27 de enero")]
PAUSAS = {"sh": [], "tk": []}
