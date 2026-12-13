# Dirección artística y composición

## Identidad

Nombre visible: **Exequiel Gallardo Avila**. Monograma EG discreto. Descriptor: «Ingeniería y liderazgo tecnológico». Propuesta: «Tecnología con visión estratégica y capacidad de ejecución». No usar eslóganes comerciales repetidos, títulos de versiones ni marcas ficticias en la interfaz.

La identidad es la de un ingeniero sénior con experiencia técnica y de gestión. Debe combinar sofisticación editorial y nostalgia informática intencional. La influencia Matrix es localizada: CRT, reflejos y comandos en verde fósforo. No lluvia de código de fondo, estética hacker, verde dominante ni saturación indiscriminada.

| Token | Color | Uso |
|---|---|---|
| Grafito | #101216 | Base y lectura sobre ambientes |
| Acero | #252B33 | Carcasas y controles |
| Marfil | #F2F0E9 | Texto principal |
| Titanio | #A5ADB6 | Texto secundario sobre oscuro (verificar contraste) |
| Esmeralda | #80D9A1 | Selección, puntos de interés, terminal |
| Ámbar | #D6B47C | Acento ambiental o temporal |

Mantener áreas de descanso neutras y escenarios con paletas diferenciadas. Comprobar contraste WCAG 2.2 AA; no depender del color para indicar estado. Usar títulos Space Grotesk, IBM Plex Sans, IBM Plex Mono y Silkscreen para microetiquetas retro, o alternativas justificadas. Añadir licencias para fuentes redistribuidas.

## Composición de portada

- Encabezado compacto con nombre, Trayectoria, Proyectos, Formación, Contacto, CV. No crear barras redundantes.
- Escena panorámica integrada: arquitectura con profundidad, zona tranquila para texto, área protagonista para avatar y objetos. Fondo con capas, iluminación natural y monitores activos.
- Nombre en 1–2 líneas en escritorio (no se debe cortar); descriptor y presentación de 2–3 líneas. Mostrar experiencia declarada (16+ años), ocho años en dirección TI, sistemas críticos y certificación ISO 27001 sin exagerar.
- Botones principales: «Explorar mi trayectoria» y «Ver perfil ejecutivo». CV y contacto siempre a mano. Los elementos interactivos tienen nombre y respuesta visual.
- Línea temporal navegable con cinco épocas. Seleccionar una época altera escenario, información y objeto destacado. Si es apropiado, escena inicial en etapa actual.
- A 390 px, nombre, descriptor y acciones inmediatas; escena con encuadre propio y controles accesibles después, sin títulos minúsculos ni texto sobre detalles de alta frecuencia.
- El perfil ejecutivo alterna composiciones editoriales claras y oscuras cuando aporte legibilidad. Los casos se muestran como proyectos y no como ocho tarjetas idénticas sin imágenes.

## Estándar de producción de arte

Usar un sistema de escala consistente (por ejemplo, resolución interna 640×360 o 960×540 con escalado controlado; decidir tras pruebas reales). Definir la línea de suelo y los límites de movimiento por escena. A modo de objetivo, el personaje en escena explorable debería ocupar 25–40% de la altura visible si la perspectiva lo permite; el tamaño de portada debe adaptarse a la composición. Nunca colocarlo sobre escritorios ni recortarlo por la cintura. Definir origen de sprite en los pies, caja de colisión y anclaje de sombras. Las animaciones de marcha requieren fotogramas propios, no transformaciones de una imagen estática. Probar giros a izquierda/derecha y salida/entrada de escenas.

Crear 6 fondos diferenciados, máscaras de iluminación y elementos interactivos separados. Para cada recurso anotar autor/procedencia, dimensiones, resolución base, licencia y uso. Evitar texto incrustado en arte, marcas institucionales no autorizadas y reproducir recursos de juegos comerciales. No distribuir imágenes obtenidas de terceros sin licencia. Los monitores muestran datos ficticios, gráficos o líneas de código conceptuales, no información real.

## Referencias incluidas y cómo usarlas

- `referencias/01-concepto-portada.png`: composición generada como referencia de intención. NO es una captura funcional, contiene texto rasterizado y puede tener errores de rotulación. No incorporarla como fondo completo ni copiarla al pie de la letra.
- `referencias/02-atlas-ambientacion.png`: atlas conceptual generado con seis ambientes; referencia de materialidad, color, detalle y profundidad. Producir escenas independientes de mayor resolución útil, no limitarse a ampliar los recortes existentes.
- `referencias/03-personaje-anterior.png`: origen visual del avatar V10. Referencia de lo que debe reemplazarse con sprites coherentes, no un retrato real.
- `referencias/04-v9-no-repetir.webp`: captura de la propuesta rechazada por el usuario; no repetir habitaciones geométricas, personaje diminuto y verde uniforme.
- `../capturas/`: capturas reales de la V10, base que el usuario consideró mejor pero todavía insuficiente en creatividad y refinamiento.

Referencias externas de principios: https://www.conchetufight.cl/ (personalidad y exploración), https://bruno-simon.com/ (exploración), https://elementor.com/blog/best-web-developer-portfolio-examples/ (variedad de enfoques). No asumir permiso para reutilizar sus recursos.
