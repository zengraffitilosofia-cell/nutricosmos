# 04 Dieta y consejos

Versión 0.4 · 2026-12-18 · @PANDAHUANO · Depende de: 00 v0.4, 02 v0.3, 03 v0.3

Qué muestra el resultado, avisos (AV-*), consejos por hábito (C-*), dieta base y bloques por tipo de piel (B-*). Los textos son borradores para la web.

## 1. Estructura del resultado

| Orden | Bloque | Cuándo |
| --- | --- | --- |
| 1 | Avisos (AV-*), destacados y sin plegar | Si se activan (documento 03, apartado 1) |
| 2 | Nivel (N-1, N-2 o N-3), riesgo de envejecimiento por hábitos y barras por área, con AV-NIVEL | Siempre |
| 3 | Tus prioridades: consejos C-* de las preguntas que marca N-PRIO | Si hay alguna |
| 4 | Otros cambios: consejos C-* del resto de preguntas con puntos | Si hay alguna |
| 5 | Dieta base (B-BASE) | Siempre |
| 6 | Tu tipo de piel: bloque B-* del tipo, y B-SENSIBLE si está marcada | Siempre |
| 7 | Qué limitar | Siempre |
| 8 | Fuentes y «Empezar de nuevo» | Siempre |

**Cómo cambia según el nivel** [CRITERIO PROPIO]:

| Nivel | Texto de entrada (borrador) | Cambio en el resultado |
| --- | --- | --- |
| N-1 | Tus hábitos ya cuidan tu piel. Aquí tienes cómo mantenerlos | Los bloques 5 y 6 van antes que el 3 |
| N-2 | Tienes margen de mejora. Empieza por estos cambios | Orden normal |
| N-3 | Hay hábitos que pesan mucho en tu piel. Empieza por aquí, poco a poco | Orden normal. El bloque 5 se muestra resumido, para no saturar |

Con el bloqueo AV-TCA solo se muestra AV-TCA.

## 2. Avisos

| ID | Se activa con | Texto (borrador) |
| --- | --- | --- |
| AV-INICIO | Siempre, en la portada | Esta web da información orientativa sobre alimentación y hábitos para el aspecto de la piel. Son recomendaciones generales y pueden no ser exactas para tu caso. No es consejo médico ni sustituye a un profesional sanitario |
| AV-NIVEL | Siempre, junto al nivel | Este nivel resume tus hábitos según un criterio propio de esta web. No mide tu piel ni es un diagnóstico |
| AV-TCA | Q-S3 = Sí | Por lo que nos has contado, no vamos a mostrarte una dieta. Lo mejor es que hables con tu médico o con un profesional especializado [PENDIENTE: recursos de ayuda en España] |
| AV-EMB | Q-S2 = Sí | En el embarazo y la lactancia, consulta cualquier cambio de dieta con tu matrona o tu médico [PENDIENTE: aviso sobre vitamina A y vísceras, contrastar con AESAN y con el límite máximo de EFSA] |
| AV-MENOR | Q-S1 = menos de 18 | Si tienes menos de 18 años, revisa estos consejos con tu familia o con tu pediatra. El alcohol y el tabaco no son para menores |
| AV-DIAG | Q-S4 ≠ Ninguno | Tienes un diagnóstico de piel: estos consejos no sustituyen a tu tratamiento. Coméntalos con tu dermatólogo |
| AV-MED | Q-S5 = Sí | Algunos medicamentos afectan a la piel o a lo que conviene comer. Si tienes dudas, pregunta a tu médico o farmacéutico |
| AV-ALARMA | Q-S6 con alguna señal | Has marcado algo que conviene que vea un profesional. Pide cita con tu médico o dermatólogo |
| AV-ALERG | Q-S7 con alergia, intolerancia o celiaquía | Los alimentos son ejemplos: salta los que no sean aptos para ti |
| AV-VEG | Q-S7 con vegetariana o vegana | Algunos nutrientes de esta lista son más difíciles de cubrir sin alimentos de origen animal. Si tienes dudas, consulta con un dietista-nutricionista |

