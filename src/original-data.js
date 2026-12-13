export const districts = [
  {
    id: "career",
    number: "01",
    name: "Trayectoria",
    en: "CAREER TOWER",
    position: [0, 0],
    color: "#e8c395",
    type: "Perfil profesional",
    title: "Una trayectoria construida con propósito.",
    description:
      "Experiencia en ingeniería de software, dirección de proyectos, seguridad de la información y modernización institucional.",
    tags: ["Liderazgo", "Ingeniería", "Sector público"],
  },
  {
    id: "architecture",
    number: "02",
    name: "Arquitectura",
    en: "SYSTEMS LAB",
    position: [-12, -10],
    color: "#8abcb8",
    type: "Caso conceptual",
    title: "Diseñar sistemas que trabajan juntos.",
    description:
      "Arquitecturas de integración, modernización de aplicaciones y automatización de procesos. Explora una simulación de interoperabilidad.",
    tags: [".NET", "SQL Server", "API", "Integración"],
  },
  {
    id: "security",
    number: "03",
    name: "Ciberseguridad",
    en: "SECURITY CENTER",
    position: [12, -10],
    color: "#efbd8b",
    type: "Simulación educativa",
    title: "La confianza se diseña.",
    description:
      "Seguridad de aplicaciones, gestión de riesgos y seguridad de la información. Activa las capas de defensa de un sistema ficticio.",
    tags: ["Ethical Hacking", "Seguridad", "Riesgo"],
  },
  {
    id: "ai",
    number: "04",
    name: "Inteligencia artificial",
    en: "AI RESEARCH LAB",
    position: [0, -19],
    color: "#9ab8e4",
    type: "Demostración conceptual",
    title: "Conocimiento que se convierte en respuestas.",
    description:
      "Explora el proceso de recuperación de información de un asistente RAG, con una base local de contenidos profesionales.",
    tags: ["RAG", "Ollama", "OpenSearch"],
  },
  {
    id: "data",
    number: "05",
    name: "Datos y análisis",
    en: "DATA OBSERVATORY",
    position: [-16, 6],
    color: "#94c9a6",
    type: "Demostración sintética",
    title: "De los datos a decisiones informadas.",
    description:
      "Visualización, indicadores de gestión, procesos ETL y exploración de información. Los datos de esta demo son ficticios.",
    tags: ["ETL", "SQL", "Visualización"],
  },
  {
    id: "public",
    number: "06",
    name: "Gestión pública",
    en: "PUBLIC INNOVATION",
    position: [15, 7],
    color: "#d6c8a6",
    type: "Ámbito profesional",
    title: "Tecnología al servicio de las personas.",
    description:
      "Modernización de procesos, control interno, trazabilidad y transformación digital en el sector público.",
    tags: ["Control interno", "Gestión", "Transformación digital"],
  },
  {
    id: "creative",
    number: "07",
    name: "Laboratorio creativo",
    en: "CREATIVE STUDIO",
    position: [0, 15],
    color: "#c9a8df",
    type: "Proyectos creativos",
    title: "La curiosidad también construye.",
    description:
      "Experiencias digitales, videojuegos y exploración de nuevas tecnologías. Incluye una pequeña demo de reflejos original, no el juego Michi Salta.",
    tags: ["Interactividad", "Videojuegos", "Diseño"],
  },
];
export const career = [
  {
    period: "Octubre 2023 – actualidad",
    role: "Jefe de Control Interno del Registro de Contratistas y Consultores",
    org: "Ministerio de Obras Públicas · Dirección General de Obras Públicas (DGOP)",
    body: "Lidero el control interno y la mejora continua en el Registro. Coordino con distintas unidades la gestión de riesgos, el seguimiento de indicadores y la modernización de procesos. Trabajo en automatización, integración, gobernanza de datos, seguridad e iniciativas de inteligencia artificial.",
  },
  {
    period: "2022–2023",
    role: "Ingeniero Sénior – Analista de Padrón y Registro Electoral",
    org: "Servicio Electoral de Chile (Servel)",
    body: "Gestioné información de un padrón nacional de aproximadamente 17 millones de registros y su historial. Implementé procesos ETL e interoperabilidad con otros organismos públicos, con validaciones y trazabilidad para cientos de miles de transacciones. Preparé información para auditorías y apoyé la operación previa a elecciones.",
  },
  {
    period: "2020–2022",
    role: "Consultor Independiente en Tecnología y Arquitectura de Soluciones",
    org: "Consultoría independiente",
    body: "Evalué alternativas y diseñé soluciones para empresas y particulares. Trabajé en una solución de boleta electrónica con equipos POS móviles y diseñé e implementé una red inalámbrica para una piscicultura rural.",
  },
  {
    period: "2012–2020",
    role: "Jefe de Proyectos de TI",
    org: "Comisión Ingresa · Comisión Administradora del Sistema de Créditos para Estudios Superiores",
    body: "Durante ocho años coordiné equipos técnicos, áreas usuarias y proveedores, desde el análisis hasta las pruebas y el despliegue. Gestioné entregables, licencias, plazos, presupuestos y riesgos. Participé desde el origen en la concepción de las plataformas de cesantía y contingencia y fui su encargado técnico junto con profesionales de otras áreas.",
  },
  {
    period: "2010–2012",
    role: "Ingeniero de Software",
    org: "Instituto de Informática Educativa (IIE) · Universidad de La Frontera, Temuco",
    body: "En mi primer trabajo profesional desarrollé software para proyectos de educación y gestión. Participé en sistemas para evaluaciones SEP y en el seguimiento de compras para Codelco. Analicé requerimientos, diseñé componentes y trabajé con Java, PHP y .NET.",
  },
];
export const education = [
  [
    "Marzo – septiembre 2026",
    "Diplomado en Ethical Hacking, Ciberseguridad y Seguridad de la Información",
    "Pontificia Universidad Católica de Chile",
  ],
  [
    "Abr – dic 2014",
    "Diploma en Gestión y Evaluación de Proyectos Informáticos",
    "Universidad de Chile",
  ],
  ["Marzo 2010", "Ingeniería Informática", "Universidad de La Frontera"],
  [
    "Marzo 2009",
    "Licenciatura en Ciencias de la Ingeniería",
    "Universidad de La Frontera",
  ],
];
export const datasets = {
  operacion: [
    ["Ingresadas", 82],
    ["En revisión", 47],
    ["Finalizadas", 68],
  ],
  calidad: [
    ["Completas", 92],
    ["Observadas", 31],
    ["Corregidas", 74],
  ],
  digital: [
    ["Digitales", 88],
    ["Integradas", 64],
    ["Manuales", 23],
  ],
};
export const knowledge = [
  {
    keys: ["proyecto", "lider", "gestión", "gestion", "ingresa", "presupuesto"],
    answer:
      "Jefe de Proyectos de TI en Comisión Ingresa entre 2012 y 2020: equipos multidisciplinarios, proveedores, presupuestos, plazos y riesgos.",
  },
  {
    keys: ["seguridad", "hacking", "ciber", "iso"],
    answer:
      "Auditor Interno ISO 27001 y diplomado en Ethical Hacking, Ciberseguridad y Seguridad de la Información en la Pontificia Universidad Católica de Chile (2026).",
  },
  {
    keys: ["servel", "electoral", "etl", "padron"],
    answer:
      "Ingeniero Sénior en Servel en 2022–2023, con responsabilidades en padrones nacionales, procesos ETL y sistemas críticos.",
  },
  {
    keys: ["mop", "actual", "registro"],
    answer:
      "Jefe de Control Interno del Registro de Contratistas y Consultores, MOP–DGOP, desde octubre de 2023.",
  },
  {
    keys: ["estudio", "universidad", "formación", "formacion"],
    answer:
      "Ingeniería Informática y Licenciatura en Ciencias de la Ingeniería, UFRO; formación de posgrado en gestión de proyectos (Universidad de Chile) y ciberseguridad (UC).",
  },
];
export function answerQuestion(q) {
  const s = q.toLowerCase();
  return (
    knowledge.find((k) =>
      k.keys.some((w) => (w === "ia" ? /\bia\b/.test(s) : s.includes(w))),
    )?.answer ||
    "No tengo información verificada sobre esa pregunta. Puedes explorar la trayectoria y formación en el perfil profesional."
  );
}

