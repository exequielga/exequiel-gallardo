import { alternativa } from "./archivo.js";
// Lista cerrada de materiales aprobados para esta edición. No recorrer carpetas privadas.
export const galeria = {
  tenders: [
    {
      src: "/assets/evidencias/tenders/1.webp",
      alt: "Consulta de contratistas de obras mayores, menores y consultores",
      origin: "01-mapa-rcc.png",
    },
    {
      src: "/assets/evidencias/tenders/2.webp",
      alt: "Vista completa con filtros, mapa de Chile y directorio público",
      origin: "01-mapa-rcc-completa.png",
    },
  ],
  simulator: [
    {
      src: "/assets/evidencias/simulator/1.webp",
      alt: "Selección de experiencia, capacidad económica o evaluación conjunta",
      origin: "02-simulador-rcc.png",
    },
    {
      src: "/assets/evidencias/simulator/2.webp",
      alt: "Elección de registro para la simulación de obras",
      origin: "05-experiencia-obras-seccion-01.png",
    },
    {
      src: "/assets/evidencias/simulator/3.webp",
      alt: "Ingreso de antecedentes y partidas de una obra",
      origin: "05-experiencia-obras-seccion-02.png",
    },
    {
      src: "/assets/evidencias/simulator/4.webp",
      alt: "Selección de registro y período financiero",
      origin: "04-capacidad-economica.png",
    },
    {
      src: "/assets/evidencias/simulator/5.webp",
      alt: "Patrimonio según los estados financieros",
      origin: "08-capacidad-economica-rcc-seccion-02.png",
    },
    {
      src: "/assets/evidencias/simulator/6.webp",
      alt: "Reservas y declaración de retiro",
      origin: "08-capacidad-economica-rcc-seccion-03.png",
    },
  ],
  certificates: [
    {
      src: "/assets/evidencias/certificates/1.webp",
      alt: "Acceso con RUT, selección de inscripción y opciones de verificación",
      origin: "03-certificados-rcc-completa.png",
    },
  ],
  cesantia: [
    {
      src: "/assets/evidencias/cesantia/1.webp",
      alt: "Solicitud de suspensión por cesantía o desempleo, con el aviso cerrado",
      origin: "07-cesantia-ingresa-sin-aviso.png",
    },
  ],
  contingencia: [
    {
      src: "/assets/evidencias/contingencia/1.webp",
      alt: "Formulario de postulación a la rebaja y accesos a documentos e instructivo",
      origin: "06-contingencia-ingresa.png",
    },
  ],
  hormigon: [
    {
      src: "/assets/evidencias/hormigon/1.webp",
      alt: "Portada con Hormigón, el puente y las obras disponibles",
      origin: "09-mopzania-portada.png",
    },
    {
      src: "/assets/evidencias/hormigon/2.webp",
      alt: "Explicación de los requisitos de la misión",
      origin: "Playwright · mopzaniarcc-2",
    },
    {
      src: "/assets/evidencias/hormigon/3.webp",
      alt: "Partida de recolección de requisitos junto al río",
      origin: "Playwright · mopzaniarcc-6",
    },
  ],
  michis: [
    {
      src: "/assets/evidencias/michis/1.webp",
      alt: "Menú del juego con Joso y Antu en casa",
      origin: "10-joso-antu-canvas-1.png",
    },
    {
      src: "/assets/evidencias/michis/2.webp",
      alt: "Selección de protagonista y dificultad",
      origin: "Playwright · juego-joso-antu",
    },
    {
      src: "/assets/evidencias/michis/tutorial.webp",
      alt: "Tutorial de rebote y desplazamiento con Joso",
      origin: "Playwright · juego-joso-antu-2",
    },
    {
      src: "/assets/evidencias/michis/3.webp",
      alt: "Joso en pleno salto entre plataformas y peces",
      origin: "Playwright · juego-joso-antu-4",
    },
  ],
};
export const maestros = Object.fromEntries(
  Object.entries(galeria).map(([id, items]) => [
    id,
    {
      id,
      alt: alternativa(id),
      original: `arte/portadas/${id}.png`,
      web: `public/assets/archivo/${id}.webp`,
      referencias: items.map((i) => i.origin),
      procedencia:
        "Composición editorial EGA sobre recursos locales y vistas públicas revisadas",
      licencia:
        "Uso en el portafolio del titular. Se conservan los derechos de cada interfaz y juego.",
      estado: "Revisión visual V12",
    },
  ]),
);
