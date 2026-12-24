# Web de nutricosmética de la piel

Web estática que estima el tipo de piel (elección directa o autotest), evalúa hábitos con un test y muestra un nivel orientativo de cuidado de la piel, su riesgo de envejecimiento por hábitos y una dieta con consejos. Solo piel, solo alimentos y hábitos. No es asesoramiento médico.

## Fuente de verdad

1. `datos.json`: todos los textos, preguntas, puntos, reglas, avisos, consejos y fuentes. **En la aplicación del test**, ningún texto visible se escribe en el HTML ni en el JS: sale de aquí. **Excepción:** las páginas de contenido (`tipos-de-piel/`, `piel-seca/`, etc.) y la portada llevan su texto en el HTML para que se lean sin JavaScript. Los textos que ya existen en `datos.json` se copian literales.
2. `docs/`: documentos 00 a 05 del proyecto. 01 = flujo y pantallas, 02 = tipos y autotest, 03 = test de hábitos y nivel, 04 = resultado, 05 = arquitectura técnica.
3. Si `datos.json` y un documento no coinciden, **para y avísame**. No elijas tú.

No inventes textos, datos, cifras, fuentes ni funciones. Si falta algo, dilo.

## Tecnología (no negociable)

- HTML, CSS y JavaScript del navegador. Sin frameworks, sin build, sin npm, sin dependencias externas.
- Sin servidor.
- **Cookies y medición (excepción autorizada):** se permiten Google Tag Manager y Google Analytics 4, que se cargan **solo después de que la persona acepte** en el aviso de cookies. Sin aceptar, cero peticiones a otros dominios.
- **Formulario de opinión (excepción autorizada):** se permite un enlace a un formulario externo de Google Forms. No se incrusta ni se le pasan datos del test.
- **Almacenamiento (excepción autorizada):** se permite `localStorage` **únicamente** para recordar la elección de cookies y su fecha (máximo 24 meses). Sin `sessionStorage`.
- Cualquier librería necesita mi aprobación antes de añadirla.
- Las respuestas del test viven en un único objeto en memoria. Recargar o cerrar la pestaña lo borra todo. Nunca van en la URL. Nunca se envían a Analytics ni a ningún servicio externo.
- Los textos se insertan con `textContent` o en `<template>`, **nunca con `innerHTML`**.
- Móvil primero, tipografía del sistema. Accesibilidad WCAG 2.2 AA: etiquetas en los formularios, uso completo con teclado, contraste suficiente, avisos con icono y texto (no solo color).
- `datos.json` se carga con `fetch`, así que en local hace falta un servidor sencillo: `python3 -m http.server`. Con `file://` no funciona.

## Ficheros

| Fichero | Contenido |
| --- | --- |
| `index.html` | Una sola página. Cada pantalla es una sección que se muestra u oculta |
| `estilos.css` | Estilos |
| `app.js` | Navegación, autotest, test de hábitos, cálculo y pintado del resultado |
| `medicion.js` | Consent Mode v2, aviso de cookies, carga de Tag Manager y eventos al `dataLayer` |
| `foto.js` | Fase F3. **No crear todavía** |
| `datos.json` | Contenido |
| `logo.svg` | Logo provisional sencillo (el definitivo está pendiente, decisión D6) |
| `tipos-de-piel/index.html` | Página de contenido: tipos de piel |
| `piel-seca/index.html` | Página de contenido: piel seca |
| `piel-grasa/index.html` | Página de contenido: piel grasa |
| `piel-mixta/index.html` | Página de contenido: piel mixta |
| `habitos-y-piel/index.html` | Página de contenido: hábitos y piel |
| `como-funciona/index.html` | Página de contenido: cómo funciona el test |
| `privacidad/index.html` | Privacidad, cookies y aviso legal |
| `sitemap.xml` | Mapa del sitio para buscadores |
| `404.html` | Página de error |

Objetivo: menos de 100 KB en total sin el logo ni las páginas de contenido.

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
- Sin aceptar cookies o tras rechazarlas, no aparece ninguna petición a otros dominios. Tras aceptar, solo Tag Manager y Analytics.
- Tras recargar, lo único que puede quedar en `localStorage` es la elección de cookies.
- Navegación completa solo con teclado.

## Cómo trabajar conmigo

- En español, conciso y directo. Sé crítico: si algo del diseño falla, dilo.
- No cambies `datos.json` ni `docs/` sin preguntarme. Propón: «Sugerencia: ¿cambiar X por Y?».
- Ante la duda, pregunta antes de programar.
- Commits pequeños, con mensajes claros en español.
- No publiques en GitHub Pages hasta que yo diga «publica».
- Trabaja por fases (documento 05). Al acabar una fase, para, dime qué has hecho y cómo probarlo, y espera.
