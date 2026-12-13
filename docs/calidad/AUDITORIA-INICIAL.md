# Auditoría inicial · 13 de diciembre de 2026

En la raíz exequiel-gallardo, rama master, revisión 52a49ba, solo había un ZIP sin seguimiento. Se dejó intacto. El paquete de apoyo tiene 100 entradas, CRC válidos y el mismo prompt que el texto del encargo. Trae src/app.js antiguo y ocho páginas de casos. Se conservan el motor modular y los quince casos del checkout. Se cotejaron fuera del árbol el material curricular, las referencias y los antecedentes gráficos. Las seis fotos del personaje y los documentos anteriores coinciden con los ya revisados. Se suman tres referencias de intereses. Falta foto de SUP.

Node 22.17.0 y npm 10.9.2. npm ci instaló 16 paquetes. npm run build y npm test con 15 pruebas correctas. El PDF público de dos páginas pasó la revisión local. Las diferencias de meses en Servel están en [Fuentes](../FUENTES.md).

## Hallazgos por prioridad

- P0. Desde /perfil.html#contacto se abre /?etapa=5. El título sí aparece entre y=102 y 130. A 1366 × 768 el aporte de #shortcuts ocupa 691–796 y su enlace 810–830, detrás de una barra que empieza en 622. La reserva de body en rail.css no recalcula la variable heredada de :root. La barra mide 146 px tanto en lectura como en escena. En 390 × 844 el aporte de UFRO empieza en 762 y la barra en 728. app.js ya llama a approach antes de abrir. Falta coordinar título, historial y carga. audio.js emite solo tonos.
- P0. La base ya tiene pivote en 290 y margen inferior de 10 px. Mantener las comprobaciones de cámara y extremos. No se reprodujo el recorte histórico en estas capturas.
- P1. El personaje de portada lleva traje y corbata y mantiene una mano en el bolsillo. reading.js usa diagramas repetidos, el orden depende del índice y map.js se acopla a ese orden.
- P2. Falta correo autorizado, biblioteca visual e intereses. El perfil mantiene el acceso HTML.

[Portada](capturas/antes-portada.png) · [Contacto](capturas/antes-contacto.png) · [Resultado MOP](capturas/antes-mop.png) · [Proyectos](capturas/antes-proyectos.png) · [Formación](capturas/antes-formacion.png) · [Terminal](capturas/antes-terminal.png) · [Móvil](capturas/antes-movil.png) · [Etapa móvil](capturas/antes-ufro.png)
