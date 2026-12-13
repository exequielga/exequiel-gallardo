import sharp from "sharp";
import { copyFile, mkdir, readdir } from "node:fs/promises";
const dest = "public/assets/";
await mkdir(dest, { recursive: true });
for (const [family, weights] of Object.entries({
  "space-grotesk": ["wght"],
  "ibm-plex-sans": [400, 600],
  "ibm-plex-mono": [500],
  silkscreen: [400],
})) {
  const dir = `node_modules/@fontsource${family === "space-grotesk" ? "-variable" : ""}/${family}`;
  await copyFile(dir + "/LICENSE", "public/fonts/" + family + ".txt");
  for (const w of weights)
    await copyFile(
      `${dir}/files/${family}-latin-${w}-normal.woff2`,
      `public/fonts/${family}-${w}.woff2`,
    );
}
const sources = await readdir("arte");
for (const name of ["inicio", "ufro", "ingresa", "estudio", "servel", "mop"]) {
  if (!sources.includes(name + ".png")) continue;
  const art = sharp(
    "arte/" + ({ estudio: "taller", servel: "chile" }[name] || name) + ".png",
  );
  await art
    .clone()
    .resize(1728, 864)
    .webp({ quality: 91, effort: 5 })
    .toFile(dest + name + ".webp");
  if (name === "inicio")
    await art
      .clone()
      .resize(900, 450)
      .extract({ left: 400, top: 0, width: 500, height: 450 })
      .avif({ quality: 50, effort: 6 })
      .toFile(dest + "movil.avif");
  if (name === "inicio")
    await art
      .clone()
      .resize(900, 450)
      .extract({ left: 400, top: 0, width: 500, height: 450 })
      .webp({ quality: 83, effort: 5 })
      .toFile(dest + "movil.webp");
  await art
    .clone()
    .resize(900, 450)
    .webp({ quality: 85, effort: 5 })
    .toFile(dest + "compacta-" + name + ".webp");
  await art
    .clone()
    .resize(520, 260)
    .webp({ quality: 83 })
    .toFile(dest + "mini-" + name + ".webp");
}
// Recorta por los espacios transparentes de la hoja y registra cada pose por los pies.
async function cut(name, box, height, n, shift = 0) {
  const [l, t, r, b] = box;
  const {
    data,
    info: { width, height: h },
  } = await sharp("arte/" + name + ".png")
    .extract({ left: l, top: t, width: r - l, height: b - t })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (name === "iconos") {
    // Separar únicamente el fondo claro conectado al borde de cada celda.
    const pending = [0];
    while (pending.length) {
      const i = pending.pop();
      if (!data[i + 3] || Math.min(data[i], data[i + 1], data[i + 2]) < 222)
        continue;
      data[i + 3] = 0;
      pending.push(i + 4, i - 4, i + width * 4, i - width * 4);
    }
  }
  let x0 = width,
    y0 = h,
    x1 = 0,
    y1 = 0;
  for (let i = 0; i < data.length; i += 4) {
    const x = (i / 4) % width,
      y = Math.floor(i / 4 / width);
    if (data[i + 3] < 75) {
      data[i + 3] = 0;
      continue;
    }
    x0 = Math.min(x, x0);
    x1 = Math.max(x, x1);
    y0 = Math.min(y, y0);
    y1 = Math.max(y, y1);
  }
  const sprite = sharp(data, {
    raw: { width, height: h, channels: 4 },
  }).extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 });
  const frame = await sprite
    .resize({ height, width: height, fit: "inside" })
    .png()
    .toBuffer({ resolveWithObject: true });
  const left = Math.floor((height - frame.info.width) / 2) + shift;
  await sharp({
    create: { width: height, height, channels: 4, background: "#0000" },
  })
    .composite([{ input: frame.data, left, top: height - frame.info.height }])
    .webp({ quality: name === "plantas" ? 78 : 94, alphaQuality: 95 })
    .toFile(dest + name + n + ".webp");
}
await import("./avatars.mjs");

const boundaries = [0, 485, 896, 1275, 1648, 2172];
for (let i = 0; i < 5; i++)
  await cut("iconos", [boundaries[i], 0, boundaries[i + 1], 724], 96, i);
await cut("plantas", [0, 0, 1536, 1024], 330, "");
await import("./portadas.mjs");
