import { juegos, clasificar, comparar } from "./archivo.js";
import {
  career,
  education,
  principles,
  cases,
  knowledge,
  certifications,
} from "./original-data.js";
export { career, education, principles, knowledge, certifications };
for (const [i, summary] of [
  "Lidero el control interno y la modernización de procesos del Registro.",
  "Mejoré la calidad de los datos para asignar locales de votación cercanos.",
  "Diseñé soluciones de conectividad rural y de emisión de boletas.",
  "Coordiné el desarrollo de dos plataformas de beneficios del CAE.",
  "Participé en sistemas de evaluación SEP y seguimiento de compras.",
].entries())
  career[i].summary = summary;
export const profile = {
  name: "Exequiel Gallardo Avila",
  location: "Santiago, Chile",
  linkedin: "https://www.linkedin.com/in/exequiel-gallardo-4b65a628b/",
  email: "exequielga@gmail.com",
  headline: "Liderazgo tecnológico y transformación digital.",
  description:
    "Ingeniero Informático con más de 16 años de trayectoria. Integro estrategia, dirección de proyectos, arquitectura de soluciones y seguridad de la información.",
};
const original = [
  {
    ...cases[0],
    number: "01",
    kind: "systems",
    label: "Ingeniería / Seguridad",
    link: "https://certificadosproveedores.mop.gob.cl/",
    title: "Certificados digitales de vigencia",
    status: "Plataforma pública",
    summary:
      "El servicio permite ingresar el RUT, elegir la inscripción y descargar un PDF oficial con código y QR de verificación.",
  },
  {
    ...cases[1],
    number: "02",
    kind: "workflow",
    label: "Arquitectura / Gestión",
    title: "Modernización de Gestión Registro",
  },
  {
    id: "tenders",
    number: "03",
    kind: "map",
    label: "Datos / Visualización",
    title: "Mapa público de contratistas y consultores",
    summary:
      "Consulta de empresas vigentes y licitaciones abiertas por territorio y registro, con filtros de especialidad y categoría según corresponda.",
    challenge: "Facilitar el acceso a información territorial de licitaciones.",
    approach: "Visualización geográfica, filtros e indicadores de consulta.",
    value: "Facilitar la exploración de oportunidades públicas.",
    status: "Plataforma pública",
    tech: ["GIS", "Datos", "Web"],
    link: "https://maparcc.mop.gob.cl/",
  },
  {
    id: "simulator",
    number: "04",
    kind: "calc",
    label: "Automatización / UX",
    title: "Simulador integral RCC",
    summary:
      "El Simulador de Obras permite estimar la experiencia en obras y la capacidad económica por separado o en una evaluación conjunta.",
    challenge: "Facilitar la comprensión de requisitos de contratación.",
    approach:
      "Reglas de evaluación y presentación de resultados referenciales.",
    value: "Orientar consultas preliminares antes de una evaluación oficial.",
    status: "Plataforma pública",
    tech: [".NET", "Reglas", "UX"],
    link: "https://simuladordeobrasrcc.mop.gob.cl/",
  },
  {
    ...cases[4],
    number: "05",
    kind: "ai",
    label: "IA / Conocimiento",
    title: "Inteligencia artificial documental",
  },
  {
    ...cases[6],
    number: "06",
    kind: "graph",
    label: "Datos / Grafos",
    title: "Vínculos empresariales",
  },
  {
    ...cases[7],
    number: "07",
    kind: "control",
    label: "Gestión / Control",
    title: "Procesos con trazabilidad",
  },
  {
    ...cases[8],
    number: "08",
    kind: "creative",
    label: "Laboratorio creativo",
    title: "Experiencias interactivas",
  },
];

