# Recursos y procedencia · V12

14 de diciembre de 2026 · [Inventario de 33 referencias y 5 tomas adicionales](INVENTARIO-CAPTURAS-PROYECTOS.md) · [Acceso a las URL](enlaces-v12.txt)

## Arte y evidencia

El [manifiesto](../../src/evidencias.js) enlaza el identificador de cada proyecto con sus tomas, maestro PNG de 1494 × 966, WebP de igual tamaño, procedencia, uso, texto alternativo y revisión. Las vistas de la interfaz son evidencia. Las portadas interpretan el proyecto y las demostraciones se ejecutan con datos de ejemplo.

| Proyecto | Maestro | Decisión artística | Vistas |
|---|---|---|---:|
| Mapa RCC | [tenders](../../arte/portadas/tenders.png) | Chile longitudinal, filtros y red territorial | 2 |
| Simulador RCC | [simulator](../../arte/portadas/simulator.png) | Rutas de evaluación, formularios y planos | 6 |
| Certificados | [certificates](../../arte/portadas/certificates.png) | Flujo de acceso e inscripción y documento ilustrativo | 1 |
| Cesantía | [cesantia](../../arte/portadas/cesantia.png) | Solicitud de suspensión sin el aviso superpuesto | 1 |
| Contingencia | [contingencia](../../arte/portadas/contingencia.png) | Acceso al beneficio de rebaja y documentación | 1 |
| Hormigón | [hormigon](../../arte/portadas/hormigon.png) | Protagonista, ribera y objetivo de la misión | 3 |
| Joso y Antu | [michis](../../arte/portadas/michis.png) | Ambos gatos en la habitación y un salto de Joso | 4 |

[Ilustrar](../../scripts/ilustrar.mjs) reconstruye estos siete originales con composición, dibujo vectorial y rasterización local a escala de píxel. Se emplearon fondos ilustrados existentes y elementos visibles de las vistas revisadas, incluidos gráficos de los juegos. [Portadas](../../scripts/portadas.mjs) lee los maestros individuales sin modificarlos. Si falta uno se interrumpe la exportación. Las láminas previas de ImageGen `archivo1.png` y `archivo3.png` siguen suministrando los otros diez casos y la biblioteca a 498 × 322. De `mar.png` solo se exportan la franja superior y la inferior a 1252 × 412 para detección de metales y SUP. Son escenas interpretativas. Las [consignas](../../arte/consignas.json) son contexto de producción.

Se conserva la atribución de interfaces, marcas y personajes a sus titulares. Se utiliza el material revisado para mostrar los proyectos de Exequiel. No se infiere permiso general de redistribución, exclusividad artística ni respaldo institucional. Las referencias originales no son una dependencia del proceso de exportación.

Los 17 casos se ordenan por período profesional de participación, con orden editorial estable dentro del grupo. Los personales sin fecha van al final. No se inventan fechas de lanzamiento. [Discrepancia de Servel](../FUENTES.md).

## Mundo, marca, audio y documentos

- [Base artística](../TECNICA.md) y [consignas iniciales](../../arte/prompts.json). Santiago, Temuco, Ingresa, taller, Chile y MOP parten de las ilustraciones inicio, ufro, ingresa, taller, chile y mop en arte. Hay variantes WebP y una alternativa AVIF de 500 × 450 en portada. Se conservan equipo, iconos y plantas. Los originales quedan fuera de dist.
- [Identidad y poses](IDENTIDAD.md). Hojas nuevas actual1 a actual5, atlas, retratos y vistas iniciales. La imagen social social.jpg de 1200 × 630 combina Santiago, el personaje actual y el monograma EGA propios. El sello, iconos de interfaz y mapa vectorial son del proyecto.
- [Partitura](../../src/web/partitura.js). Composición electrónica original por síntesis local, sin muestras de terceros. Cuatro compases, 72 pulsos por minuto, estéreo a 24 kHz. El final de cada envolvente se mezcla con el principio del bucle. Una única fuente, filtro por escena y ganancia compartida con los efectos. No se distribuyen pistas comerciales.
- Space Grotesk, IBM Plex Sans, IBM Plex Mono y Silkscreen proceden de Fontsource. Versiones fijadas en package-lock.json y licencias OFL incluidas en public/fonts. Playwright, axe, Prettier y Sharp son herramientas de desarrollo.
- El PDF público autorizado conserva el SHA-256 DE6AA934BEF9C7A36DD680CA454F96F2E682A26029C4795817FE2B9A354BA4D8. Coincide con una copia de consulta. Se utiliza el ejemplar de public. Los demás documentos, las fotos y las fichas de experiencia quedan excluidos.
- [Capturas](capturas/) y [grabación](../pruebas/navegacion.webm) documentan pruebas locales. Los archivos `antes-<ancho>-<etapa>` corresponden al punto de partida 86f34a9. Los prefijados con `v12-` muestran la revisión actual.