## 3. Consejos por hábito

Uno por pregunta del documento 03. Solo se muestra si la pregunta tiene puntos.

| ID | Hábito | Texto (borrador) | Nivel | Fuente |
| --- | --- | --- | --- | --- |
| C-H1 | Tabaco y vapeo | Dejar de fumar es el cambio que más pesa en este test. El tabaco se asocia con arrugas y con envejecimiento prematuro de la piel, y no hay una cantidad segura. Sobre el vapeo y la piel no hemos encontrado una fuente sólida | B | [Revisión](https://link.springer.com/doi/10.1007/s10227-005-0020-8); [ASH](https://ash.org.uk/resources/view/how-smoking-affects-the-way-you-look) (Reino Unido) |
| C-H2 | Sol | El sol es una de las causas del envejecimiento de la piel: evita las horas centrales del día. La comida no sustituye a protegerte del sol. La UE rechazó que el licopeno, la vitamina E, la luteína y el selenio mejoren la tolerancia de la piel al sol | B | [Comité científico de la Comisión Europea (SCHEER)](https://health.ec.europa.eu/scientific-committees/easy-read-summaries-scientific-opinions/7-conclusions_es); [Reglamento (UE) 1066/2013](https://www.legislation.gov.uk/eur/2013/1066/data.pdf) |
| C-H3 | Sueño | Algunos estudios pequeños asocian dormir poco o mal con más signos de envejecimiento y una barrera de la piel más débil | B | [Estudio de 2015](https://pubmed.ncbi.nlm.nih.gov/25266053/) (encargado por una marca cosmética); [estudio de 2022](https://pubmed.ncbi.nlm.nih.gov/34971928/) |
| C-H4 | Alcohol | Cuanto menos, mejor: no existe un consumo de alcohol sin riesgo. Sanidad fija el límite de bajo riesgo en 20 g al día en hombres y 10 g en mujeres. El alcohol se asocia con la rosácea y el acné | S y B | [Ministerio de Sanidad](https://www.sanidad.gob.es/gabinete/notasPrensa.do?id=5128); [revisión de 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10759914/) |
| C-H5 | Ejercicio | Sanidad recomienda entre 150 y 300 minutos de actividad moderada a la semana. Dos revisiones apuntan a que el ejercicio mejora el riego de la piel. Lávate la cara después de sudar y ojo con el cloro de la piscina | S y B | [Ministerio de Sanidad, 2022](https://www.sanidad.gob.es/areas/promocionPrevencion/actividadFisica/recomendaciones.htm); [JMIR Dermatol 2024](https://pubmed.ncbi.nlm.nih.gov/38483460/); [CCID 2025](https://www.dovepress.com/the-effects-of-physical-activity-on-skin-health-a-narrative-review-peer-reviewed-fulltext-article-CCID) |
| C-H6 | Fruta y verdura | Intenta tomar cada día al menos 3 raciones de verdura y hortalizas y 2 o 3 de fruta. El zumo no cuenta como fruta. Cítricos, kiwi, pimiento, fresas o brócoli aportan vitamina C. «La vitamina C contribuye a la formación normal de colágeno para el funcionamiento normal de la piel» | S y A | [AESAN, 2022](https://aesan.gob.es/actualidad/actualidad-noticias/recomendaciones_dieteticas); Reglamento (UE) 432/2012 |
| C-H7 | Azúcar y ultraprocesados | Cambia dulces, bollería y refrescos por fruta, legumbres o cereales integrales. Una dieta con carga glucémica alta se asocia con el acné y su gravedad, aunque el efecto es modesto | B | [Revisión de 2022](https://pubmed.ncbi.nlm.nih.gov/35373155/); Martínez Suárez y otros, 2016 |
| C-H8 | Fritos y comidas grasas | La relación entre las comidas muy grasas y el acné tiene menos evidencia que la del azúcar | C | Martínez Suárez y otros, 2016 |
| C-H9 | Agua | Beber más agua puede aumentar un poco el contenido de agua de la capa más superficial de la piel. La evidencia es débil | B | [Revisión de 2018](https://pubmed.ncbi.nlm.nih.gov/29392767/) |

## 4. Dieta base (B-BASE)

Para todos los tipos. Va por grupos de alimentos (decisión D4).

**Patrón:** dieta de tipo mediterráneo. En el acné, seguirla más se asoció a acné menos grave, no a menos casos nuevos. En piel sin acné no se ha localizado estudio (nivel B, [metaanálisis de 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12587681)).

**Nutrientes con declaración de la UE para la piel (nivel A).** Redacción literal de la versión española consolidada del Reglamento (UE) 432/2012 (EUR-Lex, 20.08.2025). Los alimentos son ejemplos de conocimiento general [PENDIENTE: contrastar con CIQUAL o AESAN; el reglamento solo permite la frase con alimentos que sean, como mínimo, «fuente de» ese nutriente].

| Nutriente | Dónde está (ejemplos) | Declaración (nivel A) |
| --- | --- | --- |
| Zinc | Carne, marisco, legumbres, frutos secos, semillas, cereales integrales | El zinc contribuye al mantenimiento de la piel en condiciones normales |
| Vitamina A | Huevos, lácteos. Como provitamina A: zanahoria, calabaza, boniato, espinacas | La vitamina A contribuye al mantenimiento de la piel en condiciones normales |
| Biotina | Huevo cocinado, frutos secos, legumbres | La biotina contribuye al mantenimiento de la piel en condiciones normales |
| Niacina y riboflavina | Carne, pescado, huevos, lácteos, legumbres, cereales integrales | La niacina contribuye al mantenimiento de la piel en condiciones normales. La riboflavina contribuye al mantenimiento de la piel en condiciones normales |
| Yodo | Pescado, marisco, lácteos | El yodo contribuye al mantenimiento de la piel en condiciones normales |
| Vitamina C | Cítricos, kiwi, pimiento, fresas, brócoli | La vitamina C contribuye a la formación normal de colágeno para el funcionamiento normal de la piel |
| Cobre | Frutos secos, legumbres, marisco, cereales integrales | El cobre contribuye a la pigmentación normal de la piel |

Nivel A significa que el nutriente contribuye al mantenimiento de la piel normal, no que mejore un problema. La web no dice más que eso.

## 5. Bloques por tipo de piel

| ID | Tipo | Qué dice (borrador) | Qué no se puede prometer | Nivel y fuente |
| --- | --- | --- | --- | --- |
| B-SECA | Seca | Asegúrate de comer a menudo los grupos de la dieta base. Beber agua puede ayudar un poco a la capa superficial de la piel | Que la dieta o el agua quiten la sequedad | A (dieta base); B ([revisión de 2018](https://pubmed.ncbi.nlm.nih.gov/29392767/)) |
| B-GRASA | Grasa | No hay evidencia sólida de que la dieta reduzca la grasa de la piel: un solo ensayo midió menos grasa y no se ha repetido. Si además te salen granos (Q-AT6), reduce la carga glucémica (consejo C-H7) | Que la dieta reduzca el sebo o sustituya el tratamiento del acné. Los lácteos tienen resultados mixtos: no se presentan como causa | B ([revisión de 2022](https://pubmed.ncbi.nlm.nih.gov/35373155/); [tabla de ensayos](https://pmc.ncbi.nlm.nih.gov/articles/PMC8971946/table/tbl4)) |
| B-MIXTA | Mixta | No hay estudios de dieta por zonas de la cara. Te sirven la dieta base y, si te salen granos (Q-AT6), el consejo de carga glucémica | Consejos distintos para cada zona | [CRITERIO PROPIO] |
| B-SENSIBLE | Sensible (se suma) | En la rosácea se han descrito como desencadenantes de rojeces el alcohol, el tabaco, la comida picante, el té, el café y las bebidas calientes. Si notas que alguno te provoca rojeces, prueba a limitarlo | Que evitarlos haga desaparecer las rojeces. Extenderlo de la rosácea a toda piel sensible es una extrapolación | B en rosácea, C en piel sensible (Martínez Suárez y otros, 2016) |

## 6. Qué limitar

| Qué | Por qué | Nivel |
| --- | --- | --- |
| Tabaco | Arrugas y envejecimiento prematuro; sin cantidad segura | B |
| Alcohol | Sin consumo seguro; asociado a rosácea y acné | S y B |
| Dulces, bollería, refrescos y ultraprocesados | Carga glucémica alta, asociada al acné | B |
| Fritos y comida rápida | Relación con el acné menos sólida | C |

**La web no recomienda suplementos**, aunque alguna fuente los cite (aceite de onagra, DHA, vitamina E, probióticos, colágeno). La UE rechazó la declaración que relacionaba el ácido hialurónico con el agua de la piel (Reglamento (UE) 1066/2013).

## 7. Fuentes

| Fuente | Para qué | Estado |
| --- | --- | --- |
| [Reglamento (UE) 432/2012](https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:02012R0432-20250820) | Declaraciones de nivel A | Versión española consolidada a 20.08.2025, comprobada. Las 8 frases coinciden |
| Reglamento (UE) 1066/2013 | Declaraciones rechazadas | Abierto |
| Ministerio de Sanidad, límites de alcohol | C-H4 | Abierto |
| [Ministerio de Sanidad, actividad física 2022](https://www.sanidad.gob.es/areas/promocionPrevencion/actividadFisica/recomendaciones.htm) | C-H5 | Abierto |
| [AESAN, recomendaciones dietéticas 2022](https://aesan.gob.es/actualidad/actualidad-noticias/recomendaciones_dieteticas) | C-H6 | Abierto |
| [SCHEER, Comisión Europea](https://health.ec.europa.eu/scientific-committees/easy-read-summaries-scientific-opinions/7-conclusions_es) | C-H2 | Resumen oficial en español de un dictamen sobre camas solares. Se usa solo para «la radiación UV envejece la piel» |
| Martínez Suárez V, Méndez Sánchez A, Pérez Basterrechea B. La nutrición como condicionante de la salud de la piel. Más Dermatol. 2016;26:19-24. doi:10.5538/1887-5181.2016.26.19 | Acné y carga glucémica, grasas y acné, desencadenantes de rojeces en la rosácea | Leído entero. Revisión narrativa española, de 2016. Solo se usa como nivel B o C. Su licencia autoriza el uso académico o docente: se cita y se resume, nunca se copian sus tablas. Las enfermedades y los suplementos que menciona quedan fuera |
| Resto de estudios y revisiones de este documento | Niveles B | Leídos solo en resumen. La mayoría no son europeos |

## Registro de cambios

- 0.1 · 2026-12-18 · Primera versión. Reaprovecha los documentos 02, 03 y 05 y la base de conocimiento de piel seca del proyecto anterior, y añade el artículo de Martínez Suárez y otros (2016).
- 0.2 · 2026-12-18 · Se quita B-NORMAL (decisión D1). Confirmados la dieta por grupos (D4) y el aviso de alergias sin filtrar alimentos (D3).
- 0.3 · 2026-12-18 · Declaraciones de nivel A comprobadas en EUR-Lex. Fuentes de C-H2 (SCHEER, nivel B), C-H5 (Sanidad) y C-H6 (AESAN). C-H6 pasa de «cinco al día» a la cifra de AESAN. AV-INICIO avisa de que las recomendaciones pueden no ser exactas.
- 0.4 · 2026-12-18 · C-H1 menciona el vapeo (Q-H1 lo incluye).
