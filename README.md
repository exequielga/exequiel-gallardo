# EGA · Exequiel Gallardo Avila

Portafolio estático en español de Chile. La portada permite recorrer cinco etapas. El [perfil ejecutivo](src/reading.js) se genera como HTML independiente en `/perfil.html` e incluye enlaces a los diecisiete casos, al CV, a LinkedIn y al correo profesional.

[Informe V12](docs/calidad/INFORME-FINAL-V12.md) · [Antes y después](docs/calidad/V12.html) · [74 criterios](docs/calidad/MATRIZ-ACEPTACION-V12.md) · [Recursos](docs/calidad/INVENTARIO-RECURSOS.md) · [Fuentes curriculares](docs/FUENTES.md)

## Ejecutar en Windows

Con Node.js 22 instalado, descomprime el proyecto completo y abre **INICIAR.cmd**. El lanzador compila, busca un puerto disponible desde 4173 y abre el navegador. Mantén la consola abierta mientras navegas. Ctrl+C detiene el servidor. También puedes ejecutar `npm run dev` desde la raíz y abrir la dirección que aparece en consola. Usa HTTP para que funcionen los módulos y las rutas absolutas.

La compilación y la vista previa solo necesitan Node.js 22 y npm. Las fuentes, imágenes y poses procesadas ya están en `public/`. Para trabajar con las herramientas de desarrollo instala las dependencias fijadas mediante `npm ci`. En una máquina nueva instala el navegador con `npx playwright install chromium` o configura `CHROME_PATH` con la ruta de Chromium.

| Comando | Función |
|---|---|
| `npm run build` | Regenera únicamente `dist/`. |
| `npm run preview` | Sirve la compilación existente en 127.0.0.1. La variable PORT elige el puerto preferido. |
| `npm test` | Compila y comprueba datos, recursos y servidor. |
| `npm run test:browser` | Usa la compilación existente, Playwright y axe-core. Escribe evidencia en docs/pruebas. |
| `npm run test:ega` | Verifica órdenes, cancelaciones y barra. Registra el recorrido en WebM con el FFmpeg de Playwright. |
| `node scripts/video-check.mjs` | Después de test:ega, extrae una lámina de fotogramas del WebM en el navegador local. |
| `npm run test:pies` | Analiza los 80 dibujos y comprueba 96 posiciones en el navegador. |
| `node scripts/continuidad.mjs` | Prueba pausas, señal de visibilidad, teclado, tacto y 19 rutas sin JavaScript. |
| `node scripts/frames.mjs` | Muestra de cadencia en escritorio y tamaño móvil emulado. |
| `npm run arte` | Reprocesa PNG y fuentes locales con Sharp y Fontsource. Después vuelve a compilar. |
| `npm run test:estabilidad` | Después de compilar, mide en Chromium las capas antes, durante y después de mover el cursor. Guarda coordenadas, pruebas de marcha y capturas en `docs/estabilidad/`. |
| `node scripts/confort.mjs` | Comprueba nombres, solapamientos, dos pantallas horizontales y el uso de memoria durante 60 cambios de etapa en Chromium. |
| `npm run test:integral` | Compila y ejecuta las pruebas locales en serie. Instala antes los tres navegadores con `npx playwright install chromium firefox webkit`. |
| `npm run test:calidad` | Comprueba audio, filtros, contacto, 248 recorridos en Chromium y el paso desde contacto a MOP en Firefox y WebKit. |
| `npm run test:v12` | Comprueba la regeneración de portadas, la privacidad, las fichas, las galerías, el movimiento, los metadatos y el reflujo. Compila primero. |
| `node scripts/portadas.mjs` | Exporta los WebP desde los maestros existentes y prepara la tarjeta social. |
| `node scripts/contraste.mjs` | Muestra contraste de portada a seis tamaños. |
| `node scripts/enlaces.mjs` | Comprueba los siete proyectos, dos modalidades del simulador y LinkedIn en Chromium. Requiere red y no envía formularios. |
| `node scripts/measure.mjs` | Medición opcional con Lighthouse 12.8.2 instalado por separado. LIGHTHOUSE_PATH admite la ruta absoluta a lighthouse/core/index.js. |
| `npm run format` | Aplica Prettier a los módulos y estilos. |

## Recorrido

En `/perfil.html#sintesis` hay una presentación breve y cuatro casos destacados. El archivo de `/perfil.html#proyectos` se filtra por etapa, proyectos personales o institucionales. El archivo incorpora Hormigón y Joso y Antu. En `/perfil.html#intereses` se muestran detección de metales y SUP. Sin JavaScript se muestran los diecisiete casos. La atribución de cada proyecto está en su ficha. El PDF original se conserva íntegro y sus meses de Servel están pendientes de confirmación.

