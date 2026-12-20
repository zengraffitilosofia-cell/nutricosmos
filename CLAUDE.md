# Web de nutricosmética de la piel

Web estática que estima el tipo de piel (elección directa o autotest), evalúa hábitos con un test y muestra un nivel orientativo de cuidado de la piel, su riesgo de envejecimiento por hábitos y una dieta con consejos. Solo piel, solo alimentos y hábitos. No es asesoramiento médico.

## Fuente de verdad

1. `datos.json`: todos los textos, preguntas, puntos, reglas, avisos, consejos y fuentes. **Ningún texto visible se escribe en el HTML ni en el JS**: sale de aquí. Los únicos textos que pueden ir en el HTML son los que no dependen del contenido (por ejemplo, el mensaje para navegadores sin JavaScript).
2. `docs/`: documentos 00 a 05 del proyecto. 01 = flujo y pantallas, 02 = tipos y autotest, 03 = test de hábitos y nivel, 04 = resultado, 05 = arquitectura técnica.
3. Si `datos.json` y un documento no coinciden, **para y avísame**. No elijas tú.

No inventes textos, datos, cifras, fuentes ni funciones. Si falta algo, dilo.

## Tecnología (no negociable)

- HTML, CSS y JavaScript del navegador. Sin frameworks, sin build, sin npm, sin dependencias externas.
- Sin servidor. Sin cookies, sin analítica, sin `localStorage` ni `sessionStorage`. Ninguna petición a otros dominios (ni fuentes, ni iconos, ni scripts).
- Cualquier librería necesita mi aprobación antes de añadirla.
- Las respuestas viven en un único objeto en memoria. Recargar o cerrar la pestaña lo borra todo. Nunca van en la URL.
- Los textos se insertan con `textContent` o en `<template>`, **nunca con `innerHTML`**.
- Móvil primero, tipografía del sistema. Accesibilidad WCAG 2.2 AA: etiquetas en los formularios, uso completo con teclado, contraste suficiente, avisos con icono y texto (no solo color).
- `datos.json` se carga con `fetch`, así que en local hace falta un servidor sencillo: `python3 -m http.server`. Con `file://` no funciona.

## Ficheros

| Fichero | Contenido |
| --- | --- |
| `index.html` | Una sola página. Cada pantalla es una sección que se muestra u oculta |
| `estilos.css` | Estilos |
| `app.js` | Navegación, autotest, test de hábitos, cálculo y pintado del resultado |
| `foto.js` | Fase F3. **No crear todavía** |
| `datos.json` | Contenido |
| `logo.svg` | Logo provisional sencillo (el definitivo está pendiente, decisión D6) |

Objetivo: menos de 100 KB en total sin el logo.

## Pantallas (documento 01)

| Paso | Pantalla | Qué hace |
| --- | --- | --- |
| P0 | Carga | Logo y aviso `AV-INICIO`. Botón «Empezar» |
| P1 | Tu tipo de piel | Botones seca, grasa y mixta. Casilla «Además es sensible». Botón «No lo sé» → autotest (en F2 la foto no se ofrece) |
| P1a | Autotest | Preguntas `Q-AT1` a `Q-AT6` |
| P2 | Tu piel | Descripción del tipo y, si se marca, de «sensible». Siempre `aviso_tras_descripcion`. Si viene del autotest: «Es una estimación. ¿Es tu piel?» con opción de cambiarlo |
| P3 | Antes de empezar | Preguntas `Q-S1` a `Q-S7`. Si `Q-S3` = Sí, se salta a PX |
| P4 | Tus hábitos | Preguntas `Q-H1` a `Q-H9` |
| P5 | Tu resultado | Ver «Resultado» |
| PX | Bloqueo | Solo `AV-TCA` y «Empezar de nuevo» |

En todas: botón «Atrás» sin perder respuestas y un enlace fijo «Aviso legal y fuentes».

## Reglas de cálculo (están en `datos.json`)

