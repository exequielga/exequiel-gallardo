# EGA · Estabilidad del recorrido

Intervención local del 13 de diciembre de 2026 sobre `66c7014`. Se conserva el contenido de los cinco cargos, las 15 estaciones, las 17 fichas, la formación, el CV público y la identidad gráfica suministrada.

[Comparar las diez parejas de capturas](index.html) · [Ver el recorrido WebM](../pruebas/navegacion.webm) · [Consultar cambios](archivos.txt) · [Consultar la ejecución](ejecucion.txt)

## Diagnóstico y correcciones

En Chromium a 1366 × 768, la versión anterior combinaba coordenadas del puntero, interpolación, seguimiento del destino y transiciones CSS. El resultado era visible aun después de detener el mouse. Dos copias enmascaradas de la textura de fondo se movían con razones diferentes. La entrada de escena y el acercamiento al caminar alteraban la escala. La pulsación de los indicadores competía con la ilustración.

El motor ahora dibuja una sola base. El escenario, el fondo, el plano de luz, el lienzo ambiental y las estaciones comparten el encuadre. El giro de las hojas ocurre dentro del macetero. Los monitores, el tablero de coordinación, los lectores POS, la red, el mapa conceptual y las luces del ventanal usan coordenadas locales. Las señales son ilustrativas. Los cambios de etapa usan 300 ms de opacidad cancelable. La pausa también detiene el dibujo ambiental y deja todas las estaciones disponibles.

| Indicador | Base | Resultado |
|---|---:|---:|
| Cambio horizontal de `#back` entre el extremo izquierdo y el reposo final | 4,40 px | 0 px |
| Deriva entre los 200 y los 1.150 ms tras el último movimiento a la derecha en la base | Alrededor de 2,6 px | 0 px en los 950 ms de reposo |
| Mutaciones de estilo en el conjunto de escena y fondos | 168–171 durante la secuencia original | 0 incluso al agregar círculos y diagonales |
| Escala durante la marcha | 1,01369 a 1,01408 a los 250 ms | Sin escala aplicada al escenario |
| Retornos explícitos al inicio al cargar una etapa en y = 0 | 2 | 0 |

[Traza previa](antes.json) · [Coordenadas y transformaciones finales](mediciones.json)

El registro previo distingue dos llamadas de inicio al cargar cada etapa y un desplazamiento de la propia prueba a 40 px. Las dos primeras se ejecutaban antes de pulsar el objeto. Una procedía del cambio de etapa y otra del fotograma posterior a la carga. La lista y la guía también forzaban un retorno. Ahora se revela el plano de marcha solo si hace falta. Una estación visible conserva la posición, la lista recupera su desplazamiento al cerrar y el historial recuerda la posición de salida. En 640 × 360 y 844 × 390 se comprobó adicionalmente que el botón para ver la zona dejaba los pies por encima de la barra.

La distancia recorrida sigue una curva de aceleración, velocidad constante y frenado. El ciclo de piernas se vincula a la distancia. Cada solicitud tiene un identificador y se consume antes de abrir la ficha. La sombra y el reflejo se proyectan desde la suela. Los cambios de tono son específicos por sala y conservan los atlas y el traje de la última etapa. Los pasos se sintetizan localmente solo al activar el audio.

La revisión visual detectó que una regla anterior para etiquetas secundarias ocultaba también los nuevos botones con nombre accesible. La corrección mantiene las etiquetas profesionales a la vista. Axe identificó después que «Prueba SEP» no coincidía con el inicio del nombre accesible. Ahora el nombre empieza por el texto que se ve. La [revisión adicional](etiquetas.json) evaluó axe y los rectángulos de las etiquetas en cinco salas a 1366, 1280, 768, 390 y 320 px de ancho.

## Pruebas individuales

[Estabilidad](../../scripts/estabilidad.mjs) registra por fotograma los rectángulos, `transform`, `translate`, `scale` y `rotate` antes, durante y después del cursor. También cuenta mutaciones de estilo, compara el lienzo y escucha los eventos de navegación y audio. El personaje se incluye en reposo y se mide por separado al moverse. La última ejecución registró 1.446 muestras de geometría. La comprobación exacta del encuadre se ejecuta a 1366 × 768. Los demás tamaños se comprueban en las suites de geometría, navegación y tacto.

