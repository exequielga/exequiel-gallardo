import { galeria } from "./evidencias.js";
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
const footer = `${readingRail}<footer id="contacto" data-luz="oficina"><div class="wrap credencial"><img loading="lazy" class="retrato" alt="" width="104" height="104" src="/assets/ega/rostro5.webp"><div><span class="mono">EGA · ${profile.location}</span><h2>Contacto profesional</h2><p>${profile.name} · Ingeniero Informático</p><div class="correo"><a href="mailto:${profile.email}">${profile.email}</a><button class="js" id="copiar">Copiar correo</button></div><small role="status" id="respuesta"></small></div><div class="actions">${contact}${download}</div></div></footer>`;
const intereses = `<section id="intereses" class="wrap"><span class="mono">04 / Tiempo libre</span><h2>Fuera del trabajo</h2><button class="btn js" data-ambiente aria-pressed="true">Pausar paisajes</button>
<div class="mar">${[
  [
    "detector",
    "Detección de metales",
    "Con auriculares y detector en la playa al atardecer.",
    "Me gusta recorrer la arena con el detector y escuchar cómo cambia la señal.",
  ],

  [
    "sup",
    "SUP · Stand up paddle",
    "Remando de pie sobre una tabla en aguas tranquilas.",
    "También disfruto de estar sobre el agua, de pie en la tabla, avanzando a remo.",
  ],
]
  .map(
    ([id, title, alt, note]) =>
      `<article><div class="paisaje ${id}" data-lugar="${id}"><img src="/assets/archivo/${id}.webp" loading="lazy" decoding="async" alt="${alt}" width="1252" height="412"><canvas width="860" height="283" aria-hidden="true"></canvas></div><h3>${title}</h3><p>${note}</p></article>`,
  )
  .join("")}</div></section>`;
const names = ["inicio", "ufro", "ingresa", "estudio", "servel", "mop"];

const casePath = (p) => "/casos/" + p.id + ".html";
const portada = (p) =>
  `<figure><img src="/assets/archivo/${p.id}.webp" alt="${p.alt}" width="498" height="322" loading="lazy"><figcaption>${galeria[p.id] ? ([0, 5].includes(p.stage) && ["michis", "hormigon"].includes(p.id) ? "Montaje del juego" : "Recreación pixel art") : "Ilustración conceptual"}</figcaption></figure>`;
const projectLinks = (stage) =>
  projects
    .filter((p) => p.stage === stage)
    .map((p) => `<a href="${casePath(p)}">${p.title} ↗</a>`)
    .join(" · ");
const spotlight = destacados
  .map(
    (p) =>
      `<a class="feature" href="${casePath(p)}">${portada(p)}<span class="mono">${p.label}</span><h3>${p.title} ↗</h3></a>`,
  )
  .join("");
const rows = career
  .map(
    (job, i) =>
      `<article class="job" id="etapa-${5 - i}"><div><img loading="lazy" width="240" height="120" alt="" src="/assets/mini-${names[5 - i]}.webp"><a title="${job.summary}" href="/?etapa=${5 - i}">Explorar la etapa →</a></div><div><span class="period">${job.period}</span><h3>${job.role}</h3><strong>${job.org}</strong><p>${job.body}</p><div class="relacion">${projectLinks(5 - i)}</div></div></article>`,
  )
  .join("");
const cases = projects
  .map(
    (p, i) =>
      `<a class="project" data-periodo="${p.stage}" href="${casePath(p)}"><div><span class="mono">${p.number} / ${p.label}</span><small>${p.fechaReferencia || "Personal · sin fecha"} · ${p.status}</small><h3>${p.title} ↗</h3><p>${p.summary}</p></div>${portada(p)}</a>`,
  )
  .join("");
