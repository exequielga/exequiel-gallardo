import { browser } from "./chromium.mjs";
import { startPreview } from "./serve.mjs";
import { writeFile } from "node:fs/promises";
import sharp from "sharp";
import { strict as assert } from "node:assert";
const s = await startPreview({ port: 0 }),
  b = await browser(),
  res = [];
const L = (rgb) =>
  rgb
    .map((n) => n / 255)
    .map((n) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4))
    .reduce((v, t, i) => v + t * [0.2126, 0.7152, 0.0722][i], 0);
try {
  for (const [width, height] of [
    [1366, 768],
    [1440, 900],
    [1920, 1080],
    [390, 844],
    [320, 640],
    [768, 1024],
  ]) {
    const p = await b.newPage({
      viewport: { width, height },
      reducedMotion: "reduce",
    });
    await p.goto("http://127.0.0.1:" + s.address().port);
    await p.evaluate(() => document.fonts.ready);
    const rects = await p.evaluate(() =>
      [".intro h1", ".intro h2", ".intro p", "#explore", ".intro a.btn"].map(
        (sel) => {
          const el = document.querySelector(sel),
            styles = getComputedStyle(el),
            r = document.createRange();
          r.selectNodeContents(el);
          const list = [...r.getClientRects()]
            .filter((a) => a.width > 6 && a.height > 9)
            .map(({ x, y, right, bottom }) => [x, y, right, bottom]);
          const color = styles.color.match(/\d+/g).slice(0, 3).map(Number);
          const large =
            parseFloat(styles.fontSize) >= 24 ||
            (Number(styles.fontWeight) >= 700 &&
              parseFloat(styles.fontSize) >= 18.667);
          el.style.setProperty("color", "transparent", "important");
          el.querySelectorAll("*").forEach((child) => {
            child.style.color = "transparent";
            child.style.opacity = 0;
          });
          return { sel, color, large, list };
        },
      ),
    );
    const pix = await sharp(await p.screenshot())
      .removeAlpha()
      .raw()
      .toBuffer();
    for (const { sel, color, large, list } of rects) {
      let worst = 22;
      for (const [l, t, r, b] of list)
        for (let x = Math.ceil(l); x < r - 1; x += 2)
          for (let y = Math.ceil(t); y < b - 1; y += 2) {
            const offset = 3 * (y * width + x),
              u = L(color) + 0.05,
              v = L(Array.from(pix.subarray(offset, offset + 3))) + 0.05;
            worst = Math.min(worst, Math.max(u, v) / Math.min(u, v));
          }
      res.push({ width, sel, min: +worst.toFixed(2), limit: large ? 3 : 4.5 });
    }
    await p.close();
  }
  await writeFile("docs/pruebas/contraste.json", JSON.stringify(res, null, 2));
  assert.ok(res.every((e) => e.min >= e.limit && e.min < 22));
  console.log(Math.min(...res.map((e) => e.min)));
} finally {
  await b.close();
  s.close();
}