const aportes = [
  [
    5,
    "Trabajé en la modernización de la emisión y consulta de certificados del Registro.",
    "La emisión y la revisión documental relacionan al Registro con quienes solicitan y consultan certificados.",
  ],
  [
    5,
    "Participé en la modernización de Gestión Registro, con foco en el seguimiento de solicitudes.",
    "Coordiné mejoras de procesos con las unidades del Registro.",
  ],
  [
    5,
    "Mi foco en este caso es la consulta territorial de información pública.",
    "La ficha describe la herramienta pública. No dispongo de un desglose de responsabilidades individuales.",
  ],
  [
    5,
    "Mi aporte se enmarca en la modernización de las herramientas de orientación del Registro.",
    "El simulador entrega una referencia para quienes consultan los requisitos. La evaluación formal corresponde al Registro.",
  ],
  [
    5,
    "Exploré la recuperación de fragmentos documentales para fundamentar las respuestas.",
    "Es una exploración técnica. La demostración usa documentos ficticios y búsqueda literal.",
  ],
  [
    5,
    "Exploré cómo navegar relaciones entre entidades con una representación gráfica.",
    "El ejemplo conceptual omite identidades y relaciones reales.",
  ],
  [
    5,
    "Lidero mejoras de control interno y seguimiento de los procesos del Registro.",
    "Coordino iniciativas con equipos de distintas unidades.",
  ],
  [
    0,
    "Experimenté con el diseño y el desarrollo de experiencias web interactivas.",
    "Proyecto creativo personal presentado aparte de mis responsabilidades institucionales.",
  ],
];
const casosDeTrayectoria = [
  {
    id: "sep",
    stage: 1,
    label: "Educación / Ingeniería",
    title: "Evaluaciones SEP",
    status: "Desarrollo en equipo",
    summary:
      "Sistemas para evaluaciones educativas en el IIE de la Universidad de La Frontera.",
    challenge:
      "Traducir necesidades de evaluación en funciones que el equipo pudiera implementar y revisar.",
    role: "Participé en el desarrollo de sistemas de evaluación SEP.",
    team: "Trabajé en el equipo de informática educativa en proyectos para el sector educacional.",
    approach:
      "Análisis de requerimientos y diseño de componentes para apoyar las evaluaciones.",
    value: "Facilitar la aplicación de criterios de evaluación consistentes.",
    tech: ["Requerimientos", "Diseño de componentes"],
    link: "https://www.iie.cl/",
  },
  {
    id: "compras",
    stage: 1,
    label: "Ingeniería / Procesos",
    title: "Seguimiento de compras para Codelco",
    status: "Desarrollo en equipo",
    summary: "Un proyecto de software para seguir el curso de una compra.",
    challenge: "Dar visibilidad al avance de las compras.",
    role: "Participé como ingeniero de software en el desarrollo del sistema.",
    team: "Trabajé desde el IIE de la UFRO en el proyecto para Codelco.",
    approach:
      "Seguimiento de las compras a lo largo del proceso. La secuencia interactiva es una interpretación didáctica.",
    value: "Facilitar la consulta del estado de una compra.",
    tech: ["Análisis funcional", "Desarrollo de software"],
  },
  {
    id: "cesantia",
    stage: 2,
    label: "Dirección TI / Servicios",
    title: "Suspensión de pago por cesantía",
    status: "Plataforma pública",
    summary:
      "Una vía para solicitar la suspensión de pago del CAE por cesantía o desempleo, sujeta a las condiciones del beneficio.",
    challenge:
      "Llevar la solicitud y sus antecedentes a un flujo digital comprensible.",
    role: "Como Jefe de Proyectos de TI participé desde el origen en la definición funcional de la solicitud y dirigí el trabajo técnico de la plataforma.",
    team: "Coordiné el trabajo técnico con profesionales de otras áreas de Comisión Ingresa.",
    approach:
      "Articular requerimientos, implementación, pruebas y despliegue con el circuito de solicitud y revisión.",
    value:
      "Que una persona pueda presentar su solicitud y seguir su tramitación.",
    tech: ["Gestión de proyectos", "Análisis funcional"],
    link: "https://cesantia.ingresa.cl/",
  },
  {
    id: "contingencia",
    stage: 2,
    label: "Dirección TI / Servicios",
    title: "Cuota contingente a la renta",
    status: "Plataforma pública",
    summary:
      "Permite solicitar una rebaja de la cuota del CAE al 10 % de la renta bruta promedio mensual del período pertinente, bajo las condiciones del beneficio.",
    challenge:
      "Explicar cómo se relacionan cuota y renta sin confundir la solicitud con una aprobación.",
    role: "Como Jefe de Proyectos de TI participé desde el origen en el diseño del proceso de postulación y asumí su dirección técnica.",
    team: "Trabajé con profesionales de distintas áreas para vincular las necesidades funcionales y técnicas.",
    approach:
      "Coordinar el diseño, las pruebas y la puesta en marcha de un canal de solicitud específico para la rebaja.",
    value: "Facilitar la presentación y revisión de antecedentes de renta.",
    tech: ["Coordinación técnica", "Pruebas funcionales"],
    link: "https://contingencia.ingresa.cl/",
  },
  {
    id: "boleta",
    stage: 3,
    label: "Arquitectura / Integración",
    title: "Boleta electrónica y POS móviles",
    status: "Selección y desarrollo",
    summary:
      "Selección de terminales móviles y desarrollo de una solución para emitir boletas electrónicas.",
    challenge:
      "Elegir equipos capaces de ejecutar la aplicación y operar con el servicio del SII.",
    role: "Evalué equipos POS y trabajé en la planificación y el desarrollo de la solución.",
    team: "En el proyecto coordinamos la selección del dispositivo con las necesidades de quienes emitirían boletas.",
    approach:
      "Comparar equipos, diseñar la emisión móvil y planificar la integración con el servicio del SII.",
    value: "Simplificar la emisión desde un dispositivo portátil.",
    tech: ["POS móviles", "Integración con SII"],
  },
  {
    id: "rural",
    stage: 3,
    label: "Redes / Arquitectura",
    title: "Conectividad para una piscicultura",
    status: "Implementación",
    summary:
      "Conectividad móvil y distribución local de internet en una zona rural.",
    challenge:
      "Resolver la falta de acceso a proveedores tradicionales en el lugar.",
    role: "Diseñé e implementé la red Wi-Fi y configuré reglas de calidad de servicio.",
    team: "La consultoría respondió a las necesidades de operación de una piscicultura.",
    approach:
      "Distribuir el enlace móvil por Wi-Fi y priorizar el tráfico con reglas QoS.",
    value:
      "Dar prioridad a las aplicaciones necesarias cuando el enlace se satura.",
    tech: ["Internet móvil", "Wi-Fi", "QoS"],
  },
  {
    id: "electoral",
    stage: 4,
    label: "Datos críticos / Territorio",
    title: "Padrón y calidad territorial",
    status: "Mejoras implementadas y propuesta",
    summary:
      "Interoperabilidad y calidad de información electoral en un padrón de aproximadamente 17 millones de registros.",
    challenge:
      "Mantener la coherencia del padrón y su historial ante actualizaciones de distintas fuentes.",
    role: "Implementé validaciones y mejoras en la asignación de locales cercanos mediante calidad de datos y análisis territorial.",
    team: "Trabajé con información intercambiada entre organismos públicos y preparé antecedentes para auditorías.",
    approach:
      "Integrar y conciliar lotes de datos. También propuse usar mapas para que las personas pudieran precisar su domicilio y mejorar la georreferenciación.",
    value:
      "Reducir ambigüedades territoriales y facilitar la revisión de cambios.",
    tech: ["ETL", "Interoperabilidad", "Análisis territorial"],
    link: "https://www.servel.cl/",
  },
];
export const projects = [
  ...original.map((p, i) => {
    const [stage, role, team] = aportes[i];
    return { ...p, stage, role, team };
  }),
  ...casosDeTrayectoria,
  ...juegos,
]
  .map((p) => clasificar(p, career))
  .sort(comparar)
  .map((p, i) => ({
    ...p,
    number: String(i + 1).padStart(2, "0"),
    value: p.value
      .replace(/^Objetivo: (.)/, (_, x) => x.toUpperCase())
      .replace("; no implica", ". No implica"),
  }));
export const destacados = [
  "cesantia",
  "contingencia",
  "electoral",
  "simulator",
].map((id) => projects.find((p) => p.id === id));