// Public-facing case studies. Descriptions intentionally omit internal endpoints,
// identifiers, personal data, production configurations and unpublished metrics.
export const cases = [
  {
    id: "certificates",
    district: "architecture",
    status: "Desarrollo de plataforma",
    title: "Certificados digitales y confianza",
    summary:
      "Modernización de la generación y consulta de certificados de proveedores, con foco en integridad documental y seguridad de aplicaciones.",
    challenge:
      "Evitar que parámetros manipulables comprometan el contenido de un documento y simplificar su emisión.",
    approach:
      "Validación de datos del lado servidor, controles de acceso y reintentos, generación de documentos y políticas de seguridad web.",
    value: "Integridad del documento y una experiencia de uso más consistente.",
    tech: [".NET", "Seguridad web", "Documentos digitales"],
  },
  {
    id: "register",
    district: "architecture",
    status: "Modernización de sistemas",
    title: "Gestión del Registro de Contratistas",
    summary:
      "Reingeniería de herramientas para la gestión y revisión de solicitudes, con interfaces renovadas y controles de trazabilidad.",
    challenge:
      "Reducir la dependencia de procesos legados y evitar duplicidad operativa.",
    approach:
      "Separación de responsabilidades, validaciones transversales, auditoría de operaciones y evolución incremental del flujo de trabajo.",
    value:
      "Mejor visibilidad de las operaciones y mayor consistencia del proceso.",
    tech: [".NET MVC", "SQL Server", "Auditoría"],
  },
  {
    id: "interoperability",
    district: "architecture",
    status: "Propuesta de arquitectura",
    title: "Interoperabilidad entre plataformas",
    summary:
      "Diseño de una integración entre sistemas de gestión para evitar el traspaso manual y las divergencias de estado.",
    challenge:
      "Dos plataformas administran información relacionada con diferentes responsabilidades.",
    approach:
      "Definición de fuentes maestras, contratos de servicios, sincronización idempotente y conciliación de eventos.",
    value:
      "Objetivo: disminuir reprocesos y facilitar la trazabilidad; sin cifras de impacto verificadas.",
    tech: ["API", "Integración", "Datos maestros"],
  },
  {
    id: "secure",
    district: "security",
    status: "Experiencia y especialización",
    title: "Seguridad de la información aplicada",
    summary:
      "Enfoque de seguridad desde el diseño de sistemas y experiencia institucional en seguridad de la información.",
    challenge:
      "Proteger aplicaciones y datos sin comprometer la continuidad operativa.",
    approach:
      "Validación de entradas, mínimo privilegio, cabeceras HTTP, revisión de riesgos y registro de eventos.",
    value:
      "Controles preventivos y capacidad de detección; no se afirma una certificación institucional.",
    tech: ["Ethical Hacking", "OWASP", "Gestión de riesgos"],
  },
  {
    id: "rag",
    district: "ai",
    status: "Exploración tecnológica",
    title: "Asistente documental especializado",
    summary:
      "Experimentación con recuperación de información y generación de respuestas fundamentadas en documentación normativa.",
    challenge:
      "Encontrar información pertinente en documentos extensos y reducir respuestas sin evidencia.",
    approach:
      "Indexación, búsqueda semántica, recuperación de fragmentos y respuestas con referencias a las fuentes.",
    value:
      "Objetivo: facilitar el acceso al conocimiento y la revisión documental.",
    tech: ["RAG", "OpenSearch", "Ollama"],
  },
  {
    id: "maps",
    district: "data",
    status: "Visualización y datos",
    title: "Mapa interactivo de proveedores",
    summary:
      "Exploración geográfica de información de proveedores con filtros por región y especialización.",
    challenge:
      "Hacer accesible información distribuida y facilitar su consulta territorial.",
    approach:
      "Preparación de datos, filtros combinables, visualización geográfica y exportación de resultados.",
    value:
      "Consulta más directa y reutilización de datos; sin publicar registros reales en este portafolio.",
    tech: ["GIS", "ETL", "SQL", "Exportación"],
  },
  {
    id: "graph",
    district: "data",
    status: "Herramienta de exploración",
    title: "Vínculos empresariales",
    summary:
      "Visualización de relaciones entre organizaciones mediante grafos navegables.",
    challenge:
      "Comprender relaciones complejas sin depender exclusivamente de planillas.",
    approach:
      "Normalización de identificadores, representación de nodos y aristas y expansión interactiva de relaciones.",
    value:
      "Facilita el análisis visual; no implica una calificación de riesgo de las organizaciones.",
    tech: ["Grafos", "SQLite", "Visualización"],
  },
  {
    id: "control",
    district: "public",
    status: "Gestión y control interno",
    title: "Procesos con trazabilidad",
    summary:
      "Desarrollo de mecanismos para seguimiento de solicitudes, control de operaciones y medición de procesos.",
    challenge:
      "Identificar etapas, responsabilidades y evidencias en procesos administrativos.",
    approach:
      "Mapeo de flujos, indicadores, controles de operación y automatización de tareas repetitivas.",
    value:
      "Objetivo: aumentar la visibilidad de la gestión y apoyar decisiones informadas.",
    tech: ["Control interno", "Indicadores", "Automatización"],
  },
  {
    id: "creative",
    district: "creative",
    status: "Proyectos creativos",
    title: "Michi Salta y experiencias educativas",
    summary:
      "Exploración del desarrollo de videojuegos web y de experiencias interactivas orientadas al aprendizaje.",
    challenge:
      "Comunicar ideas de manera entretenida y accesible a distintos públicos.",
    approach:
      "Diseño de mecánicas, interfaces, animaciones por fotogramas y desarrollo incremental.",
    value:
      "Interacción como herramienta de aprendizaje y experimentación tecnológica.",
    tech: ["Videojuegos web", "Diseño", "Interactividad"],
  },
];
export const principles = [
  [
    "Diseñar con propósito",
    "Entender el problema antes de elegir una solución técnica.",
  ],
  [
    "Seguridad desde el diseño",
    "Considerar riesgos, integridad de datos y trazabilidad desde el inicio.",
  ],
  [
    "Evolución sostenible",
    "Priorizar soluciones mantenibles, interoperables y verificables.",
  ],
];

export const certifications = [
  "Auditor Interno ISO 27001",
  "Business Intelligence Foundation Professional Certification (BIFPC™)",
  "Scrum Foundation Professional Certificate (SFPC™)",
  "Lean Six Sigma White Belt Professional Certification (LSSWBPC™)",
];
