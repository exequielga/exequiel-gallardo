import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { orden } from "../src/archivo.js";
const dir = "public/assets/archivo/";
await mkdir(dir, { recursive: true });
for (const [i, id] of [...orden, "biblioteca"].entries()) {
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
for (const [i, id] of ["detector", "buceo", "sup"].entries())
  await sharp("arte/mar.png")
    .extract({ left: 1, top: [2, 420, 837][i], width: 1252, height: 412 })
    .resize(940)
    .webp({ quality: 90 })
    .toFile(dir + id + ".webp");
const hero = await sharp("public/assets/inicio.webp")
  .resize(1200, 630)
  .png()
  .toBuffer();
await sharp(hero)
  .composite([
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
