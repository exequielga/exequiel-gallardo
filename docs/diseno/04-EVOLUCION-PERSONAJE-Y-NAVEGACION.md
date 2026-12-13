# Aceptación específica EGA — personaje, marcha y línea temporal

## Casos obligatorios
| ID | Acción | Resultado esperado |
|---|---|---|
| EGA-01 | Seleccionar las cinco etapas sucesivamente | Cinco avatares diferenciados, mismo parecido, vestimenta progresiva, fechas correctas; retrato, fondo, objetos y año sincronizados |
| EGA-02 | Clic en suelo lejos del avatar | Trayecto continuo al punto válido, marcha por fotogramas, sin abrir diálogo |
| EGA-03 | Clic en punto de interés distante | La posición cambia de forma progresiva; el diálogo está cerrado hasta llegar al ancla; abre exactamente una vez |
| EGA-04 | Clic sobre monitor alto | El avatar llega al punto del suelo delante del monitor, no a la coordenada gráfica del marcador |
| EGA-05 | Elegir un segundo objeto durante marcha | Se cancela la acción anterior; solo se abre el segundo objeto |
| EGA-06 | Clic en suelo mientras se dirige a objeto | Cancela la apertura anterior y solo camina al nuevo destino |
| EGA-07 | Cambiar capítulo mientras camina | Cancela ruta y acción; no se abre diálogo de la etapa anterior |
| EGA-08 | Pulsar teclado durante ruta | Control manual interrumpe la orden; sin diálogo antiguo |
| EGA-09 | Objetivo tras un obstáculo | Ruta válida alrededor del obstáculo o punto transitable alternativo; nunca atraviesa muebles |
| EGA-10 | Clic en objeto ya cercano | Acción única sin paseo artificial |
| EGA-11 | Recorrido guiado y puerta | Se camina y llega antes de descubrir o cambiar de ambiente |
| EGA-12 | Desactivar movimiento o usar preferencia reducida | Acción accesible inmediata, sin animación obligatoria ni bloqueo |
| EGA-13 | Abrir escritorio 1366×768, 1440×900, 1920×1080 | Cinco hitos visibles sin desplazamiento inicial; sin solapes |
| EGA-14 | Desplazarse por proyectos, terminal y perfil | Barra temporal accesible y estado activo correcto, sin ocultar contenido |
| EGA-15 | Móvil 390×844 y 320×640 | Acceso a cinco hitos y controles táctiles sin solapes; selector compacto si es necesario |
| EGA-16 | Abrir modal / cerrar / cambiar capítulo | Foco modal correcto, retorno al disparador, sin acciones pendientes fantasma |
| EGA-17 | Descargar CV / abrir LinkedIn | Acceso inmediato sin jugar; PDF exacto suministrado |
| EGA-18 | Compilar e inspeccionar dist y archivos rastreados por Git | Ninguna fotografía privada ni carpeta referencias-privadas en dist o Git; marca EGA coherente |
| EGA-19 | Examinar atlas y ciclo de marcha por fotogramas | Pivote de pies estable, poses genuinamente distintas, sin flotación ni deformación de un único sprite |
| EGA-20 | Comparar cinco escenas | Composiciones y capas distintas, legibilidad, sombras coherentes, zonas transitables y arte original |

Para EGA-03, EGA-05 y EGA-07 registrar `solicitud`, `marcha`, `llegada`, `acción`, `cancelación` con identificador y capítulo; afirmar orden mediante pruebas y observar vídeo real. No contar una prueba de presencia de un archivo como prueba de animación. Conservar los tests previos, adaptándolos solo cuando cambie justificadamente la arquitectura. Añadir prueba de exclusión de archivos privados y auditoría de enlaces. Documentar resultados observados, fallos y limitaciones. El paquete entregado al desarrollador no afirma que estos veinte requisitos estén implementados.
