# EGA · Exequiel Gallardo Avila

Portafolio estático en español de Chile. La portada permite recorrer cinco etapas. El [perfil ejecutivo](src/reading.js) se genera como HTML independiente en `/perfil.html` e incluye enlaces a los quince casos, al CV y a LinkedIn.

[Presentación breve](src/reading.js) · [Antes y después de la corrección](docs/pruebas/comparacion.png) · [28 criterios de aceptación](docs/PRUEBAS.md) · [Fuentes y alcance curricular](docs/FUENTES.md)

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
| `npm run test:pies` | Analiza los 80 dibujos y comprueba 72 posiciones en el navegador. |
| `node scripts/continuidad.mjs` | Prueba pausas, señal de visibilidad, teclado, tacto y 17 rutas sin JavaScript. |
| `node scripts/frames.mjs` | Muestra de cadencia en escritorio y tamaño móvil emulado. |
| `npm run arte` | Reprocesa PNG y fuentes locales con Sharp y Fontsource. Después vuelve a compilar. |
| `npm run format` | Aplica Prettier a los módulos y estilos. |

## Recorrido

En `/perfil.html#sintesis` hay una presentación breve y cuatro casos destacados. El archivo de `/perfil.html#proyectos` se filtra por período. Sin JavaScript se muestran los quince casos. La atribución de cada proyecto está en su ficha. El PDF original se conserva íntegro y sus meses de Servel están pendientes de confirmación.

Selecciona una institución o pulsa **Explorar mi trayectoria**. Puedes entrar directamente en `/?etapa=1` hasta `/?etapa=5`. La barra inferior permanece accesible en la portada, las salas, el perfil y los casos. En pantallas pequeñas se muestran los cinco años de inicio. Cada hito cambia el ambiente, la indumentaria y los objetos. Los rombos señalan los descubrimientos y los personajes secundarios presentan diálogos ficticios. Toca el suelo para caminar o enfoca la escena y usa las flechas, WASD y E o Intro. Los controles de pausa, pantalla completa y ayuda están en la escena. Activa el sonido desde la cabecera.

En la escena, EGA se acerca a cada objeto, se orienta y actúa al llegar. Cambia el destino con otro clic o interrumpe la marcha con Escape, el teclado o el selector temporal. Al pausar la animación o con la preferencia de movimiento reducido, la respuesta es inmediata. Los enlaces de la cabecera y el perfil funcionan directamente.

La guía avanza a demanda. Al pausarla se conserva el conjunto de hallazgos y al continuar se abre el primero pendiente. En el mapa, una línea discontinua representa una relación disponible y una continua indica que ya se exploró. La selección ámbar resalta la competencia. Abre el mapa para reiniciar el recorrido con confirmación. El progreso pertenece al origen local, incluido el puerto.

La terminal admite ayuda, perfil, experiencia, formación, seguridad, proyectos, contacto, cv, archivo y limpiar. Usa Tab para completar, ↑ y ↓ para recuperar comandos de la sesión. La búsqueda documental opera sobre tres documentos de ejemplo.

[Ver las cinco apariencias de EGA](docs/pruebas/evolucion.png) · [Grabación de prueba](docs/pruebas/navegacion.webm) · [Criterios y resultados](docs/PRUEBAS.md)

Las seis referencias fotográficas se consultaron localmente. Mantén esas imágenes fuera del repositorio. El procesamiento artístico utiliza únicamente los originales ilustrados de `arte/`. Las referencias de dirección de arte incluidas en la documentación son de consulta interna. Para una carga directa usa solo el ZIP de producción.

## Cloudflare Pages

Proyecto **exequiel-gallardo**. Configura la raíz del repositorio, sin framework, Node.js 22 (`.node-version` o NODE_VERSION=22), comando `npm run build` y salida `dist`. Para carga directa se entrega un ZIP con index.html en la raíz. La compilación incluye 404.html, robots.txt y _headers con política de contenido local. No contiene credenciales, funciones remotas, documentación interna ni material de referencia. Las únicas salidas externas de navegación son enlaces elegidos por el visitante. No se ha desplegado.

## Documentación

- [Revisión específica del encargo maestro](docs/AUDITORIA-MAESTRA.md)
- [Auditoría de la V10](docs/AUDITORIA.md)
- [Arquitectura e inventario](docs/TECNICA.md)
- [Informe de pruebas y limitaciones](docs/PRUEBAS.md)
- [Capturas finales](docs/pruebas/) y [capturas anteriores](docs/capturas/)
- [Originales y consignas de generación](arte/prompts.json)
