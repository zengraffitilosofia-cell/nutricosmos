# 05 Arquitectura técnica

Versión 0.5 · 2026-12-24 · @PANDAHUANO · Depende de: 00 v0.5, 01 v0.3, 02 v0.4, 03 v0.4, 04 v0.6

Cómo se construye la web con lo mínimo que funcione. No contiene código ni define contenidos.

## 1. Principios

1. **Lo más ligero posible:** HTML, CSS y JavaScript del navegador. Sin frameworks, sin paso de build, sin npm, sin dependencias externas.
2. **Sin servidor:** web estática. Todo se calcula en el navegador.
3. **Nada del test sale del navegador:** ni las respuestas ni la foto. **Excepción autorizada:** Google Tag Manager y Analytics 4 se cargan tras aceptar cookies. Solo se envían eventos de navegación (`test_empezado`, `resultado_visto`, etc.), nunca respuestas, tipo de piel, nivel ni datos de salud. Se permite un enlace a Google Forms para opinión, sin pasar datos del test.
4. **Las reglas en datos, no en código:** preguntas, puntos, avisos y consejos viven en un JSON. Cambiar un texto o un peso no exige tocar el código.
5. **Cualquier librería** necesita justificación y aprobación.

## 2. Ficheros

| Fichero | Contenido | Peso orientativo [CRITERIO PROPIO] |
| --- | --- | --- |
| `index.html` | Una sola página. Cada pantalla del documento 01 es una sección que se muestra u oculta | < 15 KB |
| `estilos.css` | Estilos, móvil primero. Tipografía del sistema (sin fuentes descargadas) | < 10 KB |
| `app.js` | Navegación entre pantallas, autotest, test de hábitos, cálculo y pintado del resultado | < 20 KB |
| `foto.js` | Cámara, captura y análisis de la foto. Se carga solo si la persona elige la foto | < 8 KB |
| `datos.json` | Tipos, preguntas, puntos, reglas de nivel, avisos, consejos, bloques y fuentes de los documentos 02, 03 y 04 | < 30 KB |
| `logo.svg` | Logo (decisión D6) | < 10 KB |
| `img/portada.webp` | Foto de portada (720 y 1440 px de ancho con `srcset`) | < 150 KB (el grande) |
| `img/piel_seca.webp`, `piel_grasa.webp`, `piel_mixta.webp` | Fotos de los tipos de piel para P1, P2 y portada del resultado | < 50 KB cada una |
| `img/platos/PL-XX.webp` | Fotos de los 55 platos del menú semanal. `loading="lazy"` | < 40 KB cada una |
| `medicion.js` | Consent Mode v2, aviso de cookies, carga de Tag Manager y eventos al `dataLayer` | < 5 KB |
| `tipos-de-piel/index.html` | Página de contenido con texto en HTML | — |
| `piel-seca/index.html` | Página de contenido con texto en HTML | — |
| `piel-grasa/index.html` | Página de contenido con texto en HTML | — |
| `piel-mixta/index.html` | Página de contenido con texto en HTML | — |
| `habitos-y-piel/index.html` | Página de contenido con texto en HTML | — |
| `como-funciona/index.html` | Página de contenido con texto en HTML | — |
| `privacidad/index.html` | Privacidad, cookies y aviso legal | — |
| `sitemap.xml` | Mapa del sitio para buscadores | — |
| `404.html` | Página de error | — |

Objetivo total: menos de 150 KB sin `img/`; `img/` sin platos con menos de 300 KB; cada foto de plato con menos de 40 KB [CRITERIO PROPIO]. Los platos no visibles no se descargan gracias a `loading="lazy"`.

En el repositorio, además: `CLAUDE.md` (pautas para Claude Code) y `docs/` (copia de los documentos 00 a 05). Se excluyen de la web publicada con `_config.yml`.

## 3. Funcionamiento

- **Estado del test:** un único objeto en memoria con las respuestas. No se usa `localStorage` ni `sessionStorage` para el test: recargar o cerrar la pestaña lo borra todo. «Empezar de nuevo» vacía el objeto.
- **Cookies (excepción autorizada):** `localStorage` se usa únicamente para guardar la elección de cookies y su fecha, con un máximo de 24 meses.
- **Cálculo:** una función pura recibe las respuestas y `datos.json` y devuelve el resultado: tipo, avisos, bloqueo, nivel, riesgo de envejecimiento, áreas, prioridades y bloques a mostrar. Con las mismas respuestas, siempre el mismo resultado.
- **Pintado:** el resultado se pinta con plantillas `<template>` del HTML. Los textos se insertan como texto, nunca como HTML.
- **URL:** las respuestas nunca van en la URL.
- **Sin JavaScript:** un mensaje que diga que la web lo necesita [PENDIENTE: texto].

