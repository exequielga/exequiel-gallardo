> Antecedente de la revisión 52a49ba. Las mediciones y trazas en docs/pruebas se regeneran con cada ejecución. Consulta el [informe vigente](calidad/INFORME-FINAL.md) y su [matriz de 42 criterios](calidad/MATRIZ-ACEPTACION.md).

# EGA · Informe de aceptación del 13 de diciembre de 2026

El sitio se compiló en Windows con Node.js 22.17.0. Se sirvió `dist/` por HTTP en 127.0.0.1. Se usaron Playwright, Chromium 159.0.8154.6 sin ventana, axe-core y Lighthouse 12.8.2. Las comprobaciones incluyen navegación con animaciones activas, emulación táctil y preferencia de movimiento reducido.

[Auditoría inicial](AUDITORIA-MAESTRA.md) · [Capturas](pruebas/) · [Pruebas de navegador](pruebas/informe.json) · [Órdenes](pruebas/traza-ega.json) · [Grabación WebM](pruebas/navegacion.webm) · [Fotogramas reales](pruebas/video-cuadros.png) · [Continuidad](pruebas/continuidad.json)

## Resultados por criterio del encargo maestro

| ID | Resultado observado y evidencia |
|---|---|
| A01 | [Cinco apariencias](pruebas/evolucion.png). El cambio sucesivo actualizó etapa, retrato, selección temporal y tres objetos. Se cotejaron visualmente fechas, institución y vestuario. El parecido definitivo requiere la apreciación del titular. |
| A02 | Orden 2. El clic en el suelo produjo posiciones intermedias desde x 43 hasta x 13,98 sin abrir diálogo. |
| A03 | Orden 3. La [biblioteca](pruebas/marcha.png) se abrió una vez. Llegada a (82, 86) a los 7099 ms del documento y acción a los 7583 ms. Se comprobó el diálogo cerrado durante la aproximación. |
| A04 | Orden 1. Monitor de terminal en (91, 48), apoyo en (87, 84). La orden 13 también llegó al suelo ante el computador de UFRO. Coordenadas en porcentaje. |
| A05 | Orden 5 cancelada al seleccionar Compras. La 6 llegó a x 57,5 y fue la única que abrió contenido. Se utilizó clic físico en las coordenadas del rombo para interrumpir la marcha sin esperar a que se estabilizara la cámara. |
| A06 | La orden 7 se canceló al tocar suelo. La orden 8 terminó con una llegada sin acción. |
| A07 | Orden 9 cancelada por cambio de capítulo a Comisión Ingresa. Se comprobó que el identificador cancelado no produjo una acción posterior. |
| A08 | Orden 10 cancelada al tomar control manual con el teclado. Sin apertura pendiente. |
| A09 | La prueba de rutas muestreó pares de destinos en los seis planos y comprobó cada segmento contra los intervalos de bloqueo. Se verificaron desvíos. El modelo protege los puntos de apoyo y permite el cruce visual de siluetas. |
| A10 | Orden 4 en la biblioteca. Llegada y acción en el mismo instante, sin paseo adicional. |
| A11 | Órdenes 11, 12 y 13. Salida derecha, salida izquierda al reanudar la guía y estación SEP. Se afirmó el orden de los eventos y se recorrieron los quince pasos con pausa y retroceso. |
| A12 | Acceso directo con preferencia reducida. También se pausó durante la marcha y se verificó que la acción se cancelara y pudiera repetirse sin animación. |
| A13 | [1366 × 768](pruebas/inicio1366.png), [1440 × 900](pruebas/inicio1440.png), [1920 × 1080](pruebas/inicio1920.png). Los cinco hitos quedaron dentro de la ventana con centro pulsable. CV y contacto visibles. |
| A14 | Barra persistente en [proyectos](pruebas/barra-proyectos.png), [experiencia](pruebas/trayectoria.png), [perfil](pruebas/perfil.png) y [casos](pruebas/caso.png). Se navegó a Servel desde proyectos. La barra queda inactiva cuando un diálogo modal, incluida la terminal, mantiene el foco. Al cerrarlo vuelve a estar disponible. |
| A15 | [320 × 640](pruebas/inicio320.png), [390 × 844](pruebas/inicio390.png), [768 × 1024](pruebas/inicio768.png) y [1024 × 768](pruebas/inicio1024.png). Se comprobó el ancho, el tacto y la separación de las etiquetas de objeto y conversación en las cinco etapas. |
| A16 | Escape devolvió el foco a la ayuda, al objeto de formación y al botón alternativo de la lista según el disparador. Se probó la introducción de texto en terminal y la interrupción con teclas. |
| A17 | Descarga del CV desde portada y comparación binaria con la fuente. Perfil y quince fichas con respuesta HTTP correcta. LinkedIn cotejado con el destino indicado. [Alcance de la comprobación externa](FUENTES.md). |
| A18 | Se examinaron rutas y huellas de los seis retratos de referencia, dos capturas y tres PDF. Un documento privado tiene el mismo SHA-256 que el CV público suministrado. Solo se admite esa huella en la ruta autorizada del CV. No hay originales fotográficos, capturas laborales ni otros PDF en Git o distribución. |
| A19 | [Antes y después](pruebas/comparacion.png), [tira de poses](pruebas/poses.png) y [medidas](pruebas/pies.json). Ochenta celdas distintas con contacto opaco en la fila 289 y margen inferior de 10 px. Se comprobaron seis escenas, dos extremos y seis tamaños con el personaje al fondo delantero de la zona transitable. Las 72 comprobaciones pasaron. El menor espacio vertical hasta el recorte o los controles fue 12,81 px. Se observaron las ocho fases de marcha lateral con animación real. |
| A20 | Se revisaron [portada](pruebas/inicio1440.png), [IIE](pruebas/sala-1.png), [Ingresa](pruebas/sala-2.png), [taller](pruebas/sala-3.png), [Servel](pruebas/sala-4.png) y [MOP](pruebas/sala-5.png). Hay variaciones de época, mobiliario, luz, personas, pantallas y señales. Los planos de pared y piso provienen de la misma ilustración por ambiente. |
| A21 | La portada muestra nombre, descriptor, profesión y dos vías de lectura. El [resumen](pruebas/sintesis.png) conecta cuatro casos con el relato. Se revisó la jerarquía visual. No se realizó una prueba cronometrada con reclutadores. |
| A22 | Se conservaron las ocho rutas y se añadieron siete. Se probó el filtro por etapa y se cotejaron rol, colaboración, estado y tecnologías con cada ficha. Servel figura como 2022–2023. [Ficha](pruebas/ficha.png) y [fuentes](FUENTES.md). |
| A23 | Quince identificadores alcanzados. Ejercicios con resultados válidos e inválidos, mensajes, reinicio y consulta de las siete competencias del [mapa](pruebas/mapa.png). Se siguió una ruta guiada desde una competencia. |
| A24 | [Terminal](pruebas/terminal.png). Sugerencias, Tab, historial con flechas, texto con etiquetas mostrado sin ejecución, limpieza y quince enlaces. [Sin JavaScript](pruebas/perfil-sin-js.png) se comprobaron las 17 rutas de contenido con ancho de 320 px, sin desbordamiento. |
| A25 | Se verificaron restauración de 15 hallazgos, reinicio confirmado, almacenamiento bloqueado y control de sonido apagado por defecto. El protocolo de suspensión de Chromium sin ventana no produjo una pestaña oculta. Con la señal de visibilidad simulada hubo solicitud, marcha y cancelación. Falta una alternancia real de pestañas en un navegador con ventana. |
| A26 | Quince pruebas Node aprobadas. Lanzador con `EG_CHECK=1`, compilación y respuesta HTTP. Puerto alternativo verificado al iniciar un segundo servidor. Se probó la respuesta 404. Sin excepciones, errores de consola, recursos fallidos o solicitudes externas en la prueba general. |
| A27 | Se revisaron capturas y vídeo. Se separaron controles y suelo, se reajustaron bordes y se trasladó Hablar a la botonera compacta. Se corrigió la cabecera móvil sin JavaScript. Se verificó la separación de controles y el ajuste del texto en los tamaños probados. |
| A28 | Se cotejaron los antecedentes en el equipo. Se distingue coordinación técnica de jefatura directa, tamaño del padrón de actividad individual, propuesta cartográfica de mejoras implementadas y valor esperado de resultados medidos. El PDF se entrega como se recibió. |

