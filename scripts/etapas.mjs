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
  [1024, 768],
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
    const expected = career[4 - i];
    await p.waitForFunction(
      (stage) =>
        document.querySelector("#person")?.dataset.stage === String(stage) &&
        document.activeElement?.id === "place",
      i + 1,
    );
    const measure = () =>
      p.evaluate(() => {
        const rect = (s) => document.querySelector(s).getBoundingClientRect();
        const rail = rect(".timeline").top,
          header = rect("header").bottom;
        const selectors = [
          "#dates",
          "#place",
          "#role",
          "#brief h2",
          "#brief p",
          "#brief a",
          "#person",
          ".spot:nth-child(1)",
          ".spot:nth-child(2)",
          ".spot:nth-child(3)",
          ...Array.from({ length: 5 }, (_, n) => '[data-room="' + n + '"]'),
        ];
        const positions = {};
        for (const sel of selectors) {
          const node = document.querySelector(sel),
            r = rect(sel);
          let visible = true,
            clipped = false;
          for (let a = node; a; a = a.parentElement) {
            const c = getComputedStyle(a),
              box = a.getBoundingClientRect();
            if (
              c.visibility !== "visible" ||
              Number(c.opacity) === 0 ||
              c.display === "none"
            )
              visible = false;
            if (
              a !== document.body &&
              a !== document.documentElement &&
              ((c.overflowY !== "visible" &&
                (r.top < box.top - 1 || r.bottom > box.bottom + 1)) ||
                (c.overflowX !== "visible" &&
                  (r.left < box.left - 1 || r.right > box.right + 1)))
            )
              clipped = true;
          }
          const hit = [0.15, 0.5, 0.85].every((x) =>
            node.contains(
              document.elementFromPoint(
                r.left + r.width * x,
                r.top + r.height * 0.5,
              ),
            ),
          );
          positions[sel] = {
            x: r.x,
            y: r.y,
            right: r.right,
            bottom: r.bottom,
            visible,
            hit,
            clipped,
          };
        }
        const text = (s) => document.querySelector(s).textContent;
        return {
          positions,
          header,
          rail,
          scrollY,
          body: text("#brief p"),
          title: text("#place"),
          role: text("#role"),
          period: text("#dates"),
          heading: text("#brief h2"),
          cta:
            document.querySelector("#brief a").pathname +
            document.querySelector("#brief a").hash,
          scene: rect("#scene").top,
          overflow: document.documentElement.scrollWidth - innerWidth,
          active: document.querySelector("[aria-current=step]").dataset.room,
        };
      });
    const initial = await measure();
    const evidence =
      from === "portada" && [1366, 1280, 390, 320].includes(width);
    if (evidence)
      await p.screenshot({
        path: out + "v12-" + width + "-" + (i + 1) + ".png",
      });
    await p.waitForSelector('#world[data-art="' + scenes[i + 1].art + '"]');
    await p.waitForFunction(
      () =>
        document.querySelector("#person").classList.contains("ready") &&
        document.querySelector("#back").complete,
    );
    await p.evaluate(async () => {
      await document.fonts.ready;
      await document.querySelector("#back").decode();
      await new Promise((done) =>
        requestAnimationFrame(() => requestAnimationFrame(done)),
      );
    });
    const stable = await measure();
    for (const data of [initial, stable]) {
      assert.equal(data.scrollY, 0);
      assert.equal(data.body, expected.body);
      assert.equal(data.title, rooms[i].place);
      assert.equal(data.role, expected.role);
      assert.equal(data.period, expected.period);
      assert.equal(data.heading, "Mi aporte");
      assert.equal(data.active, String(i));
      assert.equal(data.cta, "/perfil.html#etapa-" + (i + 1));
      assert.equal(data.overflow, 0);
      if (width <= 970)
        assert.ok(data.positions["#brief a"].bottom < data.scene);
      for (const [sel, r] of Object.entries(data.positions)) {
        const track = sel.includes("data-room"),
          actor = sel === "#person" || sel.startsWith(".spot");
        const message = JSON.stringify({
          width,
          i,
          from,
          sel,
          r,
          rail: data.rail,
        });
        assert.ok(
          r.bottom > r.y &&
            r.visible &&
            (sel === "#person" || (r.x >= -1 && r.right <= width + 1)),
          message,
        );
        if (!actor) {
          assert.ok(
            r.y >= data.header - 1 &&
              r.bottom <= (track ? height : data.rail) + 1 &&
              !r.clipped,
            message,
          );
          if (!track) assert.ok(r.hit, message);
        }
      }
    }
    assert.equal(
      await p.locator("#person").getAttribute("data-stage"),
      String(i + 1),
    );
    assert.equal(new URL(p.url()).searchParams.get("etapa"), String(i + 1));
    if (width <= 970 && (await p.isVisible("#verZona")))
      await p.click("#verZona");
    const explored = await measure();
    for (const [sel, r] of Object.entries(explored.positions)) {
      if (sel === "#person" || sel.startsWith(".spot")) {
        assert.ok(
          r.y >= 0 && r.bottom <= explored.rail + 1,
          JSON.stringify({ width, i, from, sel, r, rail: explored.rail }),
        );
      }
    }
    if (from === "portada" && width === 1366) {
      await p.click("#brief a");
      await p.waitForURL("**/perfil.html#etapa-" + (i + 1));
      assert.ok(await p.locator("#etapa-" + (i + 1)).isVisible());
    }
    log.push({ width, height, from, i, initial, stable });
  }
  for (const from of [
    "portada",
    "proyectos",
    "formacion",
    "intereses",
    "contacto",
  ]) {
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
  await p.goto(url + "/?etapa=5");
  await verify(4, "directo");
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
  if (await p.locator(".timeline.compact").count()) await p.click(".fold");
  await p.click(".fold");
  assert.equal((await p.locator(".timeline").boundingBox()).height, 66);
  await p.click(".fold");
  assert.ok((await p.locator(".timeline").boundingBox()).height > 70);

  await p.goto(url + "/perfil.html");
  await p.click("[data-map]");
  await p.click(".stages a:nth-child(2)");
  await verify(1, "mapa");
  console.log(width, log.length);
  await p.close();
}
assert.deepEqual(errors, []);
fs.writeFileSync("docs/calidad/etapas.json", JSON.stringify(log));
await b.close();
s.close();
