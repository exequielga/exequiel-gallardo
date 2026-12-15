# Arquitectura, recursos y mantenimiento

La [última auditoría](calidad/INFORME-FINAL-V12.md) recoge las mediciones de la versión actual. Las nuevas hojas y láminas se documentan en [Inventario](calidad/INVENTARIO-RECURSOS.md).

## Construcción y lectura

Node.js 22 compila la portada, el perfil, diecisiete rutas de caso y la página 404. El generador incluye en la portada los estilos locales para evitar peticiones bloqueantes y precarga el recorte móvil solo en su rango. El perfil y las fichas tienen HTML completo. El filtro de proyectos se activa por JavaScript y conserva los diecisiete enlaces cuando está inactivo. Ninguna ficha necesita el motor de escenas. La configuración de Pages está en el [README](../README.md).

Se mantiene JavaScript modular nativo, HTML, CSS y Canvas 2D. Las escenas tienen una única franja de navegación y los botones, vínculos y diálogos requieren foco y lectura nativos. Esta estructura permite servir los contenidos desde archivos estáticos. La compilación usa únicamente módulos de Node. Las herramientas de preparación de arte y pruebas están fijadas en el lockfile.

| Fuente | Responsabilidad |
|---|---|
| `src/original-data.js` | Cargos, períodos, formación, certificaciones y antecedentes de casos. |
| `src/profile.js` | Selección curricular, descripción, diecisiete fichas y cuatro destacados. |
| `src/mundo.js` | Quince estaciones que conservan las claves del progreso de la base. Relaciona cada estación con el caso y el período del cargo. |
| `src/layout.js`, `home.js`, `rail.js`, `reading.js` | HTML semántico, acceso ejecutivo, mapa temporal, diagramas y galería. |
| `scripts/build.mjs` | Copia recursos y módulos, excluye recortes de colegas obsoletos y genera `dist/data.js` para las vistas dinámicas. |
| `src/web/app.js`, `map.js`, `progress.js`, `profile-map.js` | Estado de guía, foco, descubrimientos y conexiones entre etapas, cargos, siete competencias y proyectos. |
| `src/web/engine.js`, `effects.js` | Encuadre fijo, ciclo de dibujo, luces y señales de pantalla. |
| `src/web/scenes.js`, `routes.js`, `navigation.js` | Coordenadas, restricciones del suelo, órdenes, marcha y cancelación. |
| `src/web/demos.js`, `terminal.js` y `audio.js` | Ejercicios, comandos locales y música con efectos sintetizados en `partitura.js`. |

## Lectura y movimiento en V12

`home.js` coloca el artículo profesional antes del teatro. `etapa.css` reserva dos columnas desde 971 px y una columna en pantallas estrechas. `nav.js` mide la barra al redimensionar y al cambiar de estado. La altura del escenario se adapta al espacio disponible sin cortar el artículo. La lista de estaciones permanece después. `etapas.mjs` contrasta el párrafo con el cuerpo de la experiencia al entrar y tras estabilizarse. Mide el enlace antes de interactuar.

`evidencias.js` declara el origen de cada vista. `reading.js` genera los enlaces nativos y `profile-map.js` mejora la consulta con un diálogo. `motion.js` comparte el estado de pausa mediante almacenamiento de sesión. `paisajes.js` coordina los dos lienzos con áreas de recorte y un reloj común. `cielo.js` comparte el dibujo de aves y nubes con `effects.js`. Las animaciones no intervienen en la colocación del texto ni en las coordenadas de navegación.

## Escenas y entradas

Las composiciones panorámicas son 2 a 1. La capa de efectos trabaja en 960 × 480 y el plano transitable usa porcentajes. El personaje ocupa de 40 a 43 % de la altura virtual antes del margen interno. Los controles se separan del plano inferior. El encuadre es fijo. Todos los elementos se posicionan con respecto al mismo rectángulo de mundo, incluido el recorte móvil de portada. El puntero solo interviene al elegir el suelo o un control. Pausa y movimiento reducido permiten abrir una estación en el acto y dejan a EGA donde estaba.

La ilustración base de cada escena incluye perspectiva, mobiliario y reflejos del ambiente. Un único fondo evita costuras entre planos. La vegetación gira en su propia base, los colegas cambian de fotograma y el lienzo actualiza las luces de los equipos. La sombra, el reflejo de EGA, los indicadores y el texto se componen por separado. El cambio de ambiente interpola la opacidad del fondo entre 0,78 y 1 durante 300 ms. El motor descarta cargas tardías y cancela la transición anterior. No se dispone de geometría tridimensional ni de una imagen independiente por mueble. El mundo deja de dibujarse fuera de pantalla. El cambio de capítulo reemplaza los elementos y referencias del anterior.

El suelo está limitado por intervalos de mobiliario y por los pies de cada interlocutor. El ancla de cada objeto se deriva de su abscisa, desplazamiento y suelo transitable. El algoritmo prueba el segmento directo, considera pasos junto a las esquinas, descarta tramos innecesarios y reserva una vía delantera. La colisión corresponde al apoyo, de modo que dos siluetas pueden cruzarse a profundidades diferentes. La distancia se calcula a partir del tiempo transcurrido, con aceleración y frenado de hasta 180 ms. Cada fotograma consume la distancia disponible incluso al atravesar varios segmentos. Un intervalo individual se limita a 100 ms para evitar saltos tras un bloqueo. La marcha sigue el refresco del dispositivo. En reposo se solicita un fotograma al cabo de 72 ms y el lienzo ambiental se repinta si han pasado al menos 80 ms. Al suspenderse la escena se cancela la tarea pendiente y se reinicia el reloj de referencia.

