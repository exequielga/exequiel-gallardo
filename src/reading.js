import { readingRail } from "./rail.js";
import {
  profile,
  destacados,
  projects,
  career,
  certifications,
  education,
} from "./profile.js";
import { head, icon, download, contact, dialog } from "./layout.js";
const footer = `${readingRail}<footer id="contacto"><div class="wrap bar"><div><img alt="EGA" src="/assets/mark.svg" width="56" height="24"> <span class="mono">Santiago, Chile</span><h2>Contacto profesional</h2><p>EGA · Exequiel Gallardo Avila</p></div><div class="actions">${contact}${download}</div></div></footer>`;
const names = ["inicio", "ufro", "ingresa", "estudio", "servel", "mop"];

const casePath = (p) => "/casos/" + p.id + ".html";
const diagrams = [
  ["Solicitud", "Validación", "Certificado"],
  ["Ingreso", "Revisión", "Historial"],
  ["Territorio", "Filtros", "Licitaciones"],
  ["Antecedentes", "Reglas", "Orientación"],
  ["Consulta", "Fragmentos", "Referencias"],
  ["Organización", "Vínculo", "Red"],
  ["Responsable", "Acción", "Evidencia"],
  ["Gesto", "Respuesta", "Aprendizaje"],
  ["Pauta", "Respuestas", "Revisión"],
  ["Solicitud", "Estados", "Seguimiento"],
  ["Solicitud", "Respaldo", "Revisión"],
  ["Renta", "Comparación", "Solicitud"],
  ["Venta", "POS móvil", "Boleta"],
  ["Enlace", "Prioridad", "Wi-Fi"],
  ["Origen", "Control", "Territorio"],
];
function diagram(i) {
  const shapes = [
    '<path d="M-16-23H6l10 10v36h-32zM6-23v10h10M-9-4H9m-18 7H9m-18 7H3"/>',
    '<path d="M-23 0l23-20L23 0 0 20zM-8-1l6 6L9-6"/>',
    '<circle r="21"/><path d="M-10 0l7 8 13-16"/>',
    '<path d="M-22-14l15-6L7-14l15-6v35L7 21l-14-6-15 6zM-7-20v35M7-14v35"/>',
    '<path d="M-20-12H20m-40 12H20m-40 12H20M-9-18v12m19 0V6M-4 6v12"/>',
    '<circle r="15" cx="-4" cy="-4"/><path d="M6 6l15 15"/>',
    '<path d="M-18-10L0-17l18 7v22L0 21l-18-9zM0 21V-2l18-8M0-2l-18-8"/>',
    '<circle r="6" cy="-17"/><circle r="6" cy="14" cx="-18"/><circle r="6" cy="14" cx="18"/><path d="M-4-12L-15 9M4-12L15 9M-12 14H12"/>',
    '<path d="M-20 16v-8h8v8zM-4 16V-3h8v19zm16 0v-34h8v34z"/>',
  ];
  const order = [
    [0, 1, 2],
    [0, 5, 8],
    [3, 4, 5],
    [0, 4, 2],
    [5, 6, 0],
    [6, 7, 7],
    [7, 1, 0],
    [1, 6, 8],
    [0, 4, 5],
    [0, 7, 2],
    [0, 6, 5],
    [8, 4, 0],
    [6, 1, 0],
    [7, 4, 7],
    [0, 5, 3],
  ][i];
  return `<figure><svg viewBox="0 0 450 142" role="img" aria-label="${diagrams[i].join(", ")}"><g stroke="currentColor" fill="none" stroke-width="2"><path d="M105 58H195l-7-6m7 6-7 6M255 58h90l-7-6m7 6-7 6" stroke-dasharray="4 3"/>${order.map((s, j) => `<g transform="translate(${75 + j * 150} 58)">${shapes[s]}</g>`).join("")}</g>${diagrams[i].map((s, j) => `<text x="${75 + j * 150}" y="119" fill="currentColor" font-size="16" text-anchor="middle">${s}</text>`).join("")}</svg><figcaption>Esquema conceptual</figcaption></figure>`;
}
const projectLinks = (stage) =>
  projects
    .filter((p) => p.stage === stage)
    .map((p) => `<a href="${casePath(p)}">${p.title} ↗</a>`)
    .join(" · ");
const spotlight = destacados
  .map(
    (p) =>
      `<a class="feature" href="${casePath(p)}"><img loading="lazy" src="/assets/mini-${names[p.stage]}.webp" width="260" height="130" alt=""><span class="mono">${p.label}</span><h3>${p.title} ↗</h3></a>`,
  )
  .join("");
const rows = career
  .map(
    (job, i) =>
      `<article class="job" id="etapa-${5 - i}"><div><img loading="lazy" width="240" height="120" alt="" src="/assets/mini-${names[5 - i]}.webp"><a href="/?etapa=${5 - i}">Explorar la etapa →</a></div><div><span class="period">${job.period}</span><h3>${job.role}</h3><strong>${job.org}</strong><p>${job.body}</p><div class="relacion">${projectLinks(5 - i)}</div></div></article>`,
  )
  .join("");
const cases = projects
  .map(
    (p, i) =>
      `<a class="project" data-periodo="${p.stage}" href="${casePath(p)}"><div><span class="mono">${p.number} / ${p.label}</span><small>${p.status}</small><h3>${p.title} ↗</h3><p>${p.summary}</p></div>${diagram(i)}</a>`,
  )
  .join("");