## Simulaciones revisadas

- IIE · [Evaluación SEP](pruebas/demo-software.png), [compras](pruebas/demo-diseno.png), [biblioteca](pruebas/demo-formacion.png).
- Ingresa · [Cesantía](pruebas/demo-gestion.png), [dependencias y riesgos](pruebas/demo-riesgos.png), [cuota](pruebas/demo-continuidad.png).
- Consultoría · [POS](pruebas/demo-arquitectura.png), [prioridad de red](pruebas/demo-integracion.png), [integración](pruebas/demo-consultoria.png).
- Servel · [ETL](pruebas/demo-datos.png), [conciliación](pruebas/demo-auditoria.png), [proximidad](pruebas/demo-seguridad.png).
- MOP · [Registro](pruebas/demo-registro.png), [obras](pruebas/demo-proyectos.png), [índice local](pruebas/demo-ia.png).

## Mediciones

Lighthouse móvil con limitación simulada y texto comprimido por el servidor local. Instalar Lighthouse 12.8.2 aparte, apuntar `LIGHTHOUSE_PATH` a su `core/index.js` y ejecutar `node scripts/measure.mjs` para repetir. Las cifras pueden cambiar entre corridas.

| Vista | Rendimiento | Accesibilidad | LCP | CLS | Bloqueo total |
|---|---:|---:|---:|---:|---:|
| [Inicio](pruebas/lighthouse-inicio.json) | 97 | 100 | 2,556 s | 0,000312 | 0 ms |
| [Perfil](pruebas/lighthouse-perfil.json) | 99 | 100 | 1,736 s | 0,000169 | 0 ms |

