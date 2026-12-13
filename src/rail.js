import { rooms } from "./mundo.js";
const labels = [
  "IIE · UFRO",
  "Comisión Ingresa",
  "Consultoría independiente",
  "Servel",
  "Ministerio de Obras Públicas",
];
export function timeline(inWorld = false) {
  return `<button class="fold js" aria-controls="periodos" aria-expanded="${inWorld}" aria-label="${inWorld ? "Compactar" : "Ampliar"} trayectoria" title="${inWorld ? "Compactar" : "Ampliar"} trayectoria">⌄</button><div id="periodos" class="track" aria-label="Etapas profesionales" role="group">${rooms.map((r, i) => `<a href="${inWorld ? "/perfil.html#etapa-" + (i + 1) : "/?etapa=" + (i + 1)}" title="${r.place} · ${r.year}" data-room="${i}"><i></i><img fetchpriority="low" src="/assets/iconos${i}.webp" width="50" height="50" alt=""><div><span>${i === 4 ? "2023–Actualidad" : r.year}</span><strong>${labels[i]}</strong><small>${r.year.match(/\d{4}/)[0]}<b class="assist">${r.place}</b></small></div></a>`).join("")}</div>`;
}
export const readingRail = `<aside class="timeline reader compact" aria-label="Explorar la trayectoria">${timeline()}</aside>`;