## 4. Foto

| Tema | Cómo |
| --- | --- |
| Cámara | API de cámara del navegador (`getUserMedia`) con la cámara frontal. Exige HTTPS |
| Alternativa | Campo de subida de imagen que en el móvil abre la cámara. Funciona aunque se deniegue el permiso |
| Análisis | La imagen se reduce a unos 320 píxeles de ancho en un `<canvas>` y se leen los píxeles de las zonas del documento 02. Sin librerías |
| Después | Se apaga la cámara, se vacía el canvas y se descarta la imagen al salir de la pantalla. Nunca se envía ni se guarda |
| Calibración | Un modo solo en local que muestra los valores medidos, para fijar los umbrales [PENDIENTE] |

## 5. Alojamiento (decisión D7)

GitHub Pages, con HTTPS. HTTPS es obligatorio para la cámara.

El alojamiento ve la visita (dirección IP y páginas pedidas), aunque no las respuestas ni la foto. Hay que decirlo en el aviso legal [PENDIENTE: revisión RGPD].

## 6. Accesibilidad y navegadores

- Formularios con etiquetas asociadas, uso completo con teclado y contraste suficiente. Objetivo WCAG 2.2 AA [CRITERIO PROPIO].
- Los avisos tienen icono y texto, no solo color.
- Navegadores actuales de móvil y escritorio. Si no hay cámara, solo se ofrece subir la foto.

## 7. Pruebas

- **Cálculo:** los casos T1 a T4 del documento 03 dan su nivel, su riesgo de envejecimiento y sus prioridades.
- **Autotest:** un caso por tipo y uno por cada regla de empate del documento 02.
- **Bloqueo:** con Q-S3 = Sí solo aparece AV-TCA.
- **Textos:** ninguna de las palabras prohibidas (cura, elimina, trata, garantiza, hidrata, repara) usada como promesa en lo que se pinta. Se admiten «no cura» (Q-S6) y «tratamiento» (AV-DIAG y B-GRASA). Ningún `[PENDIENTE]` ni campo `pendiente` en la versión publicada.
- **Privacidad:** sin aceptar cookies o tras rechazarlas, no aparece ninguna petición a otros sitios. Tras aceptar, solo Tag Manager y Analytics 4. Lo único que puede quedar en `localStorage` es la elección de cookies. Nunca se envían respuestas del test, tipo de piel, nivel ni datos de salud.
- **Foto:** fotos con poca luz, con flash, borrosas y de distintos tonos de piel. Las malas se rechazan.

## 8. Fases

| Fase | Qué | Depende de |
| --- | --- | --- |
| F0 | Decisiones abiertas del documento 00 | — |
| F1 | `datos.json` a partir de los documentos 02, 03 y 04 | F0 |
| F2 | Página, autotest, test de hábitos y resultado, sin foto: en P1 no se ofrece la foto hasta F3 | F1 |
| F3 | Foto con modo de calibración | F2 |
| F4 | Pruebas, accesibilidad y textos finales | F3 |
| F5 | Revisión legal antes de publicar | Pendientes del documento 00 |

## Registro de cambios

- 0.1 · 2026-12-18 · Primera versión.
- 0.2 · 2026-12-18 · Alojamiento en GitHub Pages (decisión D7).
- 0.3 · 2026-12-20 · Prueba de palabras prohibidas solo como promesa. En F2 no se ofrece la foto. Ficheros del repositorio que no se publican.
- 0.4 · 2026-12-23 · Pesos de las fotos: portada, tipos de piel y platos del menú (D10).
- 0.5 · 2026-12-24 · Excepciones autorizadas: cookies (GTM/GA4 con consentimiento), localStorage para cookies, enlace a Google Forms, páginas de contenido con texto en HTML. Ficheros nuevos: medicion.js, páginas de contenido, sitemap.xml, 404.html. Platos actualizados a 55.
