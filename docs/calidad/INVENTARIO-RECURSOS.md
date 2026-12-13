# Recursos y procedencia · EGA

Fecha de revisión 13 de diciembre de 2026. La producción usa recursos locales. Los enlaces a servicios externos quedan a elección del visitante.

## Archivo y biblioteca

Ilustraciones originales generadas para el portafolio con ImageGen y exportadas con Sharp por [portadas.mjs](../../scripts/portadas.mjs). Las imágenes publicadas son interpretaciones con texto alternativo y la leyenda «Ilustración conceptual». No se reutilizaron logotipos de instituciones, fotografías, gráficos de juegos ni capturas externas. No se presume una licencia abierta de esos sitios. Las condiciones de uso del generador aplican a las nuevas ilustraciones, sin declaración de exclusividad. Las [consignas](../../arte/consignas.json) acompañan los originales.

| Lámina | Destino en public/assets/archivo, de izquierda a derecha por filas |
|---|---|
| archivo1.png | hormigon, michis, tenders, certificates, simulator, register, rag, graph, control |
| archivo3.png | creative, electoral, boleta, rural, cesantia, contingencia, sep, compras, biblioteca |
| mar.png | detector, buceo, sup. Las tres escenas son conceptuales. SUP carecía de fotografía. |

Las portadas se recortan a 498 × 322 y los paisajes se exportan a 940 px de ancho. Se descartó una primera propuesta de la segunda lámina por los números generados sobre los documentos. La ilustración de actividades acuáticas no acredita lugar, modalidad ni certificación.

## Portadas públicas revisadas con Chromium

[Prueba reproducible](../../scripts/enlaces.mjs). Navegación hasta la portada, espera para JavaScript y lectura de título y presencia de lienzos. Sin formularios, autenticación ni RUT. Se optó por ilustrar los siete casos para tener un lenguaje gráfico coherente y evitar reproducir marcas, pantallas de acceso o datos de los servicios. La fecha corresponde a la revisión, no al lanzamiento.

| Caso | Resultado de acceso | Procedencia del contenido |
|---|---|---|
| [Hormigón](https://mopzaniarcc.pages.dev/) | 200, dos lienzos | Juego educativo y público destinatario declarados por el titular |
| [Joso y Antu](https://juego-joso-antu.pages.dev/) | 200, tres lienzos | Juego personal según el titular |
| [Mapa RCC](https://maparcc.mop.gob.cl/) | Tiempo agotado la primera vez y 200 al repetir | Consulta territorial de empresas y obras |
| [Certificados](https://certificadosproveedores.mop.gob.cl/) | 200 | Inscripción, PDF y mecanismo de verificación |
| [Simulador](https://simuladordeobrasrcc.mop.gob.cl/) | 200 | Modalidades de experiencia, capacidad y evaluación conjunta |
| [Cesantía](https://cesantia.ingresa.cl/) | 200 | Solicitud de suspensión de pago |
| [Contingencia](https://contingencia.ingresa.cl/) | 200 | Solicitud de rebaja de cuota bajo condiciones |

No hay fechas de lanzamiento verificadas de los 17 casos. El archivo agrupa la participación por etapa profesional y usa orden editorial estable para desempatar. Los dos proyectos personales sin fecha se intercalan en el grupo inicial según el encargo editorial. Su fecha de referencia es nula. El orden tampoco asigna un año a los juegos. La selección profesional separada destaca los dos beneficios, Servel y el simulador. El mapa utiliza identificadores de proyecto. [Criterio curricular y discrepancia de Servel](../FUENTES.md).

## Mundo, marca, audio y documentos

- [Base artística](../TECNICA.md) y [consignas iniciales](../../arte/prompts.json). Santiago, Temuco, Ingresa, taller, Chile y MOP parten de las ilustraciones inicio, ufro, ingresa, taller, chile y mop en arte. Hay variantes WebP y una alternativa AVIF de 500 × 450 en portada. Se conservan equipo, iconos y plantas. Los originales quedan fuera de dist.
- [Identidad y poses](IDENTIDAD.md). Hojas nuevas actual1 a actual5, atlas, retratos y vistas iniciales. La imagen social social.jpg de 1200 × 630 combina Santiago, el personaje actual y el monograma EGA propios. El sello, iconos de interfaz y mapa vectorial son del proyecto.
- [Partitura](../../src/web/partitura.js). Composición electrónica original por síntesis local, sin muestras de terceros. Cuatro compases, 72 pulsos por minuto, estéreo a 24 kHz. El final de cada envolvente se mezcla con el principio del bucle. Una única fuente, filtro por escena y ganancia compartida con los efectos. No se distribuyen pistas comerciales.
- Space Grotesk, IBM Plex Sans, IBM Plex Mono y Silkscreen proceden de Fontsource. Versiones fijadas en package-lock.json y licencias OFL incluidas en public/fonts. Playwright, axe, Prettier y Sharp son herramientas de desarrollo.
- El PDF público autorizado conserva el SHA-256 DE6AA934BEF9C7A36DD680CA454F96F2E682A26029C4795817FE2B9A354BA4D8. Coincide con una copia de consulta. Se utiliza el ejemplar de public. Los demás documentos, las fotos y las fichas de experiencia quedan excluidos.
- Las capturas en esta carpeta y en [pruebas](../pruebas/) provienen de la aplicación servida por HTTP local con Playwright. Las de nombre antes corresponden a la base 52a49ba. Ninguna es una imagen de producción de un tercero.