| Prueba | Resultado | Evidencia y criterio comprobado |
|---|---|---|
| EST-01 | Pasa | [Portada](despues-0.png) con variación máxima de 0 px. |
| EST-02 | Pasa | [IIE](despues-1.png), [Ingresa](despues-2.png), [Consultoría](despues-3.png), [Servel](despues-4.png) y [MOP](despues-5.png) con 0 px en cada sala. |
| EST-03 | Pasa | Dos vueltas, diagonales y paso sobre cada botón. Sin diferencias de geometría ni transformación en `stable[].cursor`. |
| EST-04 | Pasa | Rectángulos coincidentes y una sola imagen de base. Las capas recortadas ya no existen. |
| EST-05 | Pasa | `residual` registra 0 px de deriva durante 950 ms de reposo por escena. |
| EST-06 | Pasa | `walk` compara el encuadre hasta la llegada. El ensayo de cadencia confirma el mismo punto de apoyo a los 500 ms y al final. |
| EST-07 | Pasa | [Eventos](../pruebas/traza-ega.json) con solicitud, marcha, llegada y una acción posterior. |
| EST-08 | Pasa | La segunda orden cancela el primer identificador. Se comprueban también suelo, etapa y teclado. |
| EST-09 | Pasa | [80 poses](../pruebas/poses.png), [84 posiciones](../pruebas/pies.json) y menos de 1 px de diferencia entre suela, centro de sombra e inicio del reflejo en las seis llegadas. |
| EST-10 | Pasa | Flechas, letras, interacción cercana, Tab y Escape en [navegación](../pruebas/ega.json) y [continuidad](../pruebas/continuidad.json). |
| EST-11 | Pasa | Toque en estaciones, cierre, guía y menú con Playwright. [Panel estrecho](panel-320.png). |
| EST-12 | Pasa | [Guía completa](../pruebas/informe.json), pausa, retroceso, avance y entrada desde el mapa. |
| EST-13 | Pasa | Al cambiar de etapa, cero o una corrección de posición según el origen. Cambios rápidos y navegación del historial en [etapas](../calidad/etapas.json). |
| EST-14 | Pasa | Encabezado, fechas, cargo, texto, enlace, EGA y estaciones por encima de la barra en la matriz de etapas. |
| EST-15 | Pasa | Cambios desde arriba, media lectura, final y enlaces del perfil. Se restaura la posición al volver y al cerrar desde la lista. |
| EST-16 | Pasa | Coordenadas idénticas al pasar el cursor, seleccionar, llegar y cerrar. [Etiquetas](etiquetas.json) sin intersecciones detectadas. |
| EST-17 | Pasa | Nombre accesible, foco, selección inicial, marcha, interacción y visita. La marca explorada conserva su espacio. |
| EST-18 | Pasa | Cambian los píxeles del lienzo de cada una de las seis escenas mientras permanece fijo el fondo. |
| EST-19 | Pasa | Lienzo idéntico tras 450 ms en pausa. Guía y cierre operativos. |
| EST-20 | Pasa | Preferencia reducida desde la carga y al cambiarla en ejecución. La estación se abre sin trasladar a EGA. |
| EST-21 | Pasa | [Ficha](despues-dialogo.png) con foco inicial en cierre, barra visible al recorrer el contenido, Escape y retorno a estación, lista o guía. |
| EST-22 | Pasa | Silencio al entrar y al recargar después de activar audio. Sin fuente musical iniciada tras la recarga. |
| EST-23 | Pasa | [Audio](../calidad/verificacion.json) y `audio` en las mediciones. Activación, volumen, pasos, silenciamiento y rechazo del navegador. |
| EST-24 | Pasa | Se cuenta una sola fuente de búfer tras silenciar y volver a activar. |
| EST-25 | Pasa | Visibilidad simulada en Chromium. Audio suspendido, lienzo inmóvil, orden cancelada y reanudación sin acción tardía. |
| EST-26 | Pasa | [1920 × 1080](despues-1920.png), [1440 × 900](despues-1440.png), [1366 × 768](despues-1366.png), [1280 × 720](despues-1280.png), [768 × 1024](despues-768.png), [390 × 844](despues-390.png) y [320 × 640](despues-320.png). Sin desbordamiento lateral detectado. |
| EST-27 | Pasa | [Navegador](../pruebas/informe.json), anclas y archivos internos. Los [siete proyectos externos](enlaces.txt) respondieron HTTP 200. El simulador de obras requirió ampliar la espera tras superar 12 segundos. |
| EST-28 | Pasa | 17 casos, diez filtros, formación, notas de intereses, terminal, contacto, copia de correo y descarga del PDF. [Lectura sin JavaScript](../pruebas/continuidad.json). |
| EST-29 | Pasa | [Privacidad](privacidad.json). Se compararon localmente 17 entradas reservadas por SHA-256. Las únicas coincidencias son el CV autorizado en `public` y `dist`. Se revisaron índice, nombres y extensiones. |
| EST-30 | Pasa localmente | Compilación estática de 121 archivos. Se compararon por HTTP los bytes del PDF y las 20 páginas HTML, incluida la de error. Se probó además una ruta inexistente. [Configuración de Pages](../../README.md). |

## Ejecución y cobertura

Con Node.js 22.17.0 y Chromium 159.0.8154.6 se ejecutaron los siete comandos solicitados. La ejecución integral volvió a compilar y repitió las suites de aplicación sobre el ajuste final de las etiquetas. Los problemas transitorios detectados y resueltos incluyeron una referencia al suelo al usar la puerta, la lectura de una ruta eliminada de Git y la clasificación de la ilustración pública `social.jpg`. La prueba de privacidad compara esa ilustración con su original público y lee los objetos de Git además de las copias de trabajo.

