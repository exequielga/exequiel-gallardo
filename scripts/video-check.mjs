// Revisión local del WebM ya grabado. No se transmite a terceros.
import { browser } from "./chromium.mjs";
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const b = await browser();
try {
  const p = await b.newPage();
  const folder = "docs/pruebas/";
  const trace = JSON.parse(await readFile(folder + "traza-ega.json"));
  await p.goto(pathToFileURL(resolve(folder + "navegacion.webm")).href);
  await p.waitForFunction(
    () => document.querySelector("video")?.readyState > 1,
  );
  const approach = trace.filter((e) => e.id === 3);
  const start = approach[0].ms,
    end = approach.at(-2).ms;
  const offsets = [
    ...Array.from(
      { length: 10 },
      (_, i) => (start + ((end - start) * i) / 10) / 1000,
    ),
    ...trace
      .filter(
        (e) =>
          [3, 5, 6, 9, 10, 11, 12, 13].includes(e.id) &&
          ["acción", "cancelación"].includes(e.type),
      )
      .map((e) => e.ms / 1000 + 0.35),
  ].map((t) => t + Number(process.argv[2] || 0));
  await p.evaluate(async (offsets) => {
    const video = document.querySelector("video");
    video.pause();
    const sheet = document.createElement("canvas");
    sheet.width = 1200;
    sheet.height = Math.ceil(offsets.length / 3) * 226;
    const ctx = sheet.getContext("2d");
    for (const [i, t] of offsets.entries()) {
      video.currentTime = t;
      await new Promise((resolve) => (video.onseeked = resolve));
      const x = (i % 3) * 400,
        y = Math.floor(i / 3) * 226;
      ctx.drawImage(video, x, y, 400, 225);
      ctx.fillStyle = "#07121b";
      ctx.fillRect(x, y, 65, 20);
      ctx.fillStyle = "white";
      ctx.font = "13px monospace";
      ctx.fillText(t.toFixed(2) + " s", x + 4, y + 15);
    }
    document.body.replaceChildren(sheet);
  }, offsets);
  await p.locator("canvas").screenshot({ path: folder + "video-cuadros.png" });
} finally {
  await b.close();
}