Cada etapa abre con el cargo y el texto completo de **Mi aporte**. En móvil aparecen antes del escenario. El enlace **Ver experiencia y proyectos** conduce al apartado correspondiente del perfil. Las siete fichas con sitio público cuentan con dieciocho vistas en total. Usa las flechas para cambiar de captura en vista ajustada, **Ampliar** para consultar los detalles y Escape para volver al enlace.

Selecciona una institución o pulsa **Explorar trayectoria**. Puedes entrar directamente en `/?etapa=1` hasta `/?etapa=5`. La barra inferior permanece accesible en la portada, las salas, el perfil y los casos. En pantallas pequeñas se muestran los cinco años de inicio. Cada hito cambia el ambiente, la indumentaria y los objetos. Los rombos señalan los descubrimientos y los personajes secundarios presentan diálogos ficticios. Toca el suelo para caminar o enfoca la escena y usa las flechas, WASD y E o Intro. Los controles de pausa, pantalla completa y ayuda están en la escena. La pausa también está disponible en las páginas de lectura y se recuerda durante la sesión. Usa el altavoz en la cabecera para activar música y efectos. Al enfocarlo se muestra el volumen. Se inicia en silencio en cada carga. La flecha del extremo derecho permite compactar o ampliar la barra. En ventanas de poca altura, «Ver estaciones» desplaza el escenario al área libre.

En la escena, EGA se acerca a cada objeto, se orienta y actúa al llegar. Cambia el destino con otro clic o interrumpe la marcha con Escape, el teclado o el selector temporal. Al pausar la animación o con la preferencia de movimiento reducido, la respuesta es inmediata. Los enlaces de la cabecera y el perfil funcionan directamente.

La guía avanza a demanda. Al pausarla se conserva el conjunto de hallazgos y al continuar se abre el primero pendiente. En el mapa, una línea discontinua representa una relación disponible y una continua indica que ya se exploró. La selección ámbar resalta la competencia. Abre el mapa para reiniciar el recorrido con confirmación. El progreso pertenece al origen local, incluido el puerto.

La terminal admite ayuda, perfil, experiencia, formación, seguridad, proyectos, contacto, cv, archivo y limpiar. Usa Tab para completar, ↑ y ↓ para recuperar comandos de la sesión. La búsqueda documental opera sobre tres documentos de ejemplo.

[Ver las cinco apariencias de EGA](docs/pruebas/evolucion.png) · [Grabación de prueba](docs/pruebas/navegacion.webm) · [Criterios y resultados](docs/calidad/MATRIZ-ACEPTACION-V12.md)

Las seis referencias fotográficas se consultaron localmente. Mantén esas imágenes fuera del repositorio. Los maestros V12 y las exportaciones aprobadas se documentan en el [inventario de capturas](docs/calidad/INVENTARIO-CAPTURAS-PROYECTOS.md). El comando opcional `node scripts/ilustrar.mjs` recompone los siete maestros a partir de recursos locales y sobrescribe esos PNG. No lo ejecutes si has pintado correcciones manuales sobre ellos. El generador de portadas solo los lee. Los recursos de consulta privados se mantienen fuera de la compilación y de Git.

## Cloudflare Pages

Proyecto **exequiel-gallardo**. Configura la raíz del repositorio, sin framework, Node.js 22 (`.node-version` o NODE_VERSION=22), comando `npm run build` y salida `dist`. La rama de producción es `main`. El origen canónico es `https://exequiel-gallardo.pages.dev/`. Para cambiarlo configura `SITE_URL` antes de compilar. Se generan el sitemap y los metadatos sociales con URL absolutas. La compilación incluye 404.html, robots.txt y _headers con política de contenido local. No contiene credenciales, funciones remotas, documentación interna ni material de referencia. Las únicas salidas externas de navegación son enlaces elegidos por el visitante. No se ha desplegado.

## Documentación

- [Revisión actual](docs/calidad/INFORME-FINAL-V12.md) y [capturas](docs/calidad/capturas/)
- [Auditoría del punto de partida](docs/calidad/AUDITORIA-V12.md)

- [Revisión específica del encargo maestro](docs/AUDITORIA-MAESTRA.md)
- [Auditoría de la V10](docs/AUDITORIA.md)
- [Arquitectura e inventario](docs/TECNICA.md)
- [Informe anterior de 28 criterios](docs/PRUEBAS.md)
- [Capturas finales](docs/pruebas/) y [capturas anteriores](docs/capturas/)
- [Originales y consignas de generación](arte/prompts.json)
