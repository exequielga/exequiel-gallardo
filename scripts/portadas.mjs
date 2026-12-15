import { maestros } from "../src/evidencias.js";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { orden } from "../src/archivo.js";
const dir = "public/assets/archivo/";
await mkdir(dir, { recursive: true });
for (const [i, id] of [...orden, "biblioteca"].entries()) {
  if (maestros[id]) {
    const { original, web } = maestros[id];
    await sharp(original)
      .webp({ quality: 94, smartSubsample: true })
      .toFile(web);
    continue;
  }
  const n = i % 9,
    row = Math.floor(n / 3);
  await sharp("arte/archivo" + (i < 9 ? 1 : 3) + ".png")
    .extract({
      left: (n % 3) * 512 + 7,
      top: (i < 9 ? [6, 348, 690] : [6, 345, 681])[row],
      width: 498,
      height: 322,
    })
    .webp({ quality: 89 })
    .toFile(dir + id + ".webp");
}
for (const [i, id] of ["detector", "sup"].entries())
  await sharp("arte/mar.png")
    .extract({ left: 1, top: [2, 837][i], width: 1252, height: 412 })
    .resize(1252)
    .webp({ quality: 90 })
    .toFile(dir + id + ".webp");
const hero = await sharp("public/assets/inicio.webp")
  .resize(1200, 630)
  .png()
  .toBuffer();
await sharp(hero)
  .composite([
    {
      input: Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="s"><stop stop-color="#08101c"/><stop offset=".44" stop-color="#08101c" stop-opacity=".92"/><stop offset=".72" stop-color="#08101c" stop-opacity="0"/></linearGradient></defs><rect width="1200" height="630" fill="url(#s)"/><g font-family="Arial,sans-serif" font-weight="700" fill="#fff7ea"><text x="58" y="244" font-size="76">Exequiel</text><text x="58" y="326" font-size="76">Gallardo Avila</text><g fill="#9ce8c4" font-size="37"><text x="60" y="418">Liderazgo tecnológico y</text><text x="60" y="467">transformación digital.</text></g></g></svg>`,
      ),
      left: 0,
      top: 0,
    },
    {
      input: await sharp("public/assets/ega/inicio5.webp")
        .resize(265, 265, { kernel: "nearest" })
        .png()
        .toBuffer(),
      left: 594,
      top: 270,
    },
    {
      input: await sharp("public/assets/mark.svg", { density: 350 })
        .resize(218)
        .png()
        .toBuffer(),
      left: 60,
      top: 62,
    },
  ])
  .jpeg({ quality: 89 })
  .toFile("public/assets/social.jpg");
