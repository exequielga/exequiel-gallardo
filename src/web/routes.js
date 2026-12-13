// Polígonos de paso expresados como bandas en el suelo de cada ilustración.
// Cada intervalo bloquea el paso hasta la profundidad indicada.
const furniture = {
  inicio: [
    [72, 79, 83],
    [83, 95, 84],
  ],
  ufro: [
    [7, 19, 85],
    [32, 40, 86],
    [53, 62, 87],
  ],
  ingresa: [
    [7, 39, 86],
    [52, 62, 84],
  ],
  estudio: [
    [11, 26, 86],
    [37, 49, 87],
  ],
  servel: [
    [7, 18, 85],
    [44, 57, 87],
  ],
  mop: [
    [9, 18, 85],
    [29, 65, 86],
  ],
};
export const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
export const distance = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) * 0.5);
export function floorPlan(scene) {
  const { min, floor, npc, art } = scene;
  const blockers = [...furniture[art]];
  if (npc) blockers.push([npc[1] - 4, npc[1] + 4, floor + 1]);
  const topAt = (x) =>
    Math.max(
      floor - 5,
      ...blockers.filter(([a, b]) => x >= a && x <= b).map((r) => r[2]),
    );
  function valid(x, y) {
    x = clamp(x, min, art === "inicio" ? 90 : 91.5);
    return { x, y: clamp(y, topAt(x), floor + 4) };
  }
  // Comprobar la intersección del segmento con cada intervalo, incluyendo sus bordes.
  function clear(a, b) {
    const [l, r] = a.x < b.x ? [a, b] : [b, a];
    const y = (x) => l.y + ((r.y - l.y) * (x - l.x)) / (r.x - l.x || 1);
    return blockers.every(
      ([start, end, limit]) =>
        r.x < start ||
        l.x > end ||
        Math.min(y(Math.max(start, l.x)), y(Math.min(end, r.x))) >=
          limit - 0.0001,
    );
  }
  function route(from, to) {
    if (clear(from, to)) return [to];
    const forward = Math.sign(to.x - from.x);
    const via = blockers
      .flatMap(([l, r, depth]) => [
        { x: l - 0.2, y: depth + 0.2 },
        { x: r + 0.2, y: depth + 0.2 },
      ])
      .filter((p) => forward * (p.x - from.x) > 0 && forward * (to.x - p.x) > 0)
      .sort((a, b) => forward * (a.x - b.x));
    const candidates = [from, ...via.map((p) => valid(p.x, p.y)), to];
    const path = [];
    let i = 0;
    while (i < candidates.length - 1) {
      let j = candidates.length - 1;
      while (j > i && !clear(candidates[i], candidates[j])) j--;
      if (i === j)
        return [{ x: from.x, y: floor + 3 }, { x: to.x, y: floor + 3 }, to];
      path.push(candidates[j]);
      i = j;
    }
    return path;
  }
  function anchor(x) {
    const offset = x > 81 ? -4 : x < 22 ? 4 : -3.5;
    return valid(x + offset, floor - 2);
  }
  return { valid, clear, route, anchor, topAt };
}
