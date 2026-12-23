# 03 Test de hábitos y nivel

Versión 0.4 · 2026-12-20 · @PANDAHUANO · Depende de: 00 v0.4, 01 v0.2

Preguntas de seguridad (Q-S), preguntas de hábitos (Q-H), puntos y cálculo del nivel (N-*). Los avisos y consejos que disparan están en el documento 04.

**Aviso de honestidad:** el nivel es un criterio propio para ordenar hábitos. No es una escala validada, no mide la piel y no es la «edad de tu piel». La web lo dice junto al nivel.

## 1. Preguntas de seguridad (no puntúan)

| ID | Pregunta | Respuestas | Qué dispara (documento 04) |
| --- | --- | --- | --- |
| Q-S1 | ¿Qué edad tienes? | Menos de 18 · 18 o más | Menos de 18 → AV-MENOR (decisión D8) |
| Q-S2 | ¿Estás embarazada o en lactancia? | Sí · No · No aplica | Sí → AV-EMB |
| Q-S3 | ¿Tienes o has tenido un trastorno de la conducta alimentaria? | Sí · No | Sí → bloqueo AV-TCA. No se muestra nada más |
| Q-S4 | ¿Te han diagnosticado algún problema de piel? (varias) | Ninguno · Dermatitis atópica · Psoriasis · Rosácea · Acné moderado o grave · Otro | «Ninguno» es excluyente. Cualquiera salvo «Ninguno» → AV-DIAG (una sola vez) |
| Q-S5 | ¿Tomas alguna medicación de forma habitual? | Sí · No | Sí → AV-MED |
| Q-S6 | ¿Tienes alguna de estas señales? (varias) | Un lunar o una lesión que cambia, sangra o no cura · Picor intenso que no te deja dormir · Rojeces o granos que aparecieron de golpe o empeoran rápido · Ninguna | Cualquiera → AV-ALARMA |
| Q-S7 | ¿Algo de esto en tu alimentación? (varias) | Alergia o intolerancia · Celiaquía · Dieta vegetariana · Dieta vegana · Nada | Alergia, intolerancia o celiaquía → AV-ALERG. Vegetariana o vegana → AV-VEG (decisión D3) |

Las señales de Q-S6 son criterio general, sin guía de la AEDV [PENDIENTE: contrastar].

## 2. Preguntas de hábitos (puntúan)

Más puntos = más margen de mejora. Cada pregunta pertenece a un área: **E** (envejecimiento), **A** (alimentación) o **V** (estilo de vida).

| ID | Área | Pregunta | Respuestas y puntos | Por qué pesa así |
| --- | --- | --- | --- | --- |
| Q-H1 | E | ¿Fumas o vapeas? | No, nunca o lo dejé: 0 · De vez en cuando: 2 · A diario: 3 | Tabaco asociado a arrugas y envejecimiento prematuro (nivel B). Sin cantidad segura documentada. El vapeo puntúa igual sin fuente sobre vapeo y piel [CRITERIO PROPIO] |
| Q-H2 | E | En días de sol, ¿te proteges la cara (sombra, gorra o fotoprotector)? | Siempre: 0 · A veces: 2 · Casi nunca: 3 | La radiación UV envejece la piel (comité científico de la Comisión Europea, nivel B; fuente en el documento 04, C-H2) |
| Q-H3 | E | ¿Cuántas horas duermes normalmente? | 7 o más: 0 · Entre 6 y 7: 1 · Menos de 6: 2 | Estudios pequeños asocian dormir poco con más signos de envejecimiento (nivel B). Cortes: [CRITERIO PROPIO] |
| Q-H4 | V | ¿Con qué frecuencia bebes alcohol? | No bebo: 0 · Menos de un día a la semana: 1 · De uno a tres días: 2 · Cuatro días o más, o cinco consumiciones o más en una misma ocasión alguna vez al mes: 3 | No hay nivel de consumo seguro (Ministerio de Sanidad, nivel S). Cortes: [CRITERIO PROPIO] |
| Q-H5 | V | ¿Cuántos minutos a la semana haces ejercicio moderado o intenso? | 150 o más: 0 · Entre 60 y 149: 1 · Menos de 60: 2 | Ministerio de Sanidad recomienda entre 150 y 300 minutos semanales (nivel S). El corte de 60: [CRITERIO PROPIO] |
| Q-H6 | A | ¿Cuántas raciones de fruta y verdura comes al día? | 5 o más: 0 · 3 o 4: 1 · 2 o menos: 2 | AESAN recomienda al día al menos 3 raciones de hortalizas y 2 o 3 de fruta: 5 como mínimo (nivel S; fuente en el documento 04, C-H6) |
| Q-H7 | A | ¿Cuántas veces a la semana tomas dulces, bollería, refrescos azucarados o ultraprocesados? | 2 o menos: 0 · De 3 a 6: 1 · 7 o más: 2 | Carga glucémica alta asociada al acné (nivel B). Cortes: [CRITERIO PROPIO] |
| Q-H8 | A | ¿Cuántas veces a la semana comes fritos, comida rápida o comidas muy grasas? | 1 o menos: 0 · 2 o más: 1 | Relación con el acné menos sólida que la del azúcar (nivel C). Por eso pesa poco |
| Q-H9 | V | ¿Cuántos vasos de agua bebes al día? | 6 o más: 0 · Menos de 6: 1 | Efecto pequeño sobre la hidratación de la capa superficial, evidencia débil (nivel B). Pesa poco. Corte: [CRITERIO PROPIO] |

