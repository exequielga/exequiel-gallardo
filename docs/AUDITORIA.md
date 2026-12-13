# Auditoría de la base V10

Se cotejaron perfil, datos originales, PDF de dos páginas, objetos, código de interacción, estilos, scripts, configuración, referencias internas y capturas del paquete antes de implementar.

* [Inicio](capturas/EG_V10_portada.png). Los accesos repetidos, el recuadro del destino y la segunda zona de juego compiten con el nombre. El avatar queda junto al borde. Integrar la escena y la navegación en un mismo espacio continuo.
* [Móvil](capturas/EG_V10_movil.png). El encuadre coloca los pies sobre el equipo y los indicadores sobre el fondo. Reservar una franja propia al suelo. No estirar fondos 2,7 a 1.
* [Escenario](capturas/EG_V10_escenario.png). Las poses 0 y 2 son casi iguales, 1 y 3 también. Fondo acoplado, sin planos independientes. El motor precarga todas las épocas, mantiene un bucle fuera de vista y el destino puede quedar más allá del límite caminable.
* [Demostración](capturas/EG_V10_demostracion.png). El flujo genérico se repite y la guía no permite retroceder. Falta vincular los hallazgos entre sí. Usar decisiones con consecuencias, mapa transversal y rutas de lectura independientes.
* Preservar datos y enlaces de profile.js, CV, IDs de mundo.js, servidor local y generación estática. Mantener los títulos oficiales de certificación. Objetivo de carga inicial inferior a 200 KB JS comprimido, con un solo ambiente completo al inicio.