export const reading =
  head("Perfil ejecutivo · " + profile.name) +
  `
<main id="contenido" class="reading">
<section class="bio wrap"><div><span class="mono">Perfil ejecutivo</span><h1>Exequiel<br>Gallardo Avila</h1><p>${profile.description}</p><div class="actions"><button class="btn solid js" data-map>${icon("mapa")} Mapa de competencias</button>${contact}</div></div>
<aside><span class="mono">Mi recorrido</span><h2>${profile.headline}</h2><p>Ocho años dirigiendo proyectos de TI en Comisión Ingresa. En Servel trabajé con un padrón de aproximadamente 17 millones de registros y su historial. Soy Auditor Interno ISO 27001.</p><a href="/perfil.html#sintesis">Leer la presentación breve ↓</a></aside></section>
<section id="sintesis" class="wrap sintesis"><span class="mono">Presentación breve</span><h2>Decisiones que conectan mis proyectos</h2><p>Empecé desarrollando software en Temuco. Al dirigir proyectos en Comisión Ingresa, aprendí a traducir las necesidades de las personas en decisiones técnicas junto a equipos de distintas áreas. En Servel, la prioridad era poder explicar el origen de cada cambio en los datos.</p><p>Hoy lidero el control interno en el Registro de Contratistas y Consultores del MOP. Para decidir qué automatizar, primero identifico quién decide, qué información necesita y qué evidencia debe quedar.</p><div class="destacados">${spotlight}</div><div class="actions"><a class="btn solid" href="/perfil.html#proyectos">Ver los ${projects.length} casos ↓</a>${download}<a href="/perfil.html#contacto">Contacto ↓</a></div></section>
<section class="paper" id="trayectoria"><div class="wrap"><img src="/assets/mark-dark.svg" width="52" height="21" alt="EGA"> <span class="mono">01 / Experiencia</span><h2>Trayectoria profesional</h2>${rows}</div></section>
<section class="wrap" id="proyectos"><span class="mono">02 / Casos profesionales</span><h2>Proyectos</h2><p>Desarrollos, herramientas y exploraciones. Los esquemas ilustran el enfoque de cada caso y no corresponden a sistemas oficiales.</p>
<div id="filtrar" class="js"><label>Etapa <select id="periodo"><option value="*">Todas</option>${["Laboratorio personal", "IIE · UFRO", "Comisión Ingresa", "Consultoría", "Servel", "MOP"].map((title, i) => `<option value="${i}">${title}</option>`).join("")}</select></label><span role="status" id="cantidad">${projects.length} casos</span></div>
${cases}</section>
<section class="paper" id="formacion"><div class="wrap"><span class="mono">03 / Estudios y credenciales</span><div class="credentials"><div><h2>Formación</h2>${education.map(([time, name, org]) => `<article><span class="period">${time}</span><h3>${name}</h3><p>${org}</p>${time.endsWith("2010") ? "<strong>Distinción Máxima · según mi CV histórico</strong>" : time.endsWith("2009") ? "<strong>Distinción · según mi CV histórico</strong>" : ""}</article>`).join("")}</div><div><h2>Certificaciones</h2>${certifications.map((c) => `<article><h3>${c}</h3></article>`).join("")}</div></div></div></section>
</main>${footer}${dialog}<script type="module" src="/profile-map.js"></script></body></html>`;
export function casePage(p, i) {
  const job = career[5 - p.stage];
  const next = projects[(i + 1) % projects.length];
  return (
    head(p.title + " · " + profile.name) +
    `<main id="contenido" class="reading" data-stage="${p.stage}"><section class="wrap case"><a href="/perfil.html#proyectos">← Proyectos</a><div class="bio"><div><span class="mono">Caso ${p.number} / ${p.label}</span><h1>${p.title}</h1><p>${p.summary}</p><strong>${p.status}</strong><p>${job ? job.org + " · " + job.period : "Proyecto personal"}</p></div>${diagram(i)}</div></section>
 <section class="paper"><div class="wrap"><div class="facts">${[
   ["Desafío", p.challenge],
   ["Mi aporte", p.role],
   ["Colaboración", p.team],
   ["Decisiones y solución", p.approach],
   ["Valor esperado", p.value],
   ["Herramientas y prácticas", p.tech.join(" · ")],
 ]
   .map(([k, v]) => `<article><h2>${k}</h2><p>${v}</p></article>`)
   .join(
     "",
   )}</div>${job ? `<p><a href="/perfil.html#etapa-${p.stage}">${job.role} ↗</a></p>` : ""}
 <div class="actions">${p.link ? `<a class="btn solid" href="${p.link}" target="_blank" rel="noopener noreferrer">${p.stage === 4 || p.stage === 1 ? "Contexto institucional" : "Visitar plataforma pública"} ↗</a>` : ""}${p.stage === 2 ? `<a href="https://portal.ingresa.cl/" rel="noopener noreferrer">Portal de Comisión Ingresa ↗</a><a href="https://portal.ingresa.cl/como-pagar/beneficios-del-pago-al-dia/${p.id === "cesantia" ? "suspension-por-cesantia" : "cuotas-10-de-tu-renta"}/">Condiciones del beneficio ↗</a>` : ""}${job ? `<a href="/?etapa=${p.stage}">Explorar etapa ↗</a>` : ""}<a href="${casePath(next)}">Siguiente caso · ${next.title} →</a></div></div></section></main>${footer}</body></html>`
  );
}
