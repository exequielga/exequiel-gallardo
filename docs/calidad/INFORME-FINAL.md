# EGA · Informe final del 13 de diciembre de 2026

Se trabajó en la rama local master de exequiel-gallardo, a partir de 52a49ba. La versión del ZIP de apoyo era anterior. Se verificaron sus CRC y la coincidencia de su prompt con el texto entregado. Se preservó el ZIP sin seguimiento que ya estaba en la raíz. No se hizo push ni despliegue.

[Auditoría inicial](AUDITORIA-INICIAL.md) · [Matriz A01–A42](MATRIZ-ACEPTACION.md) · [Recursos](INVENTARIO-RECURSOS.md) · [Identidad](IDENTIDAD.md) · [Registro local](ejecucion.txt)

## Implementado y comprobado

- [Portada](capturas/portada1366.png) y [móvil](capturas/portada390.png). Se mantienen Santiago y los cinco escenarios. Hay cinco atlas nuevos, retratos de diálogo, dos capas de profundidad recortadas a partir del fondo, reflejos, nubes, luces y personajes secundarios. En portada y Registro se usa chaqueta informal con camisa abierta y jeans.
- El fallo al entrar desde contacto se debía a la posición del aporte y a la altura reservada. En 1366 × 768 el enlace al detalle empezaba en y=810. Ahora se ve entre 117 y 150, antes de la barra en 622. [Antes](capturas/antes-mop.png) · [Después](capturas/mop1366.png) · [Móvil](capturas/mop320.png). El selector conserva los cinco hitos y ocupa 66 px en lectura, más el área segura si corresponde.
- [Archivo](capturas/proyectos1366.png). Los 15 casos previos siguen accesibles por su URL. Se agregaron Hormigón y Joso y Antu. Cada ficha tiene una portada propia, atribución y destinatarios. Los siete enlaces públicos respondieron HTTP 200 al revisar sus portadas. Las comprobaciones externas no acreditan quién creó los sitios.
- [Biblioteca](capturas/formacion1366.png), [intereses](capturas/intereses1366.png), [correo](capturas/contacto320.png) y [terminal](capturas/terminal.png). Las distinciones se contrastaron con el CV histórico. El correo autorizado es el único expuesto por la interfaz. Se conservan el acceso directo al CV, LinkedIn y la navegación ejecutiva sin JavaScript.
- Música original a demanda y efectos con un solo control maestro. [Eventos observados](verificacion.json). La pista dura 13,33 s y se repite sin crear una segunda fuente al cambiar de capítulo. La amplitud máxima de la muestra izquierda fue 0,352 y su valor eficaz 0,079 antes de la ganancia. Inicio en silencio, volumen de activación 20 %, pausa y manejo del rechazo de AudioContext.resume. La prueba de portapapeles se verificó con la API de Chromium y la prueba repetible utiliza un sustituto en memoria y un fallo deliberado.
- [Privacidad](privacidad.json). Se compararon las 17 entradas privadas locales por hash. Las únicas coincidencias corresponden al mismo PDF público autorizado en public y dist. El resto de los originales se mantuvo fuera del árbol del proyecto. La publicación contiene 122 archivos y 8 356 002 bytes sin comprimir.

## Resultados reproducidos

Windows, Node.js 22.17.0, npm 10.9.2, Intel Core i7-11800H y Chromium 159.0.8154.6. HTTP local. Se instalaron las dependencias desde el lockfile. Las 15 pruebas pasaron antes y después. En desarrollo fallaron temporalmente las hipótesis de cantidad de casos, esquema gráfico por índice y validación de mailto. Se migró a ilustraciones y relaciones por identificador, se ampliaron las comprobaciones y se ajustó la lista de correo permitido a una sola dirección. También se corrigieron una ruta del ejecutor, el selector de terminal y una colisión de nombre con el DOM en la prueba de audio. Una ejecución de pies agotó la espera del atlas. Se repitió correctamente en solitario y en la secuencia integral.