**Autotest** (`autotest.calculo`):
- Suman `Q-AT1` a `Q-AT4`. Gana el tipo con más puntos.
- Empate entre seca y grasa → mixta. Otro empate → la persona elige entre los empatados.
- Menos de 2 puntos en total → la persona elige entre los tres (decisión D9).
- Empate a tres → la persona elige entre los tres.
- `Q-AT5`: «A menudo» marca sensible. «A veces» muestra la descripción de sensible como «Puede interesarte», sin marcarla.
- `Q-AT6` = Sí marca «granos». Si la persona eligió el tipo directamente, no hay granos.

**Nivel** (`nivel`):
- Total = suma de `Q-H1` a `Q-H9`, y se aplica la tabla `cortes`.
- `N-R1`: con `Q-H1` = 3 o `Q-H2` = 3, el nivel no puede ser N-1 y pasa a N-2.
- Riesgo de envejecimiento = suma del área E, con sus cortes.
- Una barra por área con sus puntos sobre el máximo.
- Prioridades: las 3 preguntas con más puntos. En empate, primero E, luego A, luego V. Las preguntas con 0 puntos nunca son prioridad. Empate dentro de la misma área: por orden de ID.

El cálculo es una **función pura**: recibe las respuestas y `datos.json` y devuelve el resultado completo. Mismas respuestas, mismo resultado.

## Resultado (documento 04)

Orden de los bloques según `resultado.orden_bloques`, con los cambios de `resultado.por_nivel`:
1. **Avisos** activados por `Q-S*`, destacados y sin plegar.
2. **Nivel**, con su texto de entrada, el riesgo de envejecimiento, las barras por área y `AV-NIVEL` junto al nivel.
3. **Tus prioridades**: el consejo `C-*` de cada pregunta prioritaria.
4. **Otros cambios**: el consejo `C-*` del resto de preguntas con puntos.
5. **Dieta base**: patrón y tabla de nutrientes. En N-3 va resumida (solo el patrón y la lista de nutrientes con sus ejemplos).
6. **Tu tipo de piel**: el bloque `B-*` del tipo, más `B-SENSIBLE` si está marcada. En grasa y mixta, el texto de granos solo aparece si hay «granos».
7. **Qué limitar** y la nota de suplementos.
8. **Fuentes** usadas en el resultado y «Empezar de nuevo».

Cada recomendación muestra su **nivel de evidencia** visible (A, B, C o S, con su nombre de `niveles_evidencia`). Las declaraciones de nivel A se muestran **literales**, sin cambiar ni una coma. Si una fuente tiene `"europea": false`, se indica «(fuente no europea)».

## Lo que nunca se muestra

- Los campos `pendiente` de `datos.json` ni ningún `[PENDIENTE]`.
- Las palabras «cura», «elimina», «trata», «garantiza», «hidrata» o «repara» como promesa. Hay tres usos que son correctos y se quedan: «no cura» en `Q-S6` y «tratamiento» en `AV-DIAG` y `B-GRASA`.
- Nada que parezca diagnóstico ni «edad de tu piel».

## Pruebas

- Los `casos_prueba` de `datos.json` (T1 a T4) deben dar exactamente su total, su nivel, su riesgo de envejecimiento y sus prioridades.
- Autotest: un caso por tipo y uno por cada regla de empate.
- Con `Q-S3` = Sí solo aparece `AV-TCA`.
- En las herramientas del navegador no aparece ninguna petición a otros dominios, y tras recargar no queda nada guardado.
- Navegación completa solo con teclado.

## Cómo trabajar conmigo

- En español, conciso y directo. Sé crítico: si algo del diseño falla, dilo.
- No cambies `datos.json` ni `docs/` sin preguntarme. Propón: «Sugerencia: ¿cambiar X por Y?».
- Ante la duda, pregunta antes de programar.
- Commits pequeños, con mensajes claros en español.
- No publiques en GitHub Pages hasta que yo lo diga.
- Trabaja por fases (documento 05). Al acabar una fase, para, dime qué has hecho y cómo probarlo, y espera.
