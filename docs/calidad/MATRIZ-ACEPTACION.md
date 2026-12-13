# Matriz de aceptación

El estado resume el alcance comprobado en este equipo. Los criterios bloqueados conservan evidencia técnica parcial y no cuentan como aprobados. La inspección visual se refiere a las capturas seleccionadas. Los identificadores de eventos de A03, A05 y A07 se pueden seguir en la [traza de navegación](../pruebas/traza-ega.json) y en el [vídeo](../pruebas/navegacion.webm).

| ID | Requisito | Implementación y verificación | Prueba o generador | Evidencia | Estado |
|---|---|---|---|---|---|
| A01 | Cinco épocas y parecido | app.js y atlas sincronizados. Falta aprobación del parecido. | [etapas](../../scripts/etapas.mjs) | [Ver](IDENTIDAD.md) | bloqueado |
| A02 | Suelo lejano | navigation.js recorre posiciones sin abrir diálogo. | [ega](../../scripts/ega.mjs) | [Ver](../pruebas/ega.json) | aprobado |
| A03 | Objeto lejano | Acción única posterior a la llegada. | [ega](../../scripts/ega.mjs) | [Ver](../pruebas/traza-ega.json) | aprobado |
| A04 | Monitor elevado | routes.js separa marcador y ancla de suelo. | [ega](../../scripts/ega.mjs) | [Ver](../pruebas/traza-ega.json) | aprobado |
| A05 | Segunda orden | Cancelación de la primera y acción de la segunda. | [ega](../../scripts/ega.mjs) | [Ver](../pruebas/traza-ega.json) | aprobado |
| A06 | Suelo durante una acción | Sustitución del destino y anulación de la apertura. | [ega](../../scripts/ega.mjs) | [Ver](../pruebas/ega.json) | aprobado |
| A07 | Cambio de capítulo | Invalidación de la orden pendiente. | [ega](../../scripts/ega.mjs) | [Ver](../pruebas/traza-ega.json) | aprobado |
| A08 | Teclado en ruta | Interrupción y control manual. | [ega](../../scripts/ega.mjs) | [Ver](../pruebas/ega.json) | aprobado |
| A09 | Obstáculos | Segmentos y desvíos de los seis planos transitables. | [test](../../scripts/test.mjs) | [Ver](../../src/web/routes.js) | aprobado |
| A10 | Objeto cercano | Acción inmediata sin doble despacho. | [ega](../../scripts/ega.mjs) | [Ver](../pruebas/ega.json) | aprobado |
| A11 | Guía y puertas | Paso por el ancla, avance, pausa y retroceso. | [ega](../../scripts/ega.mjs) | [Ver](../pruebas/navegacion.webm) | aprobado |
| A12 | Movimiento reducido | Acción inmediata y cancelación con pausa. | [continuidad](../../scripts/continuidad.mjs) | [Ver](../pruebas/continuidad.json) | aprobado |
| A13 | Escritorio | Hitos y enlaces desde la primera pantalla en los tres formatos. | [ega](../../scripts/ega.mjs) | [Ver](../pruebas/inicio1366.png) | aprobado |
| A14 | Persistencia de la barra | Reserva medida al navegar, cierre de terminal y lectura. | [calidad](../../scripts/calidad.mjs) | [Ver](capturas/terminal.png) | aprobado |
| A15 | Móvil y tableta | Toque, medidas y anchura del documento. | [etapas](../../scripts/etapas.mjs) | [Ver](etapas.json) | aprobado |
| A16 | Teclado y diálogo | Escape y devolución del foco. | [browser](../../scripts/browser.mjs) | [Ver](../pruebas/informe.json) | aprobado |
| A17 | CV y enlaces | PDF verificado, 19 rutas sin JS. LinkedIn comprobado como destino sin validar la disponibilidad de la cuenta. | [continuidad](../../scripts/continuidad.mjs) | [Ver](../pruebas/continuidad.json) | aprobado |
| A18 | Exclusión de privados | Hash, rutas bajo control de versiones y compilación. | [test](../../scripts/test.mjs) | [Ver](privacidad.json) | aprobado |
| A19 | Apoyo y marcha | Cuadros, extremo de ambas direcciones y vídeo. El ajuste en profundidad no tiene ciclo propio. | [pies](../../scripts/pies.mjs) | [Ver](../pruebas/poses.png) | aprobado |
| A20 | Seis ambientes | Revisión de portada y salas 1 a 5, épocas y luz. | [browser](../../scripts/browser.mjs) | [Ver](../pruebas/sala-3.png) | aprobado |
| A21 | Primera impresión | Nombre, propuesta, experiencia y accesos identificables en la captura. Sin estudio con reclutadores. | [capturas](../../scripts/capturas.mjs) | [Ver](capturas/portada1366.png) | aprobado |
| A22 | Contenido | 17 casos, atribuciones y años de Servel en HTML. | [test](../../scripts/test.mjs) | [Ver](../FUENTES.md) | aprobado |
| A23 | Descubrimientos | 15 entradas, respuestas inválidas y válidas, reinicio y mapa. | [browser](../../scripts/browser.mjs) | [Ver](../pruebas/mapa.png) | aprobado |
| A24 | Terminal y lectura directa | Comandos, historial, escape de texto y ruta sin JS. | [browser](../../scripts/browser.mjs) | [Ver](../pruebas/perfil-sin-js.png) | aprobado |
| A25 | Sesión | Progreso, recarga, pausa y evento de visibilidad simulado. | [continuidad](../../scripts/continuidad.mjs) | [Ver](../pruebas/continuidad.json) | aprobado |
| A26 | Pruebas técnicas | Compilación, servidor, consola y mediciones. Los objetivos se detallan en el informe. | [browser](../../scripts/browser.mjs) | [Ver](../pruebas/informe.json) | aprobado |
| A27 | Revisión visual | Muestreo de fondos, texto, marcadores y ampliación. | [capturas](../../scripts/capturas.mjs) | [Ver](capturas/zoom-juego.png) | aprobado |
| A28 | Autoría y confidencialidad | Comparación curricular, distinciones y límites institucionales. | [test](../../scripts/test.mjs) | [Ver](../FUENTES.md) | aprobado |
| A29 | Cinco etapas desde cuatro orígenes | Título, cargo, acción, aporte, avatar, estaciones e historial en seis tamaños. | [etapas](../../scripts/etapas.mjs) | [Ver](etapas.json) | aprobado |
| A30 | Barra adaptable | Compactar y ampliar, pie de página y zoom equivalente. | [calidad](../../scripts/calidad.mjs) | [Ver](capturas/zoom.png) | aprobado |
| A31 | Identidad del avatar | Cinco dibujos nuevos y ropa semiformal. El parecido corresponde al titular. | [pies](../../scripts/pies.mjs) | [Ver](IDENTIDAD.md) | bloqueado |
| A32 | Extremos y naturalidad | 72 posiciones y cancelación comprobadas. Falta validar subjetivamente la naturalidad y el deslizamiento fino. | [pies](../../scripts/pies.mjs) | [Ver](../pruebas/pies.json) | bloqueado |
| A33 | Reproducción y silencio | Búfer estéreo con señal, ganancia y silencio comprobados. Escucha humana pendiente. | [calidad](../../scripts/calidad.mjs) | [Ver](verificacion.json) | bloqueado |
| A34 | Continuidad de música | Una fuente, cambio de escena, suspensión y rechazo simulado de resume. | [calidad](../../scripts/calidad.mjs) | [Ver](verificacion.json) | aprobado |
| A35 | Siete proyectos web | URL exacta, estados, público, rol y cubiertas de las 17 fichas. | [calidad](../../scripts/calidad.mjs) | [Ver](INVENTARIO-RECURSOS.md) | aprobado |
| A36 | Orden y filtros | Diez selecciones con orden estable. Período laboral separado de las fechas sin confirmar. | [calidad](../../scripts/calidad.mjs) | [Ver](verificacion.json) | aprobado |
| A37 | Procedencia | Ilustraciones individuales con texto alternativo, sin capturas oficiales. | [portadas](../../scripts/portadas.mjs) | [Ver](INVENTARIO-RECURSOS.md) | aprobado |
| A38 | Intereses | Tres notas desplegables accesibles sin juego. | [calidad](../../scripts/calidad.mjs) | [Ver](capturas/intereses1366.png) | aprobado |
| A39 | Contacto | Dirección autorizada, enlace, copia y alternativa, LinkedIn y descarga. | [calidad](../../scripts/calidad.mjs) | [Ver](capturas/contacto320.png) | aprobado |
| A40 | Sistema visual | Archivo, biblioteca, escenas y credencial revisados. Sin notas internas en la interfaz. | [capturas](../../scripts/capturas.mjs) | [Ver](capturas/formacion1366.png) | aprobado |
| A41 | Tamaño y privacidad | Comprobación de nombres, extensiones y coincidencias binarias. | [test](../../scripts/test.mjs) | [Ver](privacidad.json) | aprobado |
| A42 | Regresión | Cobertura anterior conservada, servidor de producción local y pruebas adicionales en Firefox y WebKit. | [motores](../../scripts/motores.mjs) | [Ver](motores.json) | aprobado |
