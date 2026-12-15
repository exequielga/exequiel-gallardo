import { officeSky } from "./cielo.js";
// Coordenadas de la capa de luz a 960 × 480. Todos los datos son ilustrativos.
function trace(ctx, points, phase, color) {
  const start = Math.floor(phase) % points.length;
  const a = points[start],
    b = points[(start + 1) % points.length],
    t = phase % 1;
  const x = Math.round(a[0] + (b[0] - a[0]) * t),
    y = Math.round(a[1] + (b[1] - a[1]) * t);
  ctx.fillStyle = color;
  ctx.fillRect(x - 1, y - 1, 3, 3);
  ctx.globalAlpha = 0.24;
  ctx.fillRect(x - 3, y - 3, 7, 7);
  ctx.globalAlpha = 1;
}
const routes = {
  estudio: [
    [738, 188],
    [766, 186],
    [797, 173],
    [835, 201],
    [796, 217],
    [753, 237],
  ],
  servel: [
    [888, 50],
    [874, 124],
    [859, 174],
    [855, 214],
    [839, 257],
    [838, 314],
    [874, 342],
  ],
  mop: [
    [780, 198],
    [839, 172],
    [862, 230],
    [906, 185],
    [863, 132],
  ],
};
export function illuminate(ctx, art, time) {
  const seconds = time / 1000;
  if (art === "inicio" || art === "mop") {
    // Destellos del ventanal sobre el suelo pulido y bruma del cielo.
    ctx.save();
    ctx.fillStyle = art === "inicio" ? "#ffc386" : "#bceefa";
    for (let i = 0; i < 19; i++) {
      ctx.globalAlpha = 0.055 + 0.046 * Math.sin(1.5 * seconds + i * 4);
      ctx.fillRect(315 + ((i * 137) % 372), 392 + i * 4, 8 + (i % 6) * 4, 2);
    }
    ctx.restore();
  }
  officeSky(ctx, art, seconds);
  if (art === "mop") {
    ctx.fillStyle = "#bffde8";
    for (let i = 0; i < 4; i++)
      ctx.fillRect(
        795,
        228 + i * 4,
        4 + Math.floor((i * 4 + seconds * 3) % 13),
        1,
      );
  }
  if (art === "ufro" || art === "estudio") {
    ctx.save();
    ctx.globalAlpha = 0.18 + 0.07 * Math.sin(seconds * 1.2);
    ctx.fillStyle = art === "ufro" ? "#ffecae" : "#90defb";
    for (let j = 0; j < 4; j++)
      ctx.fillRect(art === "ufro" ? 250 : 765, 404 + j * 6, 18 + j * 2, 1);
    ctx.restore();
  }
  if (routes[art]) trace(ctx, routes[art], seconds * 0.68, "#ceffff");
  if (art === "estudio") {
    // Tres lectores del banco de pruebas
    ctx.fillStyle = "#ffcf77";
    ctx.fillRect([72, 94, 116][Math.floor(seconds) % 3], 276, 3, 2);
  }
  if (art === "ingresa") {
    // Indicador junto a cada barra del tablero de coordinación.
    const i = Math.floor(seconds / 2) % 4;
    ctx.fillStyle = "#ffdd8a";
    ctx.fillRect([552, 607, 646, 664][i], [125, 141, 155, 171][i], 4, 3);
  }
  if (art === "servel") {
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = i % 3 === 0 ? "#ffc169" : "#73faff";
      ctx.globalAlpha = 0.45 + 0.42 * Math.sin(seconds * 2.2 + i * 7);
      ctx.fillRect(9 + (i % 4) * 42, 118 + i * 18, 4, 2);
    }
    ctx.globalAlpha = 1;
  }
  if (art === "inicio" || art === "ingresa") {
    const home = art === "inicio";
    ctx.save();
    ctx.beginPath();
    for (const [x, x2] of home
      ? [
          [386, 505],
          [515, 645],
          [657, 719],
        ]
      : [
          [48, 84],
          [93, 165],
          [174, 303],
          [316, 391],
        ]) {
      ctx.rect(x, home ? 233 : 132, x2 - x, home ? 99 : 59);
    }
    ctx.clip();
    for (let i = 0; i < 32; i++) {
      ctx.fillStyle =
        "rgba(255,213,145," + (0.45 + 0.42 * Math.sin(i + seconds)) + ")";
      ctx.fillRect(
        (home ? 439 : 83) + ((i * 29) % (home ? 232 : 220)),
        (home ? 249 : 143) + ((i * 19) % (home ? 84 : 63)),
        2,
        2,
      );
    }
    if (!home) {
      ctx.fillStyle = "#ffedb1";
      ctx.fillRect(50 + (Math.floor(seconds * 9) % 335), 178, 4, 1);
    }
    if (home) {
      const x = 390 + Math.floor((seconds * 13) % 270);
      if (Math.abs(x - 511) > 4 && Math.abs(x - 633) > 4) {
        ctx.fillStyle = "#ffe1bf";
        ctx.fillRect(x, 317, 3, 1);
        ctx.fillRect(x + 6, 317, 2, 1);
      }
    }
    ctx.restore();
  }
  if (art === "ufro" || art === "inicio") {
    const [x, y, w] = art === "ufro" ? [245, 254, 21] : [858, 243, 32];
    ctx.fillStyle = "rgba(99,255,167,.72)";
    for (let line = 0; line < 4; line++) {
      const len = 1 + ((line * 7 + Math.floor(seconds * 5)) % w);
      ctx.fillRect(x, y + line * 4, len, 1);
    }
  }
}