| Comando | Comprobación final |
|---|---|
| `npm run build` | Compilación en `dist/` con 8.367.132 bytes. |
| `npm test` | 15 pruebas superadas. Datos, anclas, rutas, obstáculos, servidor local y privacidad. |
| `npm run test:browser` | 15 ejercicios, 17 rutas de caso, siete vistas sin infracciones de axe detectadas y descarga del CV. |
| `npm run test:ega` | Llegada, interrupciones, guía, control manual y registro de vídeo. |
| `npm run test:pies` | 80 poses únicas y 84 comprobaciones de extremos en navegador, sin fallos. |
| `npm run test:calidad` | 168 verificaciones de etapa en Chromium. [Firefox y WebKit](../calidad/motores.json) cubren seis tamaños cada uno en el recorrido de contacto a MOP. |
| `npm run test:integral` | Todas las anteriores y las comprobaciones de vídeo, continuidad, contraste, estabilidad y cadencia. |

Las pruebas adicionales se reproducen con `npm run test:estabilidad`, `node scripts/confort.mjs` y `node scripts/enlaces.mjs`. Solo la última consulta las páginas externas. Las comprobaciones de estabilidad y los ejemplos de diagnóstico usan una vista previa efímera de la compilación local. [Pantallas horizontales](horizontal.json) · [Contraste de la muestra de portada](../pruebas/contraste.json) · [Detalles de implementación](../TECNICA.md)

## Rendimiento

La comparación usa los informes conservados de la versión base y una nueva ejecución de Lighthouse 12.8.2 en modo móvil simulado. La variación de una sola ejecución puede depender del equipo y de la carga concurrente. El indicador directo de la mejora de cámara es la eliminación de escrituras y del cambio de geometría.

| Métrica | Portada anterior | Portada actual | Perfil anterior | Perfil actual |
|---|---:|---:|---:|---:|
| Rendimiento sobre 100 | 98 | 98 | 99 | 99 |
| Accesibilidad sobre 100 | 100 | 100 | 100 | 100 |
| LCP en ms | 2.263 | 2.262 | 1.735 | 1.735 |
| Tiempo total de bloqueo en ms | 8 | 11 | 0 | 0 |
| CLS | 0,00031 | 0,00221 | 0 | 0 |

La portada registró un aumento pequeño del CLS y del tiempo de bloqueo inicial. Una observación adicional a 412 × 823 reprodujo el CLS sobre los controles y la pista a los 84 ms de carga, antes de mover el puntero. Conviene distinguir esa variación inicial del desplazamiento atribuible al cursor, que fue de 0 px. La cadencia observada durante cuatro segundos de movimiento se mantuvo en unos 60 Hz en 1440 × 900 y 390 × 844 emulado.

[Inicio anterior](antes-lighthouse.json) · [Inicio actual](../pruebas/lighthouse-inicio.json) · [Perfil anterior](antes-perfil.json) · [Perfil actual](../pruebas/lighthouse-perfil.json) · [Frecuencia anterior](antes-cuadros.json) · [Frecuencia actual](../pruebas/cuadros.json)

El ensayo independiente de pasos temporales simula 30, 60, 120 y 144 Hz sobre el módulo de navegación cargado en Chromium. A los 500 ms de camino a Biblioteca el punto de apoyo coincidió en (59,97 %, 88,7325 %). Los cuatro recorridos terminaron en (82 %, 86 %), entre 1.133,3 y 1.138,9 ms. Los últimos pasos disminuyeron en longitud. En [60 cambios de sala](ciclos.json), las muestras tras recolectar basura conservaron 84 escuchas de eventos y 370 nodos. El uso de memoria JavaScript pasó de 2.433.304 a 2.440.612 bytes entre los cambios 10 y 60. Esa muestra excluye la memoria de la GPU y no permite descartar fugas de larga duración.

## Alcance y límites

- El tacto, las dimensiones y la ocultación de la pestaña se ensayaron en navegadores de escritorio. Falta validación en equipos físicos, con lectores de pantalla y con personas sensibles al movimiento.
- La marcha lateral conserva ocho dibujos. Los ajustes breves en profundidad usan las poses frontal y posterior disponibles. El control de apoyo y colisiones es bidimensional. La medición de suelas y la revisión de vídeo no certifican la ausencia de cualquier deslizamiento subpíxel entre dibujos.
- Las respuestas externas corresponden a las páginas de entrada de los siete proyectos. No se inició sesión, se enviaron formularios ni se comprobó el funcionamiento interno de esos servicios.
- La publicación se validó mediante la salida estática y el servidor local. No se hicieron cambios remotos, push ni despliegues. La [discrepancia curricular documentada](../FUENTES.md) se mantiene sin alterar los antecedentes.
