# Criterios de aceptación y entrega

Completar esta lista con evidencia verificable. «Compila» no equivale a «profesional». Si algún requisito no se alcanza, registrar motivo, impacto y alternativa; no marcarlo aprobado automáticamente.

## Revisión artística (manual obligatoria)

- [ ] Comparar antes/después con capturas V10. Diferencias sustanciales en composición, tipografía, dirección de arte y detalle, no solamente colores.
- [ ] Nombre, propuesta de valor, CV y contacto identificables al primer vistazo. Sin texto innecesario ni inglés decorativo.
- [ ] Cinco escenarios y vestíbulo con identidad visual propia, perspectivas y escala consistentes, capas separadas, iluminación rica. Sin bordes de atlas ni texto de mockup incrustado.
- [ ] Avatar reconocible con pies en suelo, sombras correctas, fotogramas independientes y sin recortes extraños. Personajes secundarios coherentes si se incorporan.
- [ ] Controles y puntos de interés comprensibles para un visitante que nunca juega. Revisión humana de jerarquía y contraste en 1440×900, 1920×1080, 390×844, 768×1024.
- [ ] Sin recursos provisionales visibles, elementos superpuestos, texto cortado, pantallas vacías ni imágenes borrosas. Pruebas con movimiento reducido.

## Pruebas funcionales

- [ ] `npm run build` y `npm test` pasan desde raíz. Si hay dependencias, `npm ci` reproducible con lockfile.
- [ ] Servidor local arranca con puerto alternativo si el predeterminado está ocupado. `INICIAR.cmd` funciona o queda validación Windows explícitamente pendiente.
- [ ] Navegador HTTP real: cargar portada y cada ruta de caso, no solo HTML en memoria. Comprobar consola, respuestas 404 inesperadas y recursos rotos.
- [ ] 5 capítulos, 15 descubrimientos únicos, 8 casos, 4 credenciales académicas, 4 certificaciones, CV y LinkedIn accesibles. Demostraciones por capítulo probadas con entradas válidas e inválidas.
- [ ] Clic/toque/teclado, modo guiado, cambio de escena, interrupción del recorrido, restauración de foco, salida de diálogo, navegación por tabulador, reset y persistencia tras recarga.
- [ ] Terminal y sugerencias; comandos desconocidos; salida segura. Sonido desactivado por defecto y control funcional. Modo reducido mantiene acceso a todo.
- [ ] Comprobación del CV PDF, enlaces y texto profesional sin necesidad de ejecutar el motor gráfico. Sin datos personales no autorizados.

## Calidad técnica (objetivos, no resultados garantizados)

- Lighthouse producción: aspirar a ≥90 rendimiento móvil y ≥95 accesibilidad en el perfil ejecutivo. Medir y explicar desviaciones. LCP objetivo ≤2,5 s y CLS ≤0,1 en un entorno representativo; registrar condiciones de medición.
- WCAG 2.2 AA como objetivo: contraste, foco, etiquetas, alternativas a Canvas, controles táctiles, reducción de movimiento, sin flashes peligrosos.
- Fluidez objetivo 60 FPS escritorio y ≥30 FPS móvil capaz, medidos con hardware/navegador identificados. Carga diferida; liberar escenas no visibles. No bloqueo por recursos del mundo en carga del perfil.
- Presupuesto orientativo: JS inicial comprimido <200 KB en acceso ejecutivo sin motor, assets de portada optimizados y evitar precargar los cinco escenarios. Ajustar y justificar según calidad artística; medir tamaños reales.
- Sin dependencias de APIs o CDN en ejecución. Mantener CSP de Cloudflare ajustada al motor sin abrir permisos innecesarios. Validar rutas directas y 404. No incluir `docs/`, referencias ni fuentes de trabajo en `dist/`.

## Entregables de Codex

Código fuente completo y recursos gráficos utilizables; README, lockfile si aplica, inventario/licencias de recursos, instrucciones de ejecución y compilación, capturas reales de portada y cinco escenas, versión móvil y demostraciones, resultados de pruebas y limitaciones. Entregar configuración Cloudflare Pages con `npm run build`, `dist/` y Node 22 o valores efectivos documentados si cambian. No hacer push ni desplegar sin aprobación. No afirmar que una página garantiza contratación.