export const reading =
  head("Perfil ejecutivo · " + profile.name) +
  `
<main id="contenido" class="reading">
<section class="bio wrap"><div><span class="mono">Perfil ejecutivo</span><h1>Exequiel<br>Gallardo Avila</h1><p>${profile.description}</p><div class="actions"><button class="btn solid js" data-map>${icon("mapa")} Mapa de competencias</button>${contact}</div></div>
<aside><span class="mono">Mi recorrido</span><h2>${profile.headline}</h2><p>Ocho años dirigiendo proyectos de TI en Comisión Ingresa. En Servel trabajé con un padrón de aproximadamente 17 millones de registros y su historial. Soy Auditor Interno ISO 27001.</p><a href="/perfil.html#sintesis">Leer la presentación breve ↓</a> · <a href="#intereses">Fuera del trabajo ↓</a></aside></section>
<section id="sintesis" class="wrap sintesis"><span class="mono">Presentación breve</span><h2>Decisiones que conectan mis proyectos</h2><p>Empecé desarrollando software en Temuco. Al dirigir proyectos en Comisión Ingresa, aprendí a traducir las necesidades de las personas en decisiones técnicas junto a equipos de distintas áreas. En Servel, la prioridad era poder explicar el origen de cada cambio en los datos.</p><p>Hoy lidero el control interno en el Registro de Contratistas y Consultores del MOP. Para decidir qué automatizar, primero identifico quién decide, qué información necesita y qué evidencia debe quedar.</p><div class="destacados">${spotlight}</div><div class="actions"><a class="btn solid" href="/perfil.html#proyectos">Ver los ${projects.length} casos ↓</a>${download}<a href="/perfil.html#contacto">Contacto ↓</a></div></section>
<section class="paper" id="trayectoria"><div class="wrap"><img src="/assets/mark-dark.svg" width="52" height="21" alt="EGA"> <span class="mono">01 / Experiencia</span><h2>Trayectoria profesional</h2>${rows}</div></section>
<section class="wrap" id="proyectos"><span class="mono">02 / Archivo de proyectos</span><h2>Proyectos</h2><p>Los períodos indican cuándo participé en cada institución. Los proyectos personales se presentan sin fecha de lanzamiento.</p>
<div id="filtrar" class="js"><div class="tipos">${["Todos", "Institucionales", "Personales"].map((t, i) => `<button data-tipo="${["todos", "institucional", "personal"][i]}" aria-pressed="${!i}">${t}</button>`).join("")}</div><label>Etapa <select id="periodo"><option value="*">Todas</option>${["Laboratorio personal", "IIE · UFRO", "Comisión Ingresa", "Consultoría", "Servel", "MOP"].map((title, i) => `<option value="${i}">${title}</option>`).join("")}</select></label><span role="status" id="cantidad">${projects.length} casos</span></div>
<div class="coleccion">${cases}</div></section>
<section id="formacion"><div class="wrap"><div class="biblioteca" data-luz="biblioteca"><span class="mono">03 / Biblioteca profesional</span><h2>Estudios y credenciales</h2></div><div class="credentials"><div><h2>Formación</h2>${education.map(([time, name, org]) => `<article><span class="period">${time}</span><h3>${name}</h3><p>${org}</p>${time.endsWith("2010") ? "<strong>Distinción Máxima</strong>" : time.endsWith("2009") ? "<strong>Distinción</strong>" : ""}</article>`).join("")}</div><div><h2>Certificaciones</h2>${certifications.map((c) => `<article><h3>${c}</h3></article>`).join("")}</div></div></div></section>
${intereses}</main>${footer}${dialog}<script type="module" src="/profile-map.js"></script></body></html>`;
function evidence(p) {
  const items = galeria[p.id];
  if (!items)
    return `<section class="wrap evidencia"><h2>Evidencia disponible</h2><p>Descripción del trabajo y de las decisiones técnicas. La portada es una ilustración conceptual.</p></section>`;
  return `<section class="wrap evidencia" aria-labelledby="evidencia"><span class="mono">Vistas de la aplicación</span><h2 id="evidencia">Capturas auténticas</h2><p>${p.stage === 2 ? "Interfaz actual del servicio. Mi participación corresponde a 2012–2020." : "Vistas de la versión pública. Selecciona una para examinar sus detalles."}</p>
<div class="galeria">${items.map(({ src, alt }, i) => `<a href="${src}"><img src="${src}" loading="lazy" decoding="async" alt="${alt}"><span>0${i + 1} · ${alt} ↗</span></a>`).join("")}</div></section>
<dialog id="visor" aria-labelledby="leyenda"><div class="bar"><span class="mono" id="indice"></span><button aria-label="Cerrar" class="square" id="cerrar">${icon("close")}</button></div><div class="zoom" tabindex="0" role="region" aria-label="Detalle de captura"><img alt=""></div><p id="leyenda" aria-live="polite"></p><div class="accionesVisor"><button id="anterior">← Anterior</button><button id="ampliar" aria-pressed="false">Ampliar</button><button id="siguiente">Siguiente →</button></div></dialog><script type="module" src="/galeria.js"></script>`;
}
export function casePage(p, i) {
  const job = career[5 - p.stage];
  const next = projects[(i + 1) % projects.length];
  return (
    head(p.title + " · " + profile.name, false, p.summary) +
    `<main id="contenido" class="reading" data-stage="${p.stage}"><section class="wrap case"><a href="/perfil.html#proyectos">← Proyectos</a><div class="bio"><div><span class="mono">Caso ${p.number} / ${p.label}</span><h1>${p.title}</h1><p>${p.summary}</p><strong>${p.status}</strong>${p.link && [0, 2, 5].includes(p.stage) ? `<div class="actions"><a class="btn solid" href="${p.link}" target="_blank" rel="noopener noreferrer">${["michis", "hormigon"].includes(p.id) ? "Jugar en línea" : "Visitar plataforma pública"} ↗</a></div>` : ""}<p>${job ? job.org + " · " + job.period : "Laboratorio creativo"}</p></div>${portada(p)}</div></section>
 <section class="paper"><div class="wrap"><div class="facts">${[
   ["Desafío", p.challenge],
   ["Para quién", p.audience],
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
 <div class="actions">${p.link && [1, 4].includes(p.stage) ? `<a class="btn solid" href="${p.link}" target="_blank" rel="noopener noreferrer">Contexto institucional ↗</a>` : ""}${p.stage === 2 ? `<a href="https://portal.ingresa.cl/" rel="noopener noreferrer">Portal de Comisión Ingresa ↗</a><a href="https://portal.ingresa.cl/como-pagar/beneficios-del-pago-al-dia/${p.id === "cesantia" ? "suspension-por-cesantia" : "cuotas-10-de-tu-renta"}/">Condiciones del beneficio ↗</a>` : ""}${job ? `<a href="/?etapa=${p.stage}">Explorar etapa ↗</a>` : ""}<a href="${casePath(next)}">Siguiente caso · ${next.title} →</a></div></div></section>${evidence(p)}</main>${footer}</body></html>`
  );
}
