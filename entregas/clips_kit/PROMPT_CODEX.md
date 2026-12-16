# Prompts para pegar en Codex

## 1) La primera vez (instalar todo)
```
Lee AGENTS.md y sigue sus instrucciones. Primero instala todo lo necesario
(ffmpeg, Python, las librerías y el modelo de transcripción) corriendo instalar.sh.
Si estoy en Windows y no hay bash, hazlo con los pasos para Windows de AGENTS.md.
Copia también la carpeta skills/cortar-clips a mi carpeta de skills de Codex
(~/.codex/skills/cortar-clips) para tenerla disponible en otros proyectos.
Cuando termines, dime en palabras sencillas si quedó todo listo.
```

## 2) Cada campaña nueva
```
Lee AGENTS.md. Esta es la campaña de QuantyClips que voy a hacer:
[PEGA AQUÍ EL BRIEF COMPLETO O ADJUNTA LA CAPTURA]

1. Llena campana.json con esas especificaciones y muéstrame cómo quedó.
2. Los videos autorizados de la campaña ya están en la carpeta entrada/.
   Transcríbelos.
3. Proponme los mejores fragmentos en una tabla y espera a que te diga cuáles van.
```

## 3) Cuando apruebes los fragmentos
```
Aprobados: [ej. 1, 2, 4 y 5; el 3 no]. Córtalos, revísalos con revisar.py,
mira las hojas de cuadros y corrige lo que falle. Al final dime qué clips
quedaron en salida/ y muéstrame el resumen con títulos y descripciones.
```

## 4) Para corregir un clip
```
En el clip 2 [ej. la cara queda cortada / arranca muy tarde / hay una palabra mal escrita
en los subtítulos]. Corrígelo y vuelve a cortar solo ese.
```