El LCP de portada se redujo desde 2,709 s al omitir la capa de vegetación de primer plano en pantallas estrechas. El valor final quedó 56 ms por encima de la meta. Lighthouse también señala oportunidades en la entrega de imágenes, caché y dependencias. Corresponde medir en el alojamiento de destino antes de decidir otra reducción de detalle.

El JavaScript inicial del perfil suma 991 bytes gzip para nav.js y profile-map.js. Los módulos de todo el sitio suman 30.759 bytes gzip. La [muestra de cuatro segundos](pruebas/cuadros.json) registró 60,00 llamadas por segundo a requestAnimationFrame en 1440 × 900 y en 390 × 844 emulado, con Intel Core i7-11800H. No equivale a cuadros efectivamente presentados en un teléfono.

Axe-core no registró infracciones en las reglas seleccionadas para siete vistas. Con `node scripts/contraste.mjs` se comparó el color del texto con una muestra de píxeles de fondo sin las letras en las cajas del nombre, descriptor, descripción y dos accesos de portada. Mínimo observado en [30 muestras](pruebas/contraste.json) de 10,53 a 1. Esta prueba y las auditorías automáticas no certifican el cumplimiento integral de WCAG.

## Incidencias y límites

La primera pasada del control de bordes encontró ocho combinaciones en portada con riesgo de corte lateral. Se acotó el recorrido y se repitieron las 72 combinaciones. La primera prueba de interrupción esperaba a que el botón dejase de moverse por la cámara. Al emplear sus coordenadas durante la marcha se pudo comprobar la cancelación en el instante solicitado. Las horas del vídeo y el reloj de la traza tienen orígenes distintos. El orden exacto se comprueba en la traza.

Las poses de marcha lateral se reflejan. Los pequeños ajustes en profundidad usan postura frontal o posterior. La evaluación artística, el parecido y los hechos curriculares requieren criterio humano del titular. Quedan sin verificar Safari, Firefox, lectores de pantalla, dispositivos móviles físicos, sonido audible por altavoz, apertura del navegador predeterminado y comportamiento de las cabeceras en Cloudflare. El sitio no se publicó.
