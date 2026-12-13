import sharp from "sharp";
import { mkdir, writeFile, access } from "node:fs/promises";
const path = "public/assets/ega";
await mkdir(path, { recursive: true });
const steps = {
  paso: [0, 1, 2, 3, 4, 5, 6, 7],
  reposo: [8, 9, 10, 11],
  giro: [12],
  espalda: [13],
  llegada: [8],
  indicar: [8, 12, 14, 15],
  consultar: [8, 12, 15, 14],
  freno: [2, 8],
};
const manifest = {
  size: 300,
  frames: [],
  direction: "derecha, reflejo horizontal para izquierda sin distintivo",
  origin: [150, 290],
  steps,
  pasoPorCiclo: 25,
  tiemposMs: {
    reposo: [1800, 900, 110, 1600],
    giro: 90,
    llegada: 110,
    interaccion: [55, 65, 160, 65],
  },
};

for (let stage = 1; stage <= 6; stage++) {
  const npc = stage === 6;
  const src = npc ? "arte/equipo.png" : "arte/ega" + stage + ".png";
  await access(src);
  const { width, height, hasAlpha } = await sharp(src).metadata();
  if (!hasAlpha) throw Error("Falta transparencia en " + src);
  const mounts = [];
  for (let i = 0; i < 16; i++) {
    const col = i % 4,
      row = Math.floor(i / 4),
      x = Math.round((col * width) / 4),
      y = Math.round((row * height) / 4);
    const w = Math.round(width / 4) - 1,
      h = Math.round(height / 4) - 1;
    const data = await sharp(src)
      .extract({ left: x, top: y, width: w, height: h })
      .ensureAlpha()
      .raw()
      .toBuffer();
    let minX = w,
      minY = h,
      maxX = 0,
      maxY = 0;
    // Solo la componente conexa principal. No trasladar ruido o restos de otra celda.
    const visited = new Uint8Array(w * h);
    let largest = [];
    for (let k = 0; k < w * h; k++) {
      if (visited[k] || data[k * 4 + 3] < 114) continue;
      const pixels = [k];
      visited[k] = 1;
      for (let n = 0; n < pixels.length; n++) {
        const j = pixels[n];
        for (const q of [j - 1, j + 1, j - w, j + w]) {
          if (!visited[q] && data[4 * q + 3] >= 114) {
            pixels.push(q);
            visited[q] = 1;
          }
        }
      }
      if (pixels.length > largest.length) largest = pixels;
    }
    const isolated = Buffer.alloc(data.length);
    const head = [];
    for (const j of largest) {
      data.copy(isolated, j * 4, j * 4, j * 4 + 4);
      const u = j % w,
        v = Math.floor(j / w);
      minX = Math.min(u, minX);
      minY = Math.min(v, minY);
      maxX = Math.max(u, maxX);
      maxY = Math.max(v, maxY);
      if (v > h * 0.05 && v < h * 0.2) head.push(u);
    }
    const center = head.reduce((a, b) => a + b, 0) / head.length;
    const pixels = sharp(isolated, {
      raw: { width: w, height: h, channels: 4 },
    }).extract({
      left: minX,
      top: minY,
      width: maxX - minX + 1,
      height: maxY - minY + 1,
    });
    const target = 280 - (!npc && i < 8 ? [4, 6, 3, 0][i % 4] : 0);
    const sprite = await pixels
      .resize({ height: target, kernel: "nearest" })
      .png()
      .toBuffer();
    const left = Math.round(
      150 -
        ((center - minX) * target) / (maxY - minY + 1) +
        (!npc && i < 8 ? 4 : 0),
    );
    const tile = await sharp({
      create: { width: 300, height: 300, channels: 4, background: "#0000" },
    })
      .composite([{ input: sprite, left, top: 290 - target }])
      .png()
      .toBuffer();
    mounts.push({ input: tile, left: col * 300, top: row * 300 });
    if (npc) continue;
    const raw = await sharp(tile).ensureAlpha().raw().toBuffer();
    let l = 300,
      t = 300,
      r = 0,
      b = 0;
    for (let pix = 0; pix < 90000; pix++)
      if (raw[pix * 4 + 3] > 0) {
        const x = pix % 300,
          y = Math.floor(pix / 300);
        l = Math.min(l, x);
        t = Math.min(t, y);
        r = Math.max(r, x);
        b = Math.max(b, y);
      }
    if (l < 6 || r >= 294 || t < 6 || b !== 289)
      throw Error("Margen o pie de " + stage + " / " + i);
    manifest.frames.push({
      stage,
      frame: i,
      x: col * 300,
      y: row * 300,
      bounds: [l, t, r, b],
      durationMs:
        i < 8 ? null : [1800, 900, 110, 1600, 90, 100, 160, 160][i - 8],
      distance: i < 8 ? 25 / 8 : 0,
      orientation: i === 12 ? "frente" : i === 13 ? "espalda" : "lateral",
    });
    if (i === 12)
      await sharp(tile)
        .extract({ left: 98, top: 10, width: 104, height: 104 })
        .webp({ quality: 96 })
        .toFile(path + "/rostro" + stage + ".webp");
    if (i === 8)
      await sharp(tile)
        .webp({ quality: 95 })
        .toFile(path + "/inicio" + stage + ".webp");
  }
  await sharp({
    create: { width: 1200, height: 1200, channels: 4, background: "#0000" },
  })
    .composite(mounts)
    .webp({ quality: 95 })
    .toFile(
      npc ? "public/assets/equipo.webp" : path + "/atlas" + stage + ".webp",
    );
}
await writeFile(path + "/poses.json", JSON.stringify(manifest, null, 2));
