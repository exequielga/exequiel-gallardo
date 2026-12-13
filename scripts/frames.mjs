import { cpus } from "node:os";
import { writeFile } from "node:fs/promises";
import { browser } from "./chromium.mjs";
import { startPreview } from "./serve.mjs";
const server = await startPreview({ port: 0 }),
  b = await browser();
const data = { cpu: cpus()[0].model, chromium: b.version(), samples: [] };
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
  ]) {
    const p = await b.newPage({
      viewport: { width, height },
      isMobile: width < 500,
      hasTouch: width < 500,
    });
    await p.goto("http://127.0.0.1:" + server.address().port + "/?etapa=4");
    await p.waitForTimeout(900);
    await p.focus("#world");
    const sample = await p.evaluate(async () => {
      const world = document.querySelector("#world"),
        sprite = document.querySelector("#person");
      const poses = new Set(),
        ticks = [];
      let previous = "";
      await new Promise((done) => {
        function loop(t) {
          ticks.push(t);
          const elapsed = t - ticks[0],
            key = elapsed % 2000 < 1000 ? "d" : "a";
          if (previous !== key) {
            world.dispatchEvent(
              new KeyboardEvent("keyup", { key: previous, bubbles: true }),
            );
            world.dispatchEvent(
              new KeyboardEvent("keydown", { key, bubbles: true }),
            );
            previous = key;
          }
          poses.add(sprite.dataset.pose);
          if (elapsed < 4000) requestAnimationFrame(loop);
          else done();
        }
        requestAnimationFrame(loop);
      });
      return {
        hz: ((ticks.length - 1) * 1000) / (ticks.at(-1) - ticks[0]),
        poses: [...poses],
      };
    });
    data.samples.push({ width, height, ...sample });
    await p.close();
  }
  console.log(data);
  await writeFile("docs/pruebas/cuadros.json", JSON.stringify(data, null, 2));
} finally {
  await b.close();
  server.close();
}
