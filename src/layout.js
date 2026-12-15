import { profile } from "./profile.js";
export const cv = "/assets/cv-exequiel-gallardo.pdf";
const paths = {
  briefcase: "M3 7h18v13H3zM8 7V4h8v3M3 12h18m-9-2v5",
  badge: "M6 3h12l3 3-1 10-8 5-8-5L3 6zM8 11l3 3 6-6",
  descargar: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  audio: "M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5",
  sonido: "M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6m3-9q6 6 0 12",
  mapa: "M4 5h5v5H4zM15 14h5v5h-5zM5 17h3M6 10v4m3-7h8v4M8 17h7",
  etapas: "M4 18h16M6 15V9m6 6V9m6 6V9M2 6l10-4 10 4zM2 21h20",
  perfil: "M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 1 0 0 9ZM4 21a8 6 0 0 1 16 0z",
  terminal: "M4 5l7 7-7 7m9 0h8",
  pin: "M12 22S4 13 4 9a8 8 0 0 1 16 0c0 4-8 13-8 13ZM12 12a3 3 0 1 0 0-6 3 3 0 1 0 0 6Z",
  right: "M3 12h18m-7-7 7 7-7 7",
  menu: "M3 6h18M3 12h18M3 18h18",
  play: "M6 4l13 8-13 8z",
  pause: "M7 4v16M17 4v16",
  expand: "M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",
  help: "M12 22a10 10 0 1 1 0-20 10 10 0 1 1 0 20ZM9 9a3 3 0 1 1 4 3q-1 0-1 2m0 2v1",
  code: "M8 7l-5 5 5 5m8-10 5 5-5 5M14 3l-4 18",
  route:
    "M5 9a3 3 0 1 0 0-6 3 3 0 1 0 0 6Zm14 12a3 3 0 1 0 0-6 3 3 0 1 0 0 6ZM8 6h10q6 6-1 6H6q-7 0-1 6h10",
  close: "M5 5l14 14M5 19 19 5",
};
export const icon = (id) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" class="icon" stroke="currentColor" stroke-width="1.8" fill="${id === "play" ? "currentColor" : "none"}"><path d="${paths[id]}"/></svg>`;
export const download = `<a class="btn cv" href="${cv}" download>${icon("descargar")}<span>Descargar CV</span></a>`;
export const contact = `<a class="btn solid" href="${profile.linkedin}" target="_blank" rel="noopener noreferrer">Conectar en LinkedIn ↗</a>`;
export function head(title, home = false, description = profile.description) {
  return `<!doctype html><html lang="es-CL"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>EGA · ${title}</title>
 <meta property="og:title" content="EGA · ${title}"><meta property="og:type" content="website"><meta property="og:description" content="${description.replaceAll('"', "&quot;")}"><meta property="og:image" content="/assets/social.jpg"><meta name="twitter:card" content="summary_large_image">
 <meta name="description" content="${description.replaceAll('"', "&quot;")}"><meta name="theme-color" content="#0b1019">
 <link rel="icon" href="/assets/sello.svg"><link rel="stylesheet" href="/styles.css">${home ? "" : '<link rel="stylesheet" href="/reading.css">'}<link rel="stylesheet" href="/panels.css"><link rel="stylesheet" href="/rail.css"><link rel="stylesheet" href="/edicion.css"><link rel="stylesheet" href="/viaje.css"><link rel="stylesheet" href="/etapa.css">
 <link rel="preload" as="font" type="font/woff2" href="/fonts/space-grotesk-wght.woff2" crossorigin>
 </head><body><a class="skip" href="#contenido">Saltar al contenido</a>
 <header><a class="brand" aria-label="EGA · Exequiel Gallardo Avila, inicio" href="/"><img src="/assets/mark.svg" width="77" height="34" alt="EGA"></a>
 <nav aria-label="Principal"><a href="/" ${home ? 'aria-current="page"' : ""}>Inicio</a>${["Trayectoria", "Proyectos", "Formación", "Contacto"].map((name, i) => `<a href="/perfil.html#${["trayectoria", "proyectos", "formacion", "contacto"][i]}">${name}</a>`).join("")}</nav>
 <div class="actions">${home ? `<div class="musica js"><button id="sound" class="square js" aria-label="Activar música" title="Activar música" aria-pressed="false">${icon("audio")}${icon("sonido")}</button><label hidden>Música y efectos <input id="volumen" type="range" min="0" max="100" value="20"></label><span role="status" id="avisoAudio"></span></div>` : `<button id="motion" class="square js" title="Pausar animaciones" aria-label="Animaciones" aria-pressed="true">${icon("pause")}${icon("play")}</button>`}<a class="contacto-corto" href="/perfil.html#contacto">Contacto</a>${download}<button id="menu" class="square js" aria-expanded="false" aria-label="Menú">${icon("menu")}</button></div></header>
 <script type="module" src="/nav.js"></script>`;
}
export const dialog = `<dialog aria-labelledby="title"><div class="bar"><img id="face" alt="" hidden><span class="mono" id="context"></span><button aria-label="Cerrar" id="close" class="square">${icon("close")}</button></div><div id="panel"></div></dialog>`;