Una orden tiene identificador, capítulo, nombre, ancla, ruta y acción. Al llegar, la orden se consume antes de abrir contenido. El evento local `ega:nav` expone solicitud, marcha, llegada, acción y cancelación. Un objeto cercano omite el paseo. Suelo, otra orden, Escape, movimiento manual, pausa, salida o cambio de capítulo invalidan acciones pendientes. La guía comparte las mismas rutas que la exploración libre. La selección de época en la barra es directa. La barra reserva espacio inferior en el documento y en el desplazamiento al foco. Los diálogos son modales y se cierran con Escape. Se guarda el desplazamiento antes de entrar desde la lista de estaciones y al salir de una etapa. La restauración usa `history.state` y foco con `preventScroll`. Se revela el suelo cuando queda oculto. La barra de cierre permanece accesible al recorrer una ficha larga.

Los botones de estación muestran disponibilidad, foco y estado de exploración. `data-travel` diferencia la selección, la marcha y la llegada. `data-interacting` dura hasta el cierre. El texto accesible y la marca de visita mantienen la geometría de la etiqueta. Las fichas consultan los datos de `projects` compartidos con el perfil.

El progreso usa `eg-trayectoria-v1` por origen y recupera claves de `eg-v10-descubrimientos`. Se conservan identificadores históricos, incluso cuando el ejemplo de una estación cambió. Si se bloquea el almacenamiento, continúa en memoria. La terminal escribe texto y limita el historial mostrado. La búsqueda documental es literal y local. El sonido se sintetiza con Web Audio cuando el visitante lo activa. La partitura original usa un único búfer reutilizable. El cambio de ambiente ajusta el filtro durante la reproducción. Los pasos se crean en `audio.js` con un oscilador de 90 ms en dos puntos del ciclo, separados al menos 160 ms. La página inicia en silencio y suspende el contexto al ocultarse. Sin telemetría ni llamadas a instituciones durante los ejercicios.

## Inventario y procedencia

Los siete [maestros individuales](calidad/INVENTARIO-RECURSOS.md) se componen en local con SVG y Sharp. Los PNG de base anteriores se crearon para este proyecto mediante la herramienta integrada de generación de imágenes. Se incluyen los [textos de generación](../arte/prompts.json). Se empleó Sharp para aislar, alinear, convertir y empaquetar recursos. No se atribuye licencia abierta ni exclusividad sobre esas ilustraciones. Los edificios y equipos son interpretaciones. Las seis fotografías se examinaron localmente. Para orientar el dibujo se describieron cabello, barba, lentes, silueta y vestuario, sin enviar fotografías. En etapas intermedias se empleó como referencia la primera hoja ilustrada. El aspecto histórico es interpretativo.

| Original de trabajo | Distribución y uso |
|---|---|
| inicio, ufro, ingresa, taller, chile y mop, 1774 × 887 | WebP de 1728 × 864, 900 × 450 y 520 × 260. Los nombres públicos estudio y servel corresponden a taller y chile. La portada tiene además un recorte móvil de 500 × 450. |
| actual1 a actual5, 1254 × 1254 | Cinco atlas WebP de 1200 × 1200, cinco vistas iniciales de 300 × 300 y retratos de diálogo de 104 × 104. |
| equipo, 1254 × 1254 | Atlas de cuatro personajes secundarios y cuatro gestos por personaje. La consultora con tableta aparece en dos ambientes. |
| iconos, 2172 × 724 y plantas, 1536 × 1024 | Cinco iconos de 96 × 96 y vegetación de 330 × 330. |
| estudio, servel y colegas | Originales anteriores conservados para comparación. Las imágenes de referencia de diseño y los descartes no forman parte de la aplicación. |
| Monograma y circuito | SVG de creación propia, sello del navegador, dos variantes de la marca, mapa de competencias. |
| CV público | PDF de dos páginas suministrado sin modificaciones. Se fuerza el tratamiento binario en Git. |
| Fontsource | Space Grotesk variable, IBM Plex Sans 400 y 600, IBM Plex Mono 500 y Silkscreen 400. Subconjuntos latinos WOFF2 bajo SIL Open Font License 1.1, con textos de licencia en `public/fonts/`. |

## Control de las poses

`scripts/avatars.mjs` aísla por conectividad el cuerpo de cada celda, registra la cabeza, conserva las proporciones y alinea las suelas. Cada celda mide 300 × 300. El origen común está en (150, 290), justo bajo la fila 289. Se deja un margen inferior de 10 píxeles. El cuerpo se ancla al 96,6667 % de su altura, el reflejo se proyecta desde la base y la sombra se dibuja aparte. La etiqueta EGA se mantiene legible al cambiar de lado.

Las poses 0–7 se alternan cada 3,125 puntos porcentuales de ancho recorrido. Las 8–11 cubren reposo, 12 y 13 muestran frente y espalda, 14 señala y 15 consulta una tableta. Frenado, orientación e interacción reutilizan estas poses. La marcha lateral se refleja. Los pequeños ajustes exclusivos de profundidad usan orientación frontal o posterior y carecen de un ciclo de marcha propio. El [manifiesto](../public/assets/ega/poses.json) registra celda, límites opacos, orientación, duración o distancia, y secuencias. La [prueba de pies](../scripts/pies.mjs) vuelve a medir los WebP compilados y proyecta la extensión lateral máxima de las poses en cada borde.
