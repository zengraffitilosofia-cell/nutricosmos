# 04 Dieta y consejos

Versión 0.6 · 2026-12-23 · @PANDAHUANO · Depende de: 00 v0.5, 02 v0.3, 03 v0.3

Qué muestra el resultado, avisos (AV-*), consejos por hábito (C-*), dieta base y bloques por tipo de piel (B-*). Los textos son borradores para la web.

## 1. Estructura del resultado

| Orden | Bloque | Cuándo |
| --- | --- | --- |
| 1 | Avisos (AV-*), destacados y sin plegar | Si se activan (documento 03, apartado 1) |
| 2 | Nivel (N-1, N-2 o N-3), riesgo de envejecimiento por hábitos y barras por área, con AV-NIVEL | Siempre |
| 3 | Tus prioridades: consejos C-* de las preguntas que marca N-PRIO | Si hay alguna |
| 4 | Otros cambios: consejos C-* del resto de preguntas con puntos | Si hay alguna |
| 5 | Dieta base (B-BASE) | Siempre |
| 5b | Tu semana: menú semanal del tipo de piel, con ajustes de sensible y cambios por hábito | Siempre |
| 6 | Tu tipo de piel: bloque B-* del tipo, recomendaciones por tipo (sección 8) y B-SENSIBLE si está marcada | Siempre |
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

## 8. Recomendaciones por tipo de piel (D10)

**Aviso obligatorio** (encima de las recomendaciones en la web):

> Estas recomendaciones por tipo de piel son orientativas. No hay estudios que demuestren que una dieta distinta para cada tipo de piel mejore su aspecto. No sustituyen el consejo de un profesional.

Decisión D10: cada tipo de piel tiene sus propias recomendaciones de alimentos, con honestidad visible sobre la evidencia. Las declaraciones de nivel A de la UE siguen literales y no se adaptan por tipo. Ninguna recomendación dice que un alimento cura, elimina, trata, garantiza, hidrata o repara la piel.

Nivel nuevo: **P** = «Propuesta de esta web, sin estudios». Se muestra como etiqueta visible, igual que A, B, C y S.

### Piel seca

