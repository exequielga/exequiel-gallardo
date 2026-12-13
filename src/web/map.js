import { rooms, projects, profile, discoveries, career } from "./data.js";
import { keys, seen, saveProgress } from "./progress.js";
const labels = [
  "Ingeniería",
  "Dirección",
  "Arquitectura",
  "Datos",
  "Seguridad",
  "Transformación",
  "Innovación",
];
const links = [
  [0, 3],
  [0, 2],
  [0],
  [1, 5],
  [1, 4],
  [1, 5],
  [2, 6],
  [2, 4],
  [2],
  [0, 3],
  [3, 4],
  [3, 6],
  [1, 5],
  [5, 2],
  [3, 6],
];
const cases = [
  ["sep", "compras"],
  ["cesantia", "contingencia"],
  ["boleta", "rural"],
  ["electoral", "graph"],
  ["certificates", "electoral"],
  ["register", "simulator"],
  ["rag", "creative", "hormigon", "michis"],
].map((ids) => ids.map((id) => projects.find((p) => p.id === id)));
const stages = ["UFRO", "Ingresa", "Consultoría", "Servel", "MOP"];
const ys = [28, 89, 150, 211, 272],
  xs = labels.map((_, i) => (300 * (i + 0.5)) / labels.length);
export function mapPanel(show, updated, selected = 0) {
  show(
    "Trayectoria · " + seen.size + " de 15 hallazgos",
    `<h2 id="title">Mapa de competencias</h2>
 <p>Selecciona una competencia. Las líneas continuas indican conexiones que ya exploraste.</p>
 <div class="matrix">
 <div class="stages">${stages.map((s, i) => `<a href="/?etapa=${i + 1}"><img src="/assets/iconos${i}.webp" alt="">${s}</a>`).join("")}</div>
 <svg viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true"></svg>
 <div class="skills">${labels.map((s, i) => `<button data-skill="${i}">${s}</button>`).join("")}</div>
 </div><div id="evidence" aria-live="polite"></div>
 <div class="actions"><a href="/assets/cv-exequiel-gallardo.pdf" download class="btn">Descargar CV ↓</a><a class="btn solid" href="${profile.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div>
 <button id="reset">Reiniciar recorrido</button>`,
  );
  const buttons = document.querySelectorAll("[data-skill]");
  function select(s) {
    buttons.forEach((button, i) =>
      button.setAttribute("aria-pressed", s === i),
    );
    let edges = "",
      items = "";
    rooms.forEach((r, i) => {
      for (let j = 0; j < labels.length; j++) {
        const ids = keys
          .slice(i * 3, i * 3 + 3)
          .filter((_, k) => links[i * 3 + k].includes(j));
        if (!ids.length) continue;
        const on = ids.some((id) => seen.has(id));
        const path = `<path class="${on ? "lit " : ""}${s === j ? "selected" : ""}" d="M0 ${ys[i]} C145 ${ys[i]} 155 ${xs[j]} 300 ${xs[j]}"/>`;
        edges = s === j ? edges + path : path + edges;
        if (j === s)
          items += `<li><a href="/perfil.html#etapa-${i + 1}">${stages[i]} ↗</a> · ${career[4 - i].role}<br>${career[4 - i].summary}<br> ${ids.map((id) => (seen.has(id) ? "✓ " : "") + discoveries[id][0]).join(" · ")} · <a href="/?etapa=${i + 1}&guia=${ids[0]}">Recorrer →</a></li>`;
      }
    });
    document.querySelector(".matrix svg").innerHTML = edges;
    document.querySelector("#evidence").innerHTML =
      `<h3>${labels[s]}</h3><ul>${items}</ul><strong>Casos relacionados</strong><div>${cases[s].map((n) => `<a href="/casos/${n.id}.html">${n.title} ↗</a>`).join(" · ")}</div>`;
  }
  buttons.forEach((b, i) => (b.onclick = () => select(i)));
  select(selected);
  document.querySelector("#reset").onclick = () => {
    if (confirm("¿Borrar el progreso de las cinco etapas en este navegador?")) {
      seen.clear();
      saveProgress();
      updated?.();
      mapPanel(show, updated);
    }
  };
}
