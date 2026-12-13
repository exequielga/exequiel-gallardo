import { career } from "./original-data.js";
const stations = [
  [
    "software",
    "Evaluaciones SEP",
    "En el IIE de la Universidad de La Frontera, en Temuco, participé en sistemas para evaluaciones SEP. Analizaba requerimientos y diseñaba componentes.",
    "sep",
  ],
  [
    "diseno",
    "Seguimiento de compras",
    "Participé en el desarrollo de un sistema para Codelco. Este ejercicio ilustra cómo detectar un paso fuera de orden.",
    "compras",
  ],
  [
    "formacion",
    "Biblioteca de ingeniería",
    "En mis proyectos del IIE trabajé con Java, PHP y .NET. Antes de programar, mi tarea era entender qué necesitaba el usuario y definir los componentes.",
    "sep",
  ],
  [
    "gestion",
    "Suspensión por cesantía",
    "Fui encargado técnico junto con profesionales de otras áreas. Participé desde la concepción de la plataforma para solicitar la suspensión de pago por cesantía o desempleo.",
    "cesantia",
  ],
  [
    "riesgos",
    "Entregables y riesgos",
    "Coordiné proveedores, licencias y entregas. Para priorizar un cambio debía considerar su impacto, el plazo y las pruebas necesarias para mantener el servicio.",
    "cesantia",
  ],
  [
    "continuidad",
    "Cuota contingente a la renta",
    "Participé desde el origen en el diseño de la plataforma que permite solicitar una rebaja al 10 % de la renta bruta promedio mensual del período pertinente, sujeta a las condiciones del beneficio.",
    "contingencia",
  ],
  [
    "arquitectura",
    "Boleta electrónica y POS",
    "Evalué terminales móviles y trabajé en la planificación y el desarrollo de una solución de emisión con integración al servicio del SII.",
    "boleta",
  ],
  [
    "integracion",
    "Conectividad rural",
    "Diseñé e implementé una red Wi-Fi con acceso móvil para una piscicultura. Configuré reglas de calidad de servicio (QoS) para priorizar el tráfico.",
    "rural",
  ],
  [
    "consultoria",
    "Decisiones de arquitectura",
    "Al evaluar alternativas consideraba la integración, la seguridad y la continuidad. Aquí puedes contrastar dos formas de conectar una aplicación.",
    "boleta",
  ],
  [
    "datos",
    "Trazabilidad de un lote",
    "Implementé procesos ETL para intercambiar información entre organismos públicos. El objetivo era poder reconstruir cada transformación y revisar las excepciones.",
    "electoral",
  ],
  [
    "auditoria",
    "Conciliación de registros",
    "Trabajé con un padrón de aproximadamente 17 millones de registros y su historial. Preparé datos para auditorías y verifiqué su consistencia antes de elecciones.",
    "electoral",
  ],
  [
    "seguridad",
    "Calidad territorial",
    "Implementé mejoras en la asignación de locales cercanos mediante calidad de datos y análisis territorial. También propuse usar mapas para precisar la ubicación declarada.",
    "electoral",
  ],
  [
    "registro",
    "Gestión Registro",
    "Lidero el control interno y coordino mejoras de trazabilidad en el Registro de Contratistas y Consultores de la DGOP.",
    "register",
  ],
  [
    "proyectos",
    "Requisitos de obra",
    "El Simulador de Obras permite orientar consultas. Esta práctica utiliza reglas inventadas, sin categorías oficiales ni evaluación de contratistas.",
    "simulator",
  ],
  [
    "ia",
    "Recuperación documental",
    "Exploro cómo encontrar evidencia en documentos antes de responder. El ejemplo busca palabras en un índice local de tres textos ficticios.",
    "rag",
  ],
];
export const discoveries = Object.fromEntries(
  stations.map(([id, title, body, project]) => [id, [title, body, project]]),
);
export const rooms = [
  "Instituto de Informática Educativa · UFRO",
  "Comisión Ingresa",
  "Consultoría independiente",
  "Servicio Electoral de Chile",
  "Ministerio de Obras Públicas",
].map((place, i) => ({
  place,
  year: career[4 - i].period,
  objects: stations
    .slice(3 * i, 3 * i + 3)
    .map(([id, title]) => ({ title, id })),
}));
