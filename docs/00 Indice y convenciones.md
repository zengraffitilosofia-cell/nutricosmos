# 00 Índice y convenciones

Versión 0.5 · 2026-12-23 · @PANDAHUANO · Depende de: —

Reglas comunes a todos los documentos del proyecto. Las instrucciones del proyecto prevalecen sobre cualquier documento.

## Índice

| Código | Documento | Qué define |
| --- | --- | --- |
| D00 | 00 Índice y convenciones | Reglas comunes, decisiones abiertas y pendientes |
| D01 | 01 Concepto y flujo | Pantallas y orden de la web |
| D02 | 02 Tipos de piel, autotest y foto | Descripciones de cada tipo, preguntas del autotest (Q-AT) y análisis de la foto. Única fuente de los IDs Q-AT y F-* |
| D03 | 03 Test de hábitos y nivel | Preguntas de seguridad (Q-S) y de hábitos (Q-H), puntos y cálculo del nivel. Única fuente de los IDs Q-S, Q-H y N-* |
| D04 | 04 Dieta y consejos | Estructura del resultado, avisos (AV-*), consejos (C-*), dieta base y bloques por tipo. Única fuente de los IDs AV-*, C-* y B-* |
| D05 | 05 Arquitectura técnica | Tecnología, ficheros, privacidad y pruebas. No define contenidos |

Todos van en la carpeta `web piel/`.

## Reglas comunes

1. **Una sola copia por documento.** El nombre es un número de dos cifras y el título. Un documento nuevo toma el siguiente número libre.
2. **Cabecera.** Debajo del título: `Versión X.Y · AAAA-MM-DD · @autor · Depende de: …`. Al final, «Registro de cambios». Un cambio de contenido sube Y; un cambio de estructura o de IDs sube X.
3. **Un ID, un documento.** Cada tipo de ID se define solo en el documento que indica el índice. Los demás lo citan.
4. **Conflictos.** Si dos documentos se contradicen, prima el más reciente y en la misma tanda se actualizan los que dependen de él.
5. **Pendientes.** Lo que falta se marca `[PENDIENTE: …]` y lo que es criterio propio sin fuente, `[CRITERIO PROPIO]`. Siempre al final de la frase o de la celda.
6. **Sin documentos nuevos, renombrados ni borrados sin aprobación.**
7. **Textos visibles.** En esta versión los textos de la web se escriben en el documento que define cada elemento (02, 03 y 04). Si crecen, se propondrá un documento propio de textos.

## Niveles de evidencia

Definidos en las instrucciones del proyecto (A, B, C y S) y aplicados en el documento 04.

## Decisiones abiertas

| ID | Decisión | Opciones | Recomendación |
| --- | --- | --- | --- |
| D6 | Nombre de la web y logo | — | [PENDIENTE]. No bloquea la programación |

## Decisiones tomadas

| ID | Decisión | Fecha |
| --- | --- | --- |
| D1 | Sin tipo «normal». Tipos: seca, grasa y mixta, más la marca «sensible» | 2026-12-18 |
| D3 | Alergias, intolerancias, celiaquía y dieta vegetariana o vegana: solo aviso. No se retiran alimentos | 2026-12-18 |
| D4 | Dieta por grupos de alimentos con ejemplos. Sin desglose alimento a alimento por 100 g | 2026-12-18 |
| D2 | Si la foto no es fiable (mala luz, borrosa o resultado ambiguo), se manda al autotest | 2026-12-18 |
| D7 | Alojamiento en GitHub Pages | 2026-12-18 |
| D8 | Menores de 18: solo aviso (AV-MENOR), sin bloqueo | 2026-12-18 |
| D9 | Si el autotest o la foto no encuentran un tipo, la persona elige entre los tres | 2026-12-18 |
| D5 | Pesos y cortes del nivel del documento 03 como punto de partida; se revisan con los casos de prueba | 2026-12-18 |
| D10 | Dieta distinta por tipo de piel: cada tipo tiene sus recomendaciones de alimentos y su propio menú semanal, con honestidad visible sobre la evidencia (ver documento 04, secciones 8 y 9) | 2026-12-23 |

## Pendientes que bloquean publicar

- [ ] Mensaje y recursos ante un trastorno de la conducta alimentaria.
- [ ] Calibrar los umbrales de la foto con fotos reales (documento 02).
- [ ] Validar pesos y cortes del nivel con casos de prueba (documento 03).
- [x] Confirmar la redacción literal en español de cada declaración de nivel A en EUR-Lex (documento 04).
- [x] Confirmar las recomendaciones de nivel S que están marcadas para verificar (documento 04).
- [x] Fuente europea sobre el sol como factor de envejecimiento de la piel (documentos 03 y 04).
- [ ] Si se publica: RGPD (art. 9), Reglamento (CE) 1924/2006 y Reglamento (UE) 2017/745.

## Origen

Proyecto que sustituye a «web interactiva consejos nutricion estéticos». De él se reaprovechan, ya integrados aquí, las declaraciones de la UE para la piel, las fuentes de los tipos de piel y de los hábitos, y las reglas de evidencia y seguridad. El pelo, el desglose por 100 g y el motor de reglas completo se quedan fuera.

## Registro de cambios

- 0.1 · 2026-12-18 · Primera versión del proyecto nuevo.
- 0.2 · 2026-12-18 · Decisiones D1, D3 y D4 tomadas. Se actualizan los documentos 01, 02 y 04.
- 0.3 · 2026-12-18 · Decisiones D2, D7, D8 y D9 tomadas. Cerrados los pendientes de EUR-Lex, nivel S y fuente del sol. Se actualizan los documentos 02, 04 y 05.
- 0.4 · 2026-12-18 · Decisión D5 tomada. Q-H1 incluye el vapeo (documentos 03 y 04).
- 0.5 · 2026-12-23 · Decisión D10: dieta distinta por tipo de piel (documento 04). «Menú semanal» sale de «Fuera de la versión 1» (documento 01).
