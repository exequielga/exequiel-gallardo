import { browser } from "./chromium.mjs";
import { startPreview } from "./serve.mjs";
import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
const root = "dist/assets/ega/",
  out = "docs/pruebas/";
const data = JSON.parse(await readFile(root + "poses.json"));
const inspected = [],
  strips = [],
  series = [],
  unique = new Set(),
  limits = [];
for (let stage = 1; stage <= 5; stage++) {
  const atlas = root + "atlas" + stage + ".webp";
  for (const f of data.frames.filter((f) => f.stage === stage)) {
    const sprite = await sharp(atlas)
      .extract({ left: f.x, top: f.y, width: 300, height: 300 })
      .ensureAlpha()
      .raw()
      .toBuffer();
    const points = [300, 300, 0, 0];
    let sole = 0;
    for (let j = 3; j < sprite.length; j += 4) {
      if (!sprite[j]) continue;
      const n = (j - 3) / 4,
        x = n % 300,
        y = Math.floor(n / 300);
      points[0] = Math.min(points[0], x);
      points[1] = Math.min(points[1], y);
      points[2] = Math.max(points[2], x);
      points[3] = Math.max(points[3], y);
      if (y === 289 && sprite[j] > 64) sole++;
    }
    assert.deepEqual(points, f.bounds);
    assert.ok(
      sole > 0 &&
        points[3] === 289 &&
        Math.min(points[0], points[1], 299 - points[2]) >= 9,
    );
    const sha = createHash("sha256").update(sprite).digest("hex");
    assert.ok(!unique.has(sha));
    unique.add(sha);
    inspected.push({ stage, pose: f.frame, bounds: points, sole });
    const cell = sharp(sprite, {
      raw: { width: 300, height: 300, channels: 4 },
    });
    strips.push({
      input: await cell
        .clone()
        .resize(132, 132, { kernel: "nearest" })
        .png()
        .toBuffer(),
      left: (f.frame % 8) * 132,
      top: ((stage - 1) * 2 + Math.floor(f.frame / 8)) * 144,
    });
    if (f.frame === 8)
      series.push({
        input: await cell
          .clone()
          .resize(260, 260, { kernel: "nearest" })
          .png()
          .toBuffer(),
        left: (stage - 1) * 210 - 22 + 26,
        top: 5,
      });
  }
}
assert.equal(unique.size, 80);
const guide = await sharp({
  create: { width: 1056, height: 1, channels: 4, background: "#8be8ce" },
})
  .png()
  .toBuffer();
for (let i = 0; i < 10; i++)
  strips.push({ input: guide, left: 0, top: i * 144 + 128 });
const sheet = (width, height) =>
  sharp({ create: { width, height, channels: 3, background: "#304157" } });
await sheet(1056, 1440)
  .composite(strips)
  .png()
  .toFile(out + "poses.png");
await sheet(1106, 270)
  .composite(series)
  .png()
  .toFile(out + "evolucion.png");
const server = await startPreview({ port: 0 }),
  b = await browser(),
  url = "http://127.0.0.1:" + server.address().port;
try {
  const p = await b.newPage({ reducedMotion: "reduce" });
  p.setDefaultTimeout(6000);
  for (const [width, height] of [
    [320, 640],
    [390, 844],
    [768, 1024],
    [1024, 768],
    [1280, 720],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
  ]) {
    await p.setViewportSize({ width, height });
    await p.goto(url);
    await p.evaluate(() => document.fonts.ready);
    for (let stage = 0; stage <= 5; stage++) {
      if (stage) await p.click('[data-room="' + (stage - 1) + '"]');
      if (!stage) {
        await p.focus("#world");
        await p.keyboard.press("d");
      }
      await p.waitForSelector("#person.ready");
      if (stage && (await p.isVisible("#verZona"))) await p.click("#verZona");
      for (const side of [-1, 1]) {
        const snap = await p.evaluate(
          async ({ side, bounds }) => {
            const q = (s) => document.querySelector(s),
              world = q("#world");
            world.focus({ preventScroll: true });
            function press(key) {
              world.dispatchEvent(
                new KeyboardEvent("keydown", { key, bubbles: true }),
              );
              world.dispatchEvent(
                new KeyboardEvent("keyup", { key, bubbles: true }),
              );
            }
            for (let n = 0; n < 26; n++) press(side === 1 ? "d" : "a");
            for (let n = 0; n < 6; n++) press("s");
            await new Promise((r) =>
              requestAnimationFrame(() => requestAnimationFrame(r)),
            );
            const r = q("#person canvas").getBoundingClientRect(),
              scene = q("#scene").getBoundingClientRect(),
              stage = q("#stage").getBoundingClientRect(),
              bar = q(".timeline").getBoundingClientRect(),
              playing = document.body.classList.contains("playing");
            const floor = r.top + (r.height * 290) / 300;
            const cut = Math.min(
              scene.bottom,
              playing && innerWidth >= 761 ? stage.bottom - 58 : stage.bottom,
              bar.top,
            );
            const margin = Math.min(
              ...bounds.map(([a, , c]) => Math.min(a, 299 - c)),
            );
            const left = r.left + (r.width * margin) / 300,
              right = r.right - (r.width * margin) / 300;
            const shoe = { x: r.left + r.width / 2, y: floor };
            const blocked = [
              ...document.querySelectorAll(
                ".tools button,#walk button,.chat,#status:not(:empty)",
              ),
            ].some((el) => {
              const a = el.getBoundingClientRect();
              return (
                a.width &&
                a.left < right &&
                a.right > left &&
                a.top < floor &&
                a.bottom > floor - r.height * 0.16
              );
            });
            return {
              floor,
              cut,
              gap: cut - floor,
              left,
              right,
              blocked,
              shoe,
              stageHeight: stage.height,
            };
          },
          {
            side,
            bounds: inspected
              .filter((x) => x.stage === (stage || 5))
              .map((x) => x.bounds),
          },
        );
        limits.push({ width, height, stage, side, ...snap });
        if (stage === 1 && side === -1 && width === 1366)
          await p.screenshot({ path: out + "borde-corregido.png" });
      }
    }
  }
  const failures = limits.filter(
    (e) => e.gap < 1 || e.blocked || e.left < 0 || e.right > e.width,
  );
  await writeFile(
    out + "pies.json",
    JSON.stringify({ inspected, limits, failures }, null, 2),
  );
  console.log({
    poses: inspected.length,
    checks: limits.length,
    failures: failures.length,
  });
  console.table(
    failures
      .slice(0, 15)
      .map(({ width, stage, side, gap, left, right, blocked }) => ({
        width,
        stage,
        side,
        gap,
        left,
        right,
        blocked,
      })),
  );
  assert.deepEqual(failures.length, 0);
} finally {
  await b.close();
  server.close();
}
const parts = await Promise.all(
  ["docs/antes/borde.png", out + "borde-corregido.png"].map(
    async (path, i) => ({
      input: await sharp(path)
        .extract({ left: 0, top: 265, width: 416, height: 400 })
        .png()
        .toBuffer(),
      top: 0,
      left: i * 424,
    }),
  ),
);
await sheet(840, 400)
  .composite(parts)
  .png()
  .toFile(out + "comparacion.png");