| Alimento | Priorizar / Moderar | Por qué | Nivel | Fuente |
| --- | --- | --- | --- | --- |
| Pescado azul (sardinas, caballa, salmón) | Priorizar | El omega-3 se asocia con la función de barrera de la piel en algunos estudios | P | [PENDIENTE: buscar fuente de omega-3 y función de barrera cutánea. AGUA-REV-2018 es sobre agua, no sobre omega-3] |
| Frutos secos y semillas | Priorizar | Aportan zinc y cobre: «El zinc contribuye al mantenimiento de la piel en condiciones normales» (literal) | A | Reglamento (UE) 432/2012 |
| Aceite de oliva virgen extra | Priorizar | Grasa principal de la dieta mediterránea | B | Metaanálisis de 2025 (ya en sección 4) |
| Alimentos ricos en vitamina A (zanahoria, boniato, espinacas) | Priorizar | «La vitamina A contribuye al mantenimiento de la piel en condiciones normales» (literal) | A | Reglamento (UE) 432/2012 |
| Agua | Priorizar | Puede aumentar un poco el contenido de agua de la capa más superficial de la piel | B | [Revisión de 2018](https://pubmed.ncbi.nlm.nih.gov/29392767/) |
| Alcohol | Moderar | Sin consumo seguro; algunas fuentes lo asocian con deshidratación | S | Ministerio de Sanidad |

### Piel grasa

| Alimento | Priorizar / Moderar | Por qué | Nivel | Fuente |
| --- | --- | --- | --- | --- |
| Legumbres y cereales integrales | Priorizar | Carga glucémica baja; la carga glucémica alta se asocia con el acné y su gravedad | B | [Revisión de 2022](https://pubmed.ncbi.nlm.nih.gov/35373155/) |
| Alimentos ricos en zinc (marisco, semillas, legumbres) | Priorizar | «El zinc contribuye al mantenimiento de la piel en condiciones normales» (literal). Algunas fuentes sugieren que niveles bajos de zinc se asocian con el acné | A y C | Reglamento (UE) 432/2012; Martínez Suárez y otros, 2016 |
| Verduras y fruta | Priorizar | Vitaminas y antioxidantes de la dieta base | A y S | Reglamento (UE) 432/2012; AESAN, 2022 |
| Dulces, bollería, refrescos y ultraprocesados | Moderar | Carga glucémica alta, asociada al acné | B | [Revisión de 2022](https://pubmed.ncbi.nlm.nih.gov/35373155/) |
| Fritos y comida rápida | Moderar | Relación con el acné, aunque con menos evidencia que el azúcar | C | Martínez Suárez y otros, 2016 |
| Lácteos | Sin cambio | Resultados mixtos: no se presentan como causa del acné | B | [Revisión de 2022](https://pubmed.ncbi.nlm.nih.gov/35373155/) |

### Piel mixta

| Alimento | Priorizar / Moderar | Por qué | Nivel | Fuente |
| --- | --- | --- | --- | --- |
| Dieta base completa | Priorizar | No hay estudios de dieta por zonas de la cara | P | — |
| Legumbres y cereales integrales | Priorizar | Carga glucémica baja, útil para la zona grasa | B (para la zona grasa) | [Revisión de 2022](https://pubmed.ncbi.nlm.nih.gov/35373155/) |
| Pescado azul | Priorizar | Omega-3 para la función de barrera de la piel, útil para la zona seca | P (para la zona seca) | [PENDIENTE: misma fuente que seca] |
| Dulces y ultraprocesados | Moderar | Carga glucémica alta | B | [Revisión de 2022](https://pubmed.ncbi.nlm.nih.gov/35373155/) |

### Ajuste sensible (se suma al tipo)

| Alimento | Priorizar / Moderar | Por qué | Nivel | Fuente |
| --- | --- | --- | --- | --- |
| Comida picante | Moderar | Descrito como desencadenante de rojeces en la rosácea | B (rosácea) / C (piel sensible) | Martínez Suárez y otros, 2016 |
| Alcohol y tabaco | Moderar | Desencadenantes de rojeces en la rosácea | B | Martínez Suárez y otros, 2016 |
| Bebidas muy calientes (té, café) | Moderar | Descritas como desencadenantes de rojeces en la rosácea | B (rosácea) / C (piel sensible) | Martínez Suárez y otros, 2016 |

## 9. Menú semanal

### Frecuencias de referencia

Según AESAN (Recomendaciones dietéticas saludables y sostenibles, 2022) [PENDIENTE: verificar frecuencias exactas en el documento AESAN 2022 descargable]:

| Grupo | Frecuencia |
| --- | --- |
| Frutas | ≥ 3 raciones/día |
| Verduras y hortalizas | ≥ 2 raciones/día |
| Legumbres | ≥ 4 raciones/semana |
| Pescado | 3–4 raciones/semana |
| Carnes magras | 3–4 raciones/semana |
| Carnes rojas | ≤ 2 raciones/semana |
| Huevos | 3–4 unidades/semana |
| Frutos secos | 3–7 raciones/semana |
| Lácteos | 2–3 raciones/día |
| Cereales (preferiblemente integrales) | Base de cada comida |
| Aceite de oliva virgen extra | Grasa culinaria principal |

Los menús respetan estas frecuencias. Las frutas (≥ 3/día) y los lácteos (2–3/día) se consumen entre horas y no se detallan en cada comida. Agua como bebida principal.

### Catálogo de platos

Cada plato tiene un ID, su nombre y los nutrientes de la dieta base que aporta (sección 4). Listar un nutriente no promete ningún efecto: solo indica que el plato contiene alimentos que son fuente de ese nutriente según el Reglamento (UE) 432/2012. Nivel de los platos: **P** (propuesta de esta web).

**Desayunos**

| ID | Plato | Nutrientes |
| --- | --- | --- |
| PL-01 | Tostada de pan integral con tomate rallado y aceite de oliva virgen extra | Niacina, Vitamina C |
| PL-02 | Yogur natural con nueces y kiwi | Yodo, Biotina, Vitamina C, Cobre |
| PL-03 | Porridge de avena con fresas y semillas de calabaza | Zinc, Vitamina C |
| PL-04 | Tostada de pan integral con aguacate | Niacina, Biotina |
| PL-05 | Yogur natural con arándanos y almendras | Yodo, Cobre, Vitamina C |
| PL-06 | Pan integral con queso fresco y rodajas de tomate | Yodo, Niacina, Vitamina C |
| PL-07 | Revuelto de huevo con espinacas | Biotina, Vitamina A, Niacina |
| PL-08 | Tostada de pan integral con hummus | Zinc, Cobre |
| PL-09 | Bol de fruta de temporada con frutos secos | Vitamina C, Cobre |
| PL-36 | Tostada integral con crema de cacahuete y plátano | Niacina, Zinc |
| PL-37 | Gachas de avena con manzana rallada y canela | Niacina, Zinc |
| PL-38 | Yogur natural con granada y pipas de girasol | Yodo, Vitamina C, Zinc |
| PL-39 | Tortitas de avena con fresas | Zinc, Vitamina C |
| PL-40 | Tostada integral con ricotta y rodajas de pera | Yodo, Biotina |

**Comidas**

| ID | Plato | Nutrientes |
| --- | --- | --- |
| PL-10 | Lentejas estofadas con verduras | Zinc, Biotina, Cobre, Niacina |
| PL-11 | Salmón al horno con brócoli | Niacina, Vitamina C, Yodo |
| PL-12 | Pechuga de pollo a la plancha con ensalada variada | Niacina, Zinc, Vitamina C |
| PL-13 | Sardinas a la plancha con pimiento asado | Niacina, Yodo, Vitamina C |
| PL-14 | Garbanzos salteados con espinacas | Zinc, Biotina, Vitamina A, Cobre |
| PL-15 | Merluza al horno con verduras | Yodo, Niacina, Vitamina C |
| PL-16 | Alubias blancas con verduras | Zinc, Cobre, Biotina |
| PL-17 | Caballa al horno con ensalada | Niacina, Yodo |
| PL-18 | Pollo al horno con boniato | Niacina, Vitamina A |
| PL-19 | Ensalada de legumbres con atún | Zinc, Niacina, Yodo, Biotina |
| PL-20 | Estofado de ternera con zanahoria | Zinc, Niacina, Vitamina A |
| PL-21 | Tortilla de calabacín con ensalada | Biotina, Vitamina C |
| PL-22 | Paella de verduras | Vitamina A, Vitamina C |
| PL-41 | Atún a la plancha con pimientos asados | Niacina, Yodo, Vitamina C |
| PL-42 | Estofado de alubias rojas con verduras | Zinc, Cobre, Vitamina C |
| PL-43 | Trucha al horno con espárragos | Niacina, Vitamina C, Biotina |
| PL-44 | Ensalada de garbanzos con pimiento y pepino | Zinc, Cobre, Vitamina C |
| PL-45 | Dorada al horno con patata y cebolla | Yodo, Niacina |
| PL-46 | Guiso de verduras con huevo escalfado | Biotina, Vitamina A, Vitamina C |
| PL-47 | Arroz integral con pollo y verduras | Niacina, Zinc, Vitamina C |
| PL-48 | Crema de lentejas rojas con zanahoria | Zinc, Vitamina A, Cobre |

**Cenas**

| ID | Plato | Nutrientes |
| --- | --- | --- |
| PL-23 | Crema de calabaza con semillas de calabaza | Vitamina A, Zinc, Cobre |
| PL-24 | Tortilla francesa con ensalada verde | Biotina, Vitamina C |
| PL-25 | Merluza a la plancha con verduras al vapor | Yodo, Niacina, Vitamina C |
| PL-26 | Ensalada de tomate, pepino y queso fresco | Vitamina C, Yodo |
| PL-27 | Crema de zanahoria | Vitamina A |
| PL-28 | Revuelto de espárragos trigueros | Biotina, Vitamina C |
| PL-29 | Sopa de verduras con garbanzos | Zinc, Cobre, Vitamina C, Vitamina A |
| PL-30 | Pavo a la plancha con ensalada | Niacina, Zinc, Vitamina C |
| PL-31 | Huevos al horno con pisto | Biotina, Vitamina A, Vitamina C |
| PL-32 | Ensalada de quinoa con verduras | Zinc, Vitamina C, Cobre |
| PL-33 | Crema de brócoli | Vitamina C |
| PL-34 | Calabacín relleno de verduras y queso | Vitamina A, Yodo, Vitamina C |
| PL-35 | Ensalada de espinacas con nueces y pasas | Vitamina A, Cobre, Biotina |
| PL-49 | Boquerones al horno con ensalada | Niacina, Yodo, Vitamina C |
| PL-50 | Ensalada de lentejas con zanahoria y tomate | Zinc, Vitamina A, Vitamina C, Cobre |
| PL-51 | Revuelto de champiñones con tostada integral | Biotina, Niacina |
| PL-52 | Gazpacho con huevo duro | Vitamina C, Biotina, Vitamina A |
| PL-53 | Berenjenas rellenas de verduras | Vitamina C, Vitamina A |
| PL-54 | Pimientos rellenos de arroz integral y verduras | Vitamina C, Vitamina A, Niacina |
| PL-55 | Ensalada templada de alubias blancas con tomate | Zinc, Cobre, Vitamina C |

Total: 55 platos (14 desayunos, 21 comidas, 20 cenas). Cada uno tiene foto en `img/platos/PL-XX.webp`.

### Menú seca

Prioriza el pescado azul (4/semana: sardinas, salmón, caballa, boquerones) y alimentos ricos en vitamina A y grasas saludables. 3 legumbres, 1 carne.

| Día | Desayuno | Comida | Cena |
| --- | --- | --- | --- |
| Lunes | PL-04 Tostada con aguacate | PL-13 Sardinas con pimiento | PL-23 Crema de calabaza |
| Martes | PL-02 Yogur con nueces y kiwi | PL-10 Lentejas con verduras | PL-35 Ensalada de espinacas |
| Miércoles | PL-03 Porridge con fresas | PL-11 Salmón con brócoli | PL-27 Crema de zanahoria |
| Jueves | PL-07 Revuelto con espinacas | PL-46 Guiso de verduras con huevo | PL-49 Boquerones con ensalada |
| Viernes | PL-39 Tortitas de avena con fresas | PL-17 Caballa con ensalada | PL-52 Gazpacho con huevo |
| Sábado | PL-01 Tostada con tomate | PL-18 Pollo con boniato | PL-24 Tortilla con ensalada |
| Domingo | PL-09 Fruta con frutos secos | PL-16 Alubias con verduras | PL-55 Alubias blancas con tomate |

Frecuencias: pescado azul 4, legumbres 3 (bajo AESAN ≥4, compensado con más pescado azul), carnes 1, huevos 4, frutos secos 4.

**Por qué para tu piel (seca):**

| Plato | Por qué | Nivel |
| --- | --- | --- |
| PL-04 | Grasa saludable de la dieta mediterránea | B |
| PL-02 | Frutos secos con cobre; vitamina C del kiwi | A |
| PL-03 | Zinc de las semillas de calabaza | A |
| PL-07 | Vitamina A de las espinacas: «contribuye al mantenimiento de la piel en condiciones normales» | A |
| PL-39 | Vitamina C de las fresas: «contribuye a la formación normal de colágeno para el funcionamiento normal de la piel» | A |
| PL-01 | Vitamina C del tomate | A |
| PL-09 | Vitamina C de la fruta y cobre de los frutos secos | A |
| PL-13 | Omega-3 asociado con la función de barrera de la piel | P |
| PL-10 | Zinc y biotina de las lentejas | A |
| PL-11 | Omega-3 asociado con la función de barrera de la piel | P |
| PL-46 | Vitamina A de las verduras y biotina del huevo | A |
| PL-17 | Omega-3 asociado con la función de barrera de la piel | P |
| PL-18 | Vitamina A del boniato: «contribuye al mantenimiento de la piel en condiciones normales» | A |
| PL-16 | Zinc y cobre de las alubias | A |
| PL-23 | Vitamina A de la calabaza y zinc de las semillas | A |
| PL-35 | Vitamina A de las espinacas y cobre de las nueces | A |
| PL-27 | Vitamina A de la zanahoria | A |
| PL-49 | Omega-3 asociado con la función de barrera de la piel | P |
| PL-52 | Vitamina C del tomate y biotina del huevo | A |
| PL-24 | Biotina del huevo | A |
| PL-55 | Zinc y cobre de las alubias | A |

### Menú grasa

Prioriza legumbres (6/semana) y cereales integrales para mantener la carga glucémica baja. Más zinc. Pescado blanco y atún, sin pescado azul.

| Día | Desayuno | Comida | Cena |
| --- | --- | --- | --- |
| Lunes | PL-08 Tostada con hummus | PL-14 Garbanzos con espinacas | PL-25 Merluza con verduras |
| Martes | PL-05 Yogur con arándanos | PL-19 Ensalada de legumbres con atún | PL-30 Pavo con ensalada |
| Miércoles | PL-01 Tostada con tomate | PL-15 Merluza con verduras | PL-33 Crema de brócoli |
| Jueves | PL-07 Revuelto con espinacas | PL-42 Alubias rojas con verduras | PL-50 Ensalada de lentejas |
| Viernes | PL-03 Porridge con fresas | PL-44 Ensalada de garbanzos | PL-31 Huevos con pisto |
| Sábado | PL-06 Pan con queso y tomate | PL-12 Pollo con ensalada | PL-29 Sopa con garbanzos |
| Domingo | PL-36 Tostada con cacahuete y plátano | PL-22 Paella de verduras | PL-54 Pimientos rellenos |

Frecuencias: pescado blanco/atún 3, legumbres 6 (refuerzo de baja carga glucémica), carnes 2, huevos 1, frutos secos 2.

**Por qué para tu piel (grasa):**

| Plato | Por qué | Nivel |
| --- | --- | --- |
| PL-08 | Zinc y cobre del hummus; carga glucémica baja | A, B |
| PL-05 | Vitamina C de los arándanos | A |
| PL-01 | Vitamina C del tomate | A |
| PL-07 | Vitamina A de las espinacas | A |
| PL-03 | Zinc de las semillas de calabaza; avena de bajo índice glucémico | A, B |
| PL-06 | Vitamina C del tomate | A |
| PL-36 | Zinc del cacahuete; carga glucémica baja | A, B |
| PL-14 | Zinc de los garbanzos; carga glucémica baja | A, B |
| PL-19 | Legumbres de baja carga glucémica con zinc | A, B |
| PL-15 | Pescado blanco: proteína sin carga glucémica alta | P |
| PL-42 | Carga glucémica baja; zinc y cobre de las alubias | A, B |
| PL-44 | Zinc de los garbanzos; carga glucémica baja | A, B |
| PL-12 | Zinc del pollo; proteína magra | A |
| PL-22 | Vitaminas y antioxidantes de las verduras | A, S |
| PL-25 | Pescado blanco: proteína sin carga glucémica alta | P |
| PL-30 | Zinc del pavo; proteína magra | A |
| PL-33 | Vitamina C del brócoli | A |
| PL-50 | Zinc de las lentejas; carga glucémica baja | A, B |
| PL-31 | Biotina del huevo; vitamina A del pisto | A |
| PL-29 | Zinc de los garbanzos; carga glucémica baja | A, B |
| PL-54 | Vitamina C del pimiento; carga glucémica baja | A, B |

### Menú mixta

Equilibrio entre ambos enfoques: 1 pescado azul y 2 blanco/atún, 2 legumbres, variedad de proteínas.

| Día | Desayuno | Comida | Cena |
| --- | --- | --- | --- |
| Lunes | PL-40 Tostada con ricotta y pera | PL-41 Atún con pimientos | PL-32 Quinoa con verduras |
| Martes | PL-02 Yogur con nueces y kiwi | PL-43 Trucha con espárragos | PL-34 Calabacín relleno |
| Miércoles | PL-05 Yogur con arándanos | PL-45 Dorada con patata | PL-27 Crema de zanahoria |
| Jueves | PL-38 Yogur con granada y pipas | PL-47 Arroz con pollo y verduras | PL-53 Berenjenas rellenas |
| Viernes | PL-09 Fruta con frutos secos | PL-48 Crema de lentejas rojas | PL-26 Ensalada con queso |
| Sábado | PL-06 Pan con queso y tomate | PL-20 Estofado de ternera | PL-50 Ensalada de lentejas |
| Domingo | PL-37 Gachas de avena con manzana | PL-21 Tortilla de calabacín | PL-28 Revuelto de espárragos |

Frecuencias: pescado 3 (1 azul, 2 blanco/atún), legumbres 2, carnes 2 (1 blanca, 1 roja), huevos 3, frutos secos 3.

**Por qué para tu piel (mixta):**

| Plato | Por qué | Nivel |
| --- | --- | --- |
| PL-40 | Biotina de la ricotta; variedad de la dieta base | A |
| PL-02 | Cobre de las nueces; vitamina C del kiwi | A |
| PL-05 | Vitamina C de los arándanos | A |
| PL-38 | Zinc de las pipas; vitamina C de la granada | A |
| PL-09 | Vitamina C de la fruta; cobre de los frutos secos | A |
| PL-06 | Vitamina C del tomate | A |
| PL-37 | Zinc de la avena; carga glucémica baja para la zona grasa | A, B |
| PL-41 | Yodo del atún; vitamina C del pimiento | A |
| PL-43 | Omega-3 de la trucha para la zona seca | P |
| PL-45 | Yodo de la dorada; variedad de la dieta base | A |
| PL-47 | Zinc del arroz integral; proteína del pollo | A |
| PL-48 | Zinc y vitamina A de las lentejas rojas; carga glucémica baja para la zona grasa | A, B |
| PL-20 | Zinc de la ternera; vitamina A de la zanahoria | A |
| PL-21 | Biotina del huevo; vitamina C del calabacín | A |
| PL-32 | Zinc de la quinoa; vitamina C de las verduras | A |
| PL-34 | Vitamina A de las verduras; yodo del queso | A |
| PL-27 | Vitamina A de la zanahoria para la zona seca | A |
| PL-53 | Vitamina A y C de las verduras | A |
| PL-26 | Vitamina C del tomate; yodo del queso | A |
| PL-50 | Zinc de las lentejas; carga glucémica baja para la zona grasa | A, B |
| PL-28 | Biotina del huevo; vitamina C de los espárragos | A |

### Diferencias entre los menús

| Aspecto | Seca | Grasa | Mixta |
| --- | --- | --- | --- |
| Pescado azul | 4 (todos) | 0 | 1 |
| Pescado blanco/atún | 0 | 3 | 2 |
| Legumbres | 3 | 6 (refuerzo baja carga glucémica) | 2 |
| Carnes | 1 | 2 | 2 |
| Huevos | 4 | 1 | 3 |
| Frutos secos | 4 | 2 | 3 |
| Platos exclusivos | 11 | 11 | 10 |
| Énfasis | Omega-3, vitamina A, grasas saludables | Baja carga glucémica, zinc, legumbres | Equilibrio de ambos enfoques |

**Platos compartidos** (máximo 3 por par de tipos):

| Par | Platos compartidos | Total |
| --- | --- | --- |
| Seca ∩ Grasa | PL-01, PL-03, PL-07 (desayunos) | 3 |
| Seca ∩ Mixta | PL-02, PL-09 (desayunos), PL-27 (cena) | 3 |
| Grasa ∩ Mixta | PL-05, PL-06 (desayunos), PL-50 (cena) | 3 |
| Los tres | Ninguno | 0 |

### Ajustes para «sensible» (se suman al menú del tipo)

Los ajustes de sensible modifican los platos del menú del tipo que tenga la persona:

| Ajuste | Por qué | Nivel | Fuente |
| --- | --- | --- | --- |
| Si un plato lleva especias picantes, servirlo sin ellas | Desencadenante de rojeces en la rosácea | B (rosácea) / C (piel sensible) | Martínez Suárez y otros, 2016 |
| Dejar enfriar las bebidas calientes antes de tomarlas | Desencadenante de rojeces en la rosácea | B (rosácea) / C (piel sensible) | Martínez Suárez y otros, 2016 |
| Si algún alimento provoca rojeces, anotarlo y probarlo a limitarlo | Cada persona puede tener desencadenantes distintos | C | [CRITERIO PROPIO] |

### Cambios por hábito

Si una pregunta del test de hábitos tiene puntos (es decir, el hábito necesita mejorar), se muestra el cambio correspondiente debajo del menú:

| Pregunta | Desde | Cambio en el menú | Nivel |
| --- | --- | --- | --- |
| Q-H1 (tabaco) | ≥ 1 pto | Aumenta los alimentos ricos en vitamina C: más cítricos, pimiento, kiwi y fresas | A (declaración UE de vitamina C) y P |
| Q-H6 (fruta y verdura) | ≥ 1 pto | Añade una ración extra de verdura en la comida y en la cena | S (AESAN) y P |
| Q-H7 (azúcar) | ≥ 1 pto | Sustituye los postres dulces por fruta; cambia refrescos por agua | B y P |
| Q-H9 (agua) | ≥ 1 pto | Añade un vaso de agua en cada comida y entre horas | B y P |

## Registro de cambios

- 0.1 · 2026-12-18 · Primera versión. Reaprovecha los documentos 02, 03 y 05 y la base de conocimiento de piel seca del proyecto anterior, y añade el artículo de Martínez Suárez y otros (2016).
- 0.2 · 2026-12-18 · Se quita B-NORMAL (decisión D1). Confirmados la dieta por grupos (D4) y el aviso de alergias sin filtrar alimentos (D3).
- 0.3 · 2026-12-18 · Declaraciones de nivel A comprobadas en EUR-Lex. Fuentes de C-H2 (SCHEER, nivel B), C-H5 (Sanidad) y C-H6 (AESAN). C-H6 pasa de «cinco al día» a la cifra de AESAN. AV-INICIO avisa de que las recomendaciones pueden no ser exactas.
- 0.4 · 2026-12-18 · C-H1 menciona el vapeo (Q-H1 lo incluye).
- 0.5 · 2026-12-23 · Decisión D10: recomendaciones por tipo de piel (sección 8) y menú semanal con 35 platos (sección 9). Nuevo nivel P. «Tu semana» en la estructura del resultado.
- 0.6 · 2026-12-23 · Etapa 2: catálogo ampliado a 55 platos (20 nuevos). Menús rediseñados con máximo 3 platos compartidos por par de tipos. «Por qué para tu piel» por plato y tipo. Corregida fuente de omega-3 (AGUA-REV-2018 no es válida para omega-3; marcada como P pendiente de fuente).
