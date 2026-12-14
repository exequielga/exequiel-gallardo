import assert from "node:assert/strict";
import { scenes } from "../src/web/scenes.js";
import { rooms } from "../src/mundo.js";
import { career } from "../src/profile.js";
import { startPreview } from "./serve.mjs";
import { browser } from "./chromium.mjs";
import fs from "node:fs";
const b = await browser(),
  s = await startPreview({ port: 0 }),
  url = "http://127.0.0.1:" + s.address().port,
  out = "docs/calidad/capturas/";
fs.mkdirSync(out, { recursive: true });
const log = [],
  errors = [];
for (const [width, height] of [
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [390, 844],
  [320, 640],
  [768, 1024],
]) {
  const p = await b.newPage({
    viewport: { width, height },
    hasTouch: width < 900,
    reducedMotion: width === 320 ? "reduce" : "no-preference",
  });
  p.setDefaultTimeout(5000);
  p.on("pageerror", (e) => errors.push(e.message));
  async function verify(i, from) {
    await p.waitForSelector('#world[data-art="' + scenes[i + 1].art + '"]');
    await p.waitForFunction(
      () =>
        document.activeElement.id === "place" &&
        document.querySelector("#back").complete &&
        document.querySelector("#person").classList.contains("ready"),
    );
    const data = await p.evaluate(() => {
      const q = (s) => document.querySelector(s),
        rect = (s) => q(s).getBoundingClientRect(),
        bar = rect(".timeline");
      const positions = Object.fromEntries(
        [
          "#dates",
          "#place",
          "#role",
          "#brief p",
          "#brief a",
          "#person",
          ...[...document.querySelectorAll(".spot[data-id]")].map(
            (a) => '[data-id="' + a.dataset.id + '"]',
          ),
          ...[0, 1, 2, 3, 4].map((j) => '[data-room="' + j + '"]'),
        ].map((sel) => {
          const r = rect(sel);
          return [sel, [r.x, r.y, r.right, r.bottom].map(Math.round)];
        }),
      );
      return {
        positions,
        stage: q("#person").dataset.stage,
        place: q("#place").textContent,
        body: q("#brief p").textContent,
        cta: q("#brief a").href,
        rail: bar.y,
        overflow: document.documentElement.scrollWidth - innerWidth,
      };
    });
    assert.equal(data.stage, String(i + 1));
    assert.equal(data.body, career[4 - i].summary);
    assert.equal(data.place, rooms[i].place);
    assert.ok(data.cta.endsWith("#etapa-" + (i + 1)));
    assert.equal(data.overflow, 0);
    for (let [key, [x, y, r, bt]] of Object.entries(data.positions)) {
      const track = key.includes("data-room");
      assert.ok(
        y >= 0 &&
          bt > y &&
          bt <= (track ? height : data.rail) + 1 &&
          (key === "#person" || (x >= 0 && r <= width)),
        JSON.stringify({ from, width, i, key, x, y, r, bt, rail: data.rail }),
      );
    }
    log.push({ width, height, from, i, ...data });
  }
  for (const from of ["portada", "proyectos", "formacion", "contacto"]) {
    for (let i = 0; i < 5; i++) {
      await p.goto(url + (from === "portada" ? "/" : "/perfil.html#" + from));
      if (from !== "portada")
        assert.equal((await p.locator(".timeline").boundingBox()).height, 66);
      const button = p.locator('[data-room="' + i + '"]');
      if (width < 900) await button.tap();
      else await button.click();
      await verify(i, from);
    }
  }
  await p.reload();
  await verify(4, "recarga");
  await p.evaluate(() =>
    [1, 2, 0, 3].forEach((i) =>
      document.querySelectorAll("[data-room]")[i].click(),
    ),
  );
  await verify(3, "rápidos");
  await p.goBack();
  await verify(0, "atrás");
  await p.goForward();
  await verify(3, "adelante");
  await p.click(".fold");
  assert.equal((await p.locator(".timeline").boundingBox()).height, 66);
  await p.click(".fold");
  assert.ok((await p.locator(".timeline").boundingBox()).height > 70);
  console.log(width, log.length);
  await p.close();
}
assert.deepEqual(errors, []);
fs.writeFileSync("docs/calidad/etapas.json", JSON.stringify(log));
await b.close();
s.close();
