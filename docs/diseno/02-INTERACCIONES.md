# Especificación funcional

## Accesos principales

El contenido profesional no se desbloquea jugando. «Perfil ejecutivo» debe funcionar sin cargar el mundo; las rutas de proyectos y CV conservan acceso directo. El visitante elige modo libre o guiado. El modo guiado es a demanda, ofrece siguiente/anterior, pausa y salida sin perder progreso; no fuerza reproducción automática.

En el vestíbulo, al menos cuatro elementos interactivos deben abrir destinos reales: monitor (proyectos), biblioteca (formación), credencial (CV), terminal (consulta). Las puertas o mapa de etapas abren cada capítulo. Hover/foco muestra una etiqueta legible; clic/toque activa; teclado alternativo. Nunca ocultar contenido exclusivamente detrás de un easter egg. Dar feedback inmediato y restaurar foco al cerrar diálogos.

## Capítulos y acciones

| Etapa | Ambientación | Objetos y acción funcional mínima |
|---|---|---|
| 2010–2012 · UFRO | Laboratorio universitario, luz natural, computadores de época | Computador, pizarra y biblioteca. Ordenar etapas de un flujo de software y visualizar resultado. |
| 2012–2020 · Comisión Ingresa | Sala de dirección, planificación, mesa de trabajo y monitores | Mesa, panel de riesgos, estación de sistemas. Elegir prioridades ante un caso ficticio de alcance, plazo y riesgo; explicar consecuencias. |
| 2020–2022 · Consultoría | Estudio de arquitectura, planos y estaciones de trabajo | Estación, diagrama, archivo. Conectar servicios de una arquitectura simulada y mostrar si el flujo es válido. |
| 2022–2023 · Servel | Centro de datos ficticio con luces azules y terminales | Servidores, validación, seguridad. Detectar inconsistencias en registros sintéticos y aplicar controles de calidad. No usar datos electorales reales. |
| 2023–Actualidad · MOP | Centro de innovación ficticio, luz de Santiago, pantallas y documentos | Gestión, proyectos, IA. Comparar procesos, elegir controles y explorar una búsqueda documental local de ejemplo. |

Preservar IDs y contenido de los 15 descubrimientos en `src/mundo.js` o migrarlos de manera verificable. Cada objeto contiene evidencia curricular + acción o vínculo pertinente. Los secundarios pueden hablar sobre su etapa de manera conceptual; no representar a colegas identificables ni inventar conversaciones reales.

## Movimiento y accesibilidad

- Clic/toque en objeto: acceso inmediato o desplazamiento breve cancelable. Teclado flechas/WASD, E o Enter solo cuando el escenario tiene foco. No secuestrar el desplazamiento normal de página.
- Controles de dirección táctiles suficientemente grandes, puntos de interés con etiqueta y equivalente DOM. Marcar visitados con icono/texto además de color. Mapa con etapas y progreso visible.
- Persistencia local versionada y validada; reinicio explícito con confirmación. Si almacenamiento no disponible, el sitio sigue funcionando. No recopilar datos personales.
- Sonido desactivado por defecto, habilitado solo por gesto. Ofrecer control de volumen o silencio. Movimiento reducido desactiva parallax, pulsos, desplazamientos automáticos y secuencias cinemáticas sin eliminar funcionalidades.
- Escena con monitores animados, personajes y objetos reactivos; detener la animación cuando está fuera de vista o pestaña oculta. Nada de destellos rápidos.

## Terminal

Comandos `ayuda`, `perfil`, `experiencia`, `formación`, `seguridad`, `proyectos`, `contacto`, `limpiar`, `archivo`. Agregar `cv` si descarga/abre un recurso real. Sugerencias clicables, autocompletado y registro de salida local. Usar texto seguro; no ejecutar comandos del sistema ni interpretar HTML arbitrario. No simular que es un agente de IA. Enlazar información con perfiles/casos correspondientes.

## Sello creativo

Mapa de competencias que se construye con el recorrido: cada etapa aporta evidencia a una conexión entre ingeniería, dirección, arquitectura, datos, seguridad y transformación. Mostrar un resumen final interactivo con acceso a las fichas y CTA de contacto. Puede abrirse directamente desde perfil ejecutivo; la finalización no condiciona CV, formación ni oportunidades. El logro es comprender su trayectoria, no acumular monedas.

## Casos

Conservar ocho fichas y enlaces de `src/profile.js` (certificados, modernización, licitaciones, simulador, IA documental, vínculos, trazabilidad, experiencias creativas). Mejorar composiciones con visualizaciones y mockups originales identificados como conceptuales. No presentar una simulación como un sistema oficial. No inventar resultados cuantitativos ni afirmar que el usuario fue autor exclusivo. Si no hay capturas autorizadas, usar visual conceptual y estado claramente descrito.