- [144 selecciones](etapas.json) con Chromium a 1366 × 768, 1440 × 900, 1920 × 1080, 390 × 844, 320 × 640 y 768 × 1024. Cada tamaño incluye 20 combinaciones y cuatro pasos de recarga, cambios rápidos e historial. Se verificó el rectángulo del resumen, título, cargo, acción, personaje y estaciones.
- [Firefox 142.0.1 y WebKit 26.4](motores.json). Seis tamaños por motor, acceso al MOP desde contacto, demostración, cierre con Escape y ausencia de desbordamiento horizontal. Es una prueba de regresión acotada en estos dos motores.
- [Navegación](../pruebas/traza-ega.json). En el capítulo 1 la orden 3 registra solicitud, marcha, llegada y acción una vez. La 5 se cancela ante otro objeto, la 7 por suelo y la 9 por cambio de capítulo. [Vídeo](../pruebas/navegacion.webm). Las comprobaciones de apoyo abarcaron 80 dibujos y 72 posiciones sin fallos de margen.
- [Pruebas de interfaz](../pruebas/informe.json). Quince estaciones, siete competencias, guía, terminal y controles. Sin errores inesperados en consola ni infracciones de axe en las siete vistas analizadas. [30 muestras de contraste](../pruebas/contraste.json) de cinco elementos de portada con mínimo de 10,53 a 1. [Lectura](../pruebas/continuidad.json) de 19 rutas sin JavaScript con respuesta 200 en 320 px. [Reflujo a 683 × 384](capturas/zoom.png) y [acceso a estaciones](capturas/zoom-juego.png).
- El lanzador encontró 4173 ocupado y eligió 4174 en la prueba. Se comprobaron el PDF, la ruta 404 y el cambio de puerto. La suma de los dos módulos iniciales del perfil es 1 841 bytes gzip. Todos los módulos JS suman 35 667 bytes gzip por archivo. La [cadencia de requestAnimationFrame](../pruebas/cuadros.json) fue de unos 60 Hz durante cuatro segundos de marcha en ambos tamaños, 1440 y 390 px.

| Lighthouse 12.8.2, móvil simulado | Rendimiento | Accesibilidad | LCP | CLS |
|---|---|---|---|---|
| [Portada](../pruebas/lighthouse-inicio.json) | 98 | 100 | 2,263 s | 0,00031 |
| [Perfil](../pruebas/lighthouse-perfil.json) | 99 | 100 | 1,735 s | 0 |

La primera medición con la nueva interfaz y WebP dio 2,856 s de LCP en portada. Se incorporó AVIF de 33 872 bytes y se redujo la prioridad de los iconos. Las mediciones posteriores corresponden a una ejecución con limitación simulada de red y CPU. Pueden variar entre sesiones.

## Implementado con comprobación limitada

La preferencia de movimiento reducido y el tacto se probaron por emulación. La visibilidad de pestaña se simuló con un evento. El reflujo al 200 % se evaluó reduciendo las dimensiones CSS a la mitad. No se realizó una auditoría manual completa de WCAG, lectores de pantalla, dispositivos físicos, Safari comercial ni una prueba con reclutadores. La comprobación de LinkedIn valida la URL suministrada, sin acceder a la cuenta. El ajuste en profundidad usa poses frontal y posterior, sin ciclo específico. La marcha lateral está ligada a distancia y no se midió el deslizamiento subpíxel de la suela.

## Pendiente o bloqueado

En la matriz figuran 38 comprobaciones aprobadas y cuatro bloqueadas en su componente de validación humana. A01 y A31 requieren el juicio del titular sobre el parecido. A32 conserva pendiente el juicio sobre la naturalidad fina de la marcha. A33 requiere escuchar la mezcla. Se incluye una [muestra WAV](escucha.wav) de la composición sin filtro ni atenuación para revisión. No hay una nota artística autoasignada.

Los meses de Servel siguen en conflicto. La ficha señala enero de 2022 a septiembre de 2023 y LinkedIn y el CV público indican septiembre de 2022 a octubre de 2023. Se muestran solo años en la web y se conserva el PDF público original. No se conocen las fechas exactas de lanzamiento. Falta la URL definitiva para el sitemap y los metadatos absolutos. La compilación soporta SITE_URL cuando se conozca.

## Decisiones de implementación

Se mantuvo el motor nativo y se optó por ilustraciones conceptuales individuales, música sintetizada y un selector compacto automáticamente en ventanas de hasta 530 px de alto. Se eligió un orden editorial dentro de los períodos y para los proyectos personales sin fecha. No se atribuyeron montos ni resultados de impacto. Los originales de trabajo y el WAV de revisión permanecen fuera de producción.

## Archivos y ejecución

- a18a5cb contiene arte, ilustraciones, atlas y variantes web en arte y public/assets.
- 05b492f contiene PROMPT_CODEX.md, package.json, datos, plantillas y controladores en src, pruebas, herramientas y build en scripts. Este cambio se completa con las capturas y los informes en docs.
- Con Node.js 22 usa INICIAR.cmd o ejecuta `npm ci`, `npm run build` y `npm run preview`. Para comprobar todo, instala navegadores con `npx playwright install chromium firefox webkit` y ejecuta `npm run test:integral`. Las pruebas de navegador escriben evidencia local. Para actualizar capturas usa `node scripts/capturas.mjs` y para generar la muestra `node scripts/escucha.mjs`.
- Cloudflare Pages usa `npm run build` con salida `dist`. El ZIP de publicación contiene directamente el contenido de dist. El [README](../../README.md) explica las opciones de compilación y medición.