Puntos máximos: 19 (E: 8 · A: 5 · V: 6).


## 3. Cálculo

Todo este apartado es [CRITERIO PROPIO]. Aprobado como punto de partida y se revisa con los casos de prueba (decisión D5).

| ID | Regla |
| --- | --- |
| N-TOTAL | Suma de Q-H1 a Q-H9 |
| N-1 | 0 a 4 puntos → **Buen cuidado** |
| N-2 | 5 a 9 puntos → **Mejorable** |
| N-3 | 10 o más puntos → **Necesita atención** |
| N-R1 | Si Q-H1 = 3 (fuma a diario) o Q-H2 = 3 (casi nunca se protege del sol), el nivel no puede ser N-1: sube a N-2 |
| N-ENV | Riesgo de envejecimiento por hábitos, suma del área E: 0 a 1 → bajo · 2 a 4 → medio · 5 o más → alto |
| N-AREAS | Se muestra cada área como barra con sus puntos sobre el máximo (E sobre 8, A sobre 5, V sobre 6) |
| N-PRIO | Prioridades: las tres preguntas con más puntos. Empates: primero E, luego A, luego V; dentro de la misma área, por orden de ID. Las de 0 puntos nunca son prioridad |

## 4. Casos de prueba

| Caso | Respuestas (Q-H1 a Q-H9) | Total | Nivel | Envejecimiento | Prioridades |
| --- | --- | --- | --- | --- | --- |
| T1 | 0 · 0 · 0 · 0 · 0 · 0 · 0 · 0 · 0 | 0 | N-1 | Bajo | Ninguna |
| T2 | 3 · 2 · 1 · 2 · 1 · 1 · 1 · 1 · 0 | 12 | N-3 | Alto (6) | Q-H1, Q-H2, Q-H4 |
| T3 | 0 · 0 · 2 · 0 · 2 · 2 · 2 · 1 · 1 | 10 | N-3 | Medio (2) | Q-H3, Q-H6, Q-H7 |
| T4 | 3 · 0 · 0 · 0 · 0 · 0 · 0 · 0 · 0 | 3 | N-2 (por N-R1) | Medio (3) | Q-H1 |

En T3, Q-H3, Q-H6, Q-H7 y Q-H5 empatan a 2: entra Q-H3 por ser del área E, después Q-H6 y Q-H7 por ser del área A, y Q-H5 queda fuera.

## Registro de cambios

- 0.1 · 2026-12-18 · Primera versión.
- 0.2 · 2026-12-18 · Fuentes de Q-H2 (sol) y Q-H6 (AESAN) cerradas. Corregido el total de T3 (10, no 12; el nivel no cambia).
- 0.3 · 2026-12-18 · Q-H1 incluye el vapeo. Pesos y cortes aprobados como punto de partida (decisión D5).
- 0.4 · 2026-12-20 · Desempate de prioridades dentro de la misma área: por orden de ID.
