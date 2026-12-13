export const juegos = [
  {
    id: "hormigon",
    stage: 5,
    label: "Educación / Juego",
    title: "Hormigón · Registro en acción",
    status: "Iniciativa educativa pública",
    link: "https://mopzaniarcc.pages.dev/",
    summary:
      "Un recorrido interactivo para acercar el Registro a los hijos de funcionarios durante las visitas guiadas del MOP.",
    challenge:
      "¿Cómo explicar el trabajo del Registro a niñas y niños que visitan el Ministerio?",
    role: "Trabajé en una experiencia lúdica para explicar qué hace el Registro de Contratistas y Consultores.",
    team: "El juego se plantea como apoyo para quienes acompañan las visitas guiadas.",
    approach:
      "Presentar el Registro a través de un juego de recorrido e infraestructura.",
    value:
      "Que las familias puedan conversar sobre el trabajo del Registro a partir de lo que exploran.",
    tech: ["Desarrollo interactivo", "Juego web"],
  },
  {
    id: "michis",
    stage: 0,
    label: "Juego / Plataformas",
    title: "Joso y Antu · ¡Salto de Michis!",
    status: "Proyecto personal",
    link: "https://juego-joso-antu.pages.dev/",
    summary:
      "Dos hermanos felinos protagonizan un juego de plataformas y saltos para jugar sin apuro.",
    challenge:
      "Dar personalidad a una mecánica sencilla de desplazamiento y salto.",
    role: "Desarrollé un juego web de plataformas en torno a Joso y Antu.",
    team: "Es parte de mi trabajo creativo independiente.",
    approach:
      "Combinar los saltos entre plataformas con una historia entre hermanos.",
    value: "Ofrecer una experiencia de juego breve y cercana.",
    tech: ["Videojuegos web", "Diseño de interacción"],
  },
];
const catalogo = {
  hormigon: [
    "Hijos de funcionarios y familias que visitan el MOP.",
    "Un pequeño personaje con casco cruza un puente entre montañas.",
  ],
  michis: [
    "Personas que disfrutan de los juegos de plataformas.",
    "Dos gatos saltan entre plataformas bajo la luna.",
  ],
  tenders: [
    "Contratistas, consultores y personas que buscan información territorial.",
    "Mapa conceptual de Chile con marcadores de ubicación.",
  ],
  certificates: [
    "Empresas y personas que necesitan acreditar una inscripción.",
    "Documento ilustrativo con una marca de verificación.",
  ],
  simulator: [
    "Personas interesadas en los requisitos del Registro de Contratistas.",
    "Maqueta de un puente sobre planos junto a un casco.",
  ],
  register: [
    "Unidades del Registro que intervienen en las solicitudes.",
    "Expedientes de colores en un archivador abierto.",
  ],
  rag: [
    "Equipos que necesitan contrastar una respuesta con su fuente.",
    "Documentos enlazados sobre una biblioteca.",
  ],
  graph: [
    "Equipos que analizan relaciones entre organizaciones.",
    "Nodos luminosos unen edificios en una ciudad.",
  ],
  control: [
    "Unidades responsables de revisar y seguir los procesos del Registro.",
    "Una lista de revisión sobre una mesa de reuniones.",
  ],
  creative: [
    "Personas que aprenden explorando y jugando.",
    "Palanca y botones de una máquina de videojuegos.",
  ],
  electoral: [
    "Equipos de gestión y revisión del padrón electoral.",
    "Análisis de un mapa en un centro de datos conceptual.",
  ],
  boleta: [
    "Comercios que necesitan emitir boletas desde un equipo móvil.",
    "Terminal portátil con rollo de papel.",
  ],
  rural: [
    "Personal de una piscicultura con conectividad limitada.",
    "Antena en una ladera junto a una piscicultura.",
  ],
  cesantia: [
    "Personas con crédito CAE en situación de cesantía o desempleo.",
    "Sobre con antecedentes y reloj de arena frente a una ventana.",
  ],
  contingencia: [
    "Personas que pagan el CAE y desean consultar una rebaja de cuota.",
    "Monedas y calculadora sobre una mesa.",
  ],
  sep: [
    "Equipos que trabajan en evaluación educativa.",
    "Hoja de evaluación y lápices frente a una pizarra.",
  ],
  compras: [
    "Equipos que requieren conocer el estado de compras para Codelco.",
    "Bodega de insumos con una faena minera al fondo.",
  ],
};
export const orden = Object.keys(catalogo);
export function clasificar(p, career) {
  const job = career[5 - p.stage];
  const [audience, alt] = catalogo[p.id];
  return {
    ...p,
    audience,
    alt,
    fechaReferencia: job?.period ?? null,
    precisionFecha: job ? "etapa" : "sin fecha",
    tipoFecha: job ? "participación profesional" : "sin confirmar",
    fuenteFecha: job ? "Trayectoria declarada" : "Sin fecha de desarrollo",
    estado: p.status,
    ordenEditorial: orden.indexOf(p.id),
  };
}
export const comparar = (a, b) =>
  (b.stage || 5) - (a.stage || 5) || a.ordenEditorial - b.ordenEditorial;
