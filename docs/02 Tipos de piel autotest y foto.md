# 02 Tipos de piel, autotest y foto

Versión 0.4 · 2026-12-20 · @PANDAHUANO · Depende de: 00 v0.4, 01 v0.2

Descripción de cada tipo, autotest y análisis de la foto. Única fuente de los IDs Q-AT (autotest) y F-* (foto).

## 1. Qué hay que saber antes

- La clasificación habitual distingue cinco tipos: seca, grasa, normal, mixta y sensible ([Cleveland Clinic](https://health.clevelandclinic.org/understanding-skin-types), fuente no europea).
- En el sistema de Baumann la mixta no se considera un tipo real, y hay personas que alternan entre seca y grasa según la estación ([J Cosmet Sci](https://library.scconline.org/v075n05/86), fuente no europea).
- Las escalas de tipo de piel autodeclaradas están poco estandarizadas ([revisión de 2023](https://www.mdpi.com/2079-9284/10/1/14)).
- No se ha localizado ninguna fuente que relacione una dieta concreta con cada tipo de piel. Lo que existe son estudios de dieta y problemas concretos, como el acné (documento 04).

Consecuencia: el tipo es siempre una **estimación orientativa** y la persona puede cambiarlo.

## 2. Tipos y combinaciones

Un tipo base y, aparte, la marca «sensible», que se combina con cualquier tipo base: seca y sensible, grasa y sensible, mixta y sensible. El tipo «normal» queda fuera (decisión D1).

| ID | Tipo | Descripción para la web (borrador) | Fuente |
| --- | --- | --- | --- |
| T-SECA | Seca | Tu piel produce poco sebo. Puede notarse tirante, áspera, con descamación o con picor, sobre todo después de lavarla o con frío | [UAB](https://www.uab.edu/news/news-you-can-use/how-to-approach-skin-care-according-to-your-skin-type) (no europea) |
| T-GRASA | Grasa | Tu piel produce más sebo: brilla a las pocas horas de lavarla y tiene más tendencia a granos y poros visibles | UAB |
| T-MIXTA | Mixta | Brillo en la frente, la nariz y la barbilla (la «zona T») y mejillas normales o secas. Puede cambiar según la época del año | UAB; Baumann |
| T-SENSIBLE | Sensible (se suma al tipo) | Reacciona con facilidad: rojeces, escozor o picor ante productos, cambios de temperatura u otros estímulos [PENDIENTE: contrastar la descripción con la fuente o con la AEDV] | Cleveland Clinic |

Cada descripción termina con el mismo aviso: «Si tienes rojeces que no se van, granos dolorosos o lesiones que cambian, consulta a un profesional» (documento 04, AV-ALARMA).

## 3. Autotest

Pide hacerlo con la cara lavada y sin productos, una hora después. Todas las preguntas son de criterio propio a partir de las descripciones del apartado 2 [CRITERIO PROPIO].

| ID | Pregunta | Respuestas y tipo al que suman |
| --- | --- | --- |
| Q-AT1 | Una hora después de lavarte la cara, sin ponerte nada, ¿cómo la notas? | Tirante o áspera → seca · Bien, sin tirantez ni brillo → no suma · Brillo en frente, nariz y barbilla → mixta · Brillo en toda la cara → grasa |
| Q-AT2 | A mediodía, ¿te brilla la cara? | Nunca → seca · Un poco, sin molestar → no suma · Solo en la zona T → mixta · En toda la cara → grasa |
| Q-AT3 | ¿Se te descama o se te pela la piel? | A menudo → seca · Solo en las mejillas → mixta · Casi nunca → grasa (medio punto) |
| Q-AT4 | ¿Cómo ves tus poros? | Casi no se ven → seca (medio punto) · Visibles en nariz y frente → mixta · Visibles en toda la cara → grasa |
| Q-AT5 | ¿Te salen rojeces, escozor o picor con productos, frío o calor, comida picante o alcohol? | A menudo → marca «sensible» · A veces → no marca, pero se muestra la descripción de sensible como «puede interesarte» · Nunca → no marca |
| Q-AT6 | ¿Te salen granos con frecuencia? | Sí → marca «granos» · No → no marca. No suma tipo: activa el bloque de acné en pieles grasas y mixtas (documento 04). Si la persona elige su tipo directamente, sin autotest, no hay marca «granos» [CRITERIO PROPIO] |

**Cálculo:** gana el tipo con más puntos (Q-AT1 a Q-AT4).

- Empate entre seca y grasa → mixta.
- Cualquier otro empate entre dos tipos → se muestran los dos y la persona elige.
- Empate a tres → se muestran los tres y la persona elige, como en D9.
- Menos de 2 puntos en total (respuestas «sin tirantez ni brillo») → no se fuerza un tipo: se muestran los tres con su descripción y la persona elige el que más se le parezca (decisión D9).

[CRITERIO PROPIO: reglas de cálculo y de empate.]

## 4. Foto

### 4.1 Qué hace y qué no

- **Hace:** estimar dos cosas visibles en una foto de móvil: el **brillo** (grasa) por zonas y el **enrojecimiento** (posible sensibilidad).
- **No hace:** detectar sequedad. Una foto de móvil no tiene resolución para ver descamación de forma fiable. Por eso, tras la foto se preguntan Q-AT1 y Q-AT3.
- **No usa inteligencia artificial**, ni librerías de reconocimiento facial, ni servidor. La foto no se envía ni se guarda (documento 05).

### 4.2 Pasos

| ID | Paso | Detalle |
| --- | --- | --- |
| F-1 | Instrucciones | Cara lavada una hora antes y sin maquillaje, luz natural de frente, sin flash, pelo apartado de la frente |
| F-2 | Captura | Cámara frontal con un óvalo de guía en pantalla, o subir una foto. Si no hay cámara o se deniega el permiso, solo subir foto |
| F-3 | Calidad | Se rechaza si está muy oscura, quemada (muchos píxeles blancos) o si la cara no ocupa el óvalo. Mensaje: «La foto no sirve, prueba con más luz o haz el autotest» |
| F-4 | Zonas | Cinco zonas fijas, colocadas respecto al óvalo: frente, nariz, barbilla (zona T) y las dos mejillas |
| F-5 | Brillo | En cada zona, porcentaje de píxeles con brillo muy alto y poco color (reflejo de grasa) |
| F-6 | Enrojecimiento | Diferencia de tono rojo entre las mejillas y la frente de la misma foto, para no depender del tono de piel ni de la luz |
| F-7 | Preguntas | Q-AT1 y Q-AT3, para la sequedad |
| F-8 | Resultado | Brillo alto en zona T y bajo en mejillas → mixta. Brillo alto en todas → grasa. Brillo bajo en todas → seca si F-7 lo confirma; si no, se aplica la misma regla de «menos de 2 puntos» del autotest. Enrojecimiento alto → propone «sensible». Siempre con «Es una estimación. ¿Es tu piel?» |

Umbrales de F-3, F-5, F-6 y F-8: [PENDIENTE: calibrar con fotos reales en distintas luces y tonos de piel].

### 4.3 Límites que la web debe decir

- La luz, la cámara, el filtro del móvil y la hora del día cambian el resultado.
- Detectar enrojecimiento es menos fiable en pieles oscuras. Comparar con la frente lo reduce, pero no lo elimina [CRITERIO PROPIO: sin fuente].
- Si el resultado no es claro, se manda al autotest (decisión D2).

## Registro de cambios

- 0.1 · 2026-12-18 · Primera versión. Descripciones tomadas del documento 05 del proyecto anterior, con sus fuentes.
- 0.2 · 2026-12-18 · Sin tipo «normal» (decisión D1): se quitan T-NORMAL y sus puntos del autotest, y se añade la regla para quien no encaja en ningún tipo.
- 0.3 · 2026-12-18 · Confirmadas la regla sin tipo (D9) y la foto dudosa al autotest (D2).
- 0.4 · 2026-12-20 · Regla del empate a tres. Sin autotest no hay marca «granos».
