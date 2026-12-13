# Auditoría previa del encargo maestro

El contenido de la base V10 del paquete coincide con el ya auditado en [la revisión inicial](AUDITORIA.md). Se compararon las fuentes y recursos por huella y se revisaron los nuevos antecedentes laborales localmente. El trabajo parte de la implementación EGA local, que ya tenía seis escenarios, quince destinos, órdenes cancelables y lectura estática. El encargo pegado y el del paquete coinciden al normalizar saltos de línea.

## Reproducción de recorte

En Chromium por HTTP a 1366 × 768, entrar a la primera etapa, enfocar el mundo, mantener A hasta el extremo izquierdo y S hasta el límite de profundidad. En la [captura de borde](antes/borde.png), la coordenada inferior del cuerpo llega a 626,09 px. El escenario acaba en 621,72, la barra empieza en 622 y el control lateral ocupa de 569,72 a 611,72. El botón también interceptaba clics al suelo. La causa visible es la combinación de encuadre centrado, altura mínima de 42 vw, profundidad del suelo y controles superpuestos. En la [lámina de los atlas](antes/atlas.png) las 80 celdas tenían píxeles opacos en la última fila. La silueta de los zapatos ya estaba dibujada en los originales.

## Cambios previstos

- [Inicio](antes/inicio1366.png) y [móvil](antes/inicio320.png). El titular no cuenta qué decisiones profesionales asume EGA. Hacer explícitos el descriptor, contacto directo y evidencia de la trayectoria. Añadir lectura breve y casos destacados.
- [Sala](antes/sala-1.png) y [marcha](antes/marcha.png). Reservar un plano para controles. Mundo virtual de 960 × 480 con perspectiva lateral, franja transitable definida por cada plano, figura de aproximadamente 190–206 unidades, margen interior, sombra centrada y separación de controles. Comprobar proyección al variar tamaño, giro y cámara.
- Separar los planos de fondo y piso, animar colegas y objetos, componer una estación de boleta y conectividad, y un centro de datos de Chile. Evitar la repetición de salas y pantallas genéricas.
- Sustituir las demostraciones genéricas por decisiones vinculadas a los antecedentes. Las fichas históricas de Servel y el CV discrepan en meses. Mantener solo los años 2022–2023 en todas las vistas, conservar el PDF público. Vincular mapa y casos con el rol concreto y distinguir propuestas de implementaciones.
