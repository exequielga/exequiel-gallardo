import { startPreview } from "./serve.mjs";
import { browser } from "./chromium.mjs";
import fs from "node:fs";
const b = await browser(),
  s = await startPreview({ port: 0 }),
  url = "http://127.0.0.1:" + s.address().port,
  out = "docs/estabilidad/";
fs.mkdirSync(out, { recursive: true });
const p = await b.newPage({
  viewport: { width: 1366, height: 768 },
  reducedMotion: "no-preference",
});
p.setDefaultTimeout(9000);
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { rooms } from "../src/mundo.js";
const errors = [],
  stable = [],
  responsive = [],
  stages = [];
const wait = (ms) => p.waitForTimeout(ms);
function watch(page) {
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
}
watch(p);
const enter = async (stage = 0, page = p) => {
  await page.goto(url + (stage ? "/?etapa=" + stage : "/"));
  await page.waitForSelector("#world[data-ready]");
  await page.evaluate(async () => {
    await document.fonts.ready;
    await document.querySelector("#back").decode();
  });
  if (stage) await page.waitForSelector("#person.ready");
  await page.waitForTimeout(360);
};
const shot = (name) => p.screenshot({ path: out + "despues-" + name + ".png" });
const canvas = () =>
  p.evaluate(() => document.querySelector("#ambient").toDataURL());
const close = async () => {
  await p.keyboard.press("Escape");
  await p.waitForSelector("dialog", { state: "hidden" });
  await wait(90);
};
const geometry = () => p.evaluate(() => window.capture());
const start = () =>
  p.evaluate(() => {
    window.base = capture();
    window.samples = 0;
    window.maxPx = 0;
    window.changes = [];
    window.writes = 0;
    function check() {
      const frame = capture();
      for (const [id, rect] of Object.entries(base)) {
        if (!frame[id]) throw Error(id);
        rect.forEach((v, j) => {
          if (typeof v === "number")
            window.maxPx = Math.max(maxPx, Math.abs(v - frame[id][j]));
          if (frame[id][j] !== v && changes.length < 3)
            changes.push([id, j, v, frame[id][j]]);
        });
      }
      window.samples++;
      window.req = requestAnimationFrame(check);
    }
    check();
  });
const end = async () => {
  const result = await p.evaluate(() => {
    cancelAnimationFrame(req);
    return { samples, maxPx, changes, writes };
  });
  assert.ok(result.samples > 2);
  assert.deepEqual(result.changes, []);
  assert.equal(result.maxPx, 0);
  assert.equal(result.writes, 0);
  return result;
};
try {
  await p.addInitScript(() => {
    window.navEvents = [];
    window.audioEvents = [];
    window.moves = [];
    window.writes = 0;
    window.sources = 0;
    document.addEventListener("ega:nav", (e) => navEvents.push(e.detail));
    document.addEventListener("ega:audio", (e) => audioEvents.push(e.detail));
    const create = AudioContext.prototype.createBufferSource;
    AudioContext.prototype.createBufferSource = function () {
      sources++;
      return create.call(this);
    };
    const native = window.scrollTo;
    window.scrollTo = (...a) => {
      moves.push([scrollY, ...a]);
      native(...a);
    };
    new MutationObserver((rs) => {
      for (let r of rs)
        if (r.target.matches("#scene,#world,#back,#entorno,#suelo")) writes++;
    }).observe(document, {
      subtree: true,
      attributes: true,
      attributeFilter: ["style"],
    });
    window.capture = () =>
      Object.fromEntries(
        [
          "#scene",
          "#world",
          "#back",
          "#light",
          "#ambient",
          "#spots",
          ".npc",
          ...(window.walking ? [] : ["#person"]),
          ".spot",
          ".spot b",
          ".spot span",
          ".chat",
        ].flatMap((k) =>
          [...document.querySelectorAll(k)].map((node, i) => {
            const { x, y, width, height } = node.getBoundingClientRect(),
              style = getComputedStyle(node);
            return [
              k + (i || ""),
              [
                x,
                y,
                width,
                height,
                style.transform,
                style.translate,
                style.scale,
                style.rotate,
              ],
            ];
          }),
        ),
      );
  });
  // EST-01 a 06, 09, 16 y 18. Las muestras de cada fotograma incluyen las transformaciones CSS individuales.
  for (let stage = 0; stage < 6; stage++) {
    await enter(stage);
    const before = await geometry(),
      initial = await canvas();
    for (const key of ["#scene", "#back", "#light", "#ambient", "#spots"])
      assert.deepEqual(before[key], before["#world"]);
    assert.equal(await p.locator("#entorno,#suelo").count(), 0);
    await start();
    await p.mouse.move(92, 356);
    await wait(520);
    const left = await geometry();
    await p.mouse.move(1250, 436, { steps: 8 });
    await wait(200);
    const right = await geometry();
    for (let i = 0; i < 30; i++)
      await p.mouse.move(
        683 + 545 * Math.cos(i * 0.42),
        336 + 201 * Math.sin(i * 0.42),
      );
    await p.mouse.move(80, 141, { steps: 6 });
    await p.mouse.move(1280, 502, { steps: 7 });
    for (const button of await p.locator(".spot").all()) await button.hover();
    const cursor = await end();
    await start();
    await wait(950);
    const residual = await end(),
      stop = await geometry();
    assert.deepEqual(before, stop);
    assert.equal(await p.evaluate(() => scrollY), 0);
    assert.ok(initial !== (await canvas()));
    await p.mouse.move(32, 74);
    await wait(170);
    if (stage)
      assert.ok(
        await p
          .locator(".spot span")
          .evaluateAll(
            (nodes) =>
              nodes.length === 3 &&
              nodes.every(
                (n) =>
                  getComputedStyle(n).opacity === "1" &&
                  n
                    .closest("button")
                    .getAttribute("aria-label")
                    .startsWith(n.innerText),
              ),
          ),
      );
    await shot(stage);
    await p.evaluate(() => scrollTo(0, 40));
    await wait(90);
    const top = await p.evaluate(() => scrollY);
    await p.evaluate(() => (window.walking = true));
    await start();
    await p.click(stage ? ".spot:nth-child(3)" : ".spot:nth-child(2)");
    await p.waitForSelector("#person.ready");
    await wait(260);
    await p.waitForFunction(() => navEvents.some((e) => e.type === "llegada"));
    const walk = await end();
    assert.equal(await p.evaluate(() => scrollY), top);
    assert.deepEqual(await p.evaluate(() => moves), [[0, 0, 40]]);
    const foot = await p.evaluate(() => {
      const node = document.querySelector("#person");
      const [sprite, reflection] = [...node.querySelectorAll("canvas")].map(
        (el) => el.getBoundingClientRect(),
      );
      const shade = getComputedStyle(node, ":before");
      const sole = sprite.top + (sprite.height * 290) / 300;
      return {
        sole,
        shadow:
          sprite.top + parseFloat(shade.top) + parseFloat(shade.height) / 2,
        mirror: reflection.top + (reflection.height * 10) / 300,
        scale: getComputedStyle(node.lastElementChild).scale,
        pose: node.dataset.pose,
      };
    });
    assert.ok(
      Math.abs(foot.shadow - foot.sole) < 1 &&
        Math.abs(foot.mirror - foot.sole) < 1,
      JSON.stringify(foot),
    );
    stable.push({
      stage,
      before,
      left,
      right,
      stop,
      cursor,
      residual,
      walk,
      foot,
      top,
    });
    if (stage === 1) {
      await p.waitForSelector(".restart");
      await wait(240);
      await shot("dialogo");
      await close();
      assert.equal(await p.evaluate(() => scrollY), top);
    }
    console.log(
      "Escena",
      stage,
      cursor.samples,
      residual.samples,
      walk.samples,
      "fotogramas, cambio máximo",
      cursor.maxPx,
    );
  }

  // EST-07, 08, 10, 12 y 17 a 25.
  await enter(1);
  const third = ".spot[data-id]:nth-child(3)",
    first = ".spot[data-id]:first-child";
  assert.match(await p.getAttribute(first, "aria-label"), /Disponible/);
  assert.equal(await p.getAttribute("#sound", "aria-pressed"), "false");
  await p.click("#sound");
  await p.waitForFunction(() => audioEvents.some((e) => e.type === "inicio"));
  await p.locator("#volumen").focus();
  await p.keyboard.press("ArrowRight");
  await p.waitForFunction(() => audioEvents.some((e) => e.type === "volumen"));
  await p.click("#sound");
  assert.equal(await p.getAttribute("#sound", "aria-pressed"), "false");
  await p.click("#sound");
  await p.waitForFunction(
    () => audioEvents.filter((e) => e.type === "inicio").length === 2,
  );
  assert.equal(await p.evaluate(() => sources), 1);
  await p.evaluate(() => (window.walking = true));
  const anchors = await geometry();
  assert.equal(
    await p.evaluate((sel) => {
      const b = document.querySelector(sel);
      b.click();
      return b.dataset.travel;
    }, third),
    "seleccionada",
  );
  await p.waitForSelector("[data-travel=marcha]");
  await wait(110);
  await p.click(first);
  await p.waitForSelector("[data-travel=marcha]");
  await p.waitForSelector("[data-interacting]");
  const trace = await p.evaluate(() => navEvents);
  assert.deepEqual(
    trace.map((e) => e.type),
    [
      "solicitud",
      "marcha",
      "cancelación",
      "solicitud",
      "marcha",
      "llegada",
      "acción",
    ],
  );
  assert.notEqual(trace[2].id, trace.at(-1).id);
  assert.ok(trace.at(-1).ms > trace.at(-2).ms);
  assert.equal(await p.evaluate(() => document.activeElement.id), "close");
  await p.click(".expediente summary");
  await p.evaluate(() => {
    const d = document.querySelector("dialog");
    d.scrollTop = d.scrollHeight;
  });
  assert.ok(
    await p.evaluate(() => {
      const r = document.querySelector("#close").getBoundingClientRect();
      return (
        r.top >= 0 &&
        r.bottom <= innerHeight &&
        document.elementFromPoint(r.x + 5, r.y + 5)?.closest("#close") !== null
      );
    }),
  );
  await close();
  assert.ok(
    await p
      .locator(first)
      .evaluate(
        (b) =>
          b.matches(".visited:focus") && !b.hasAttribute("data-interacting"),
      ),
  );
  assert.deepEqual(await geometry(), anchors);
  assert.ok(await p.evaluate(() => audioEvents.some((e) => e.type === "paso")));
  await p.click(third);
  await p.waitForSelector("[data-travel=marcha]");
  const hidden = async (flag) =>
    p.evaluate((value) => {
      if (value)
        Object.defineProperty(document, "hidden", {
          configurable: true,
          value: true,
        });
      else delete document.hidden;
      document.dispatchEvent(new Event("visibilitychange"));
    }, flag);
  await hidden(true);
  await p.waitForFunction(() =>
    audioEvents.some((e) => e.type === "oculto" && e.state === "suspended"),
  );
  const frozen = await canvas();
  await wait(460);
  assert.equal(frozen === (await canvas()), true);
  await hidden(false);
  await p.waitForFunction(() => audioEvents.some((e) => e.type === "visible"));
  await wait(320);
  assert.equal(await p.locator("dialog[open],.target").count(), 0);
  assert.ok(frozen !== (await canvas()));
  const audio = await p.evaluate(() => audioEvents);
  await p.reload();
  await p.waitForSelector("#person.ready");
  assert.equal(await p.getAttribute("#sound", "aria-pressed"), "false");
  assert.equal(await p.evaluate(() => sources), 0);
  await p.focus("#world");
  const x = () =>
    p.locator("#person").evaluate((el) => parseFloat(el.style.left));
  const prior = await x();
  await p.keyboard.down("d");
  await wait(240);
  await p.keyboard.up("d");
  assert.ok((await x()) > prior);
  await p.click("#motion");
  const paused = await canvas();
  await wait(450);
  assert.ok(paused === (await canvas()));
  const resting = await x();
  await p.click("#guide");
  await p.waitForSelector("#nextGuide");
  assert.equal(await x(), resting);
  await p.click("#pauseGuide");
  await wait(160);
  assert.equal(await p.evaluate(() => document.activeElement.id), "guide");
  await p.click("#motion");
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForSelector("body.paused");
  await p.click(third);
  await p.waitForSelector("dialog[open]");
  assert.equal(await x(), resting);
  await close();
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.waitForSelector("body:not(.paused)");
  // EST-13 a 15 y 21. Registrar también el regreso desde la lista y el historial.
  await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  const reading = await p.evaluate(() => scrollY);
  assert.ok(reading > 0);
  await p.click("#lista button:last-child");
  await p.waitForSelector("dialog[open]");
  await close();
  assert.equal(await p.evaluate(() => scrollY), reading);
  assert.ok(
    await p
      .locator("#lista button:last-child")
      .evaluate((b) => b === document.activeElement),
  );
  for (const stage of [2, 3, 4, 5, 1]) {
    await p.evaluate(
      (y) => {
        scrollTo(0, y);
        moves.length = 0;
      },
      stage === 2 ? reading : (stage % 2) * 70,
    );
    await p.click('[data-room="' + (stage - 1) + '"]');
    await p.waitForSelector("#person.ready");
    const data = await p.evaluate(() => {
      const title = document.querySelector("#place"),
        r = title.getBoundingClientRect();
      return {
        y: scrollY,
        top: r.top,
        bottom: r.bottom,
        edge: document.querySelector(".timeline").getBoundingClientRect().top,
        title: title.innerText,
        moves,
      };
    });
    assert.equal(data.title, rooms[stage - 1].place);
    assert.ok(
      data.moves.length <= 1 &&
        data.top >= 0 &&
        data.bottom < data.edge &&
        data.y === 0,
    );
    stages.push(data);
    if (stage === 2) {
      await p.goBack();
      await p.waitForSelector("#world[data-art=ufro]");
      assert.equal(await p.evaluate(() => scrollY), reading);
      await p.goForward();
      await p.waitForSelector("#world[data-art=ingresa]");
      assert.equal(await p.evaluate(() => scrollY), 0);
    }
  }

  // Ensayo de integración temporal con el módulo real y pasos simulados, separado de la medición rAF.
  const cadence = [];
  for (const hz of [30, 60, 120, 144]) {
    await enter(1);
    const measurement = await p.evaluate(async (hz) => {
      const { tick, cancel } = await import("/navigation.js");
      const { floorPlan } = await import("/routes.js");
      const { scenes } = await import("/scenes.js");
      const plan = floorPlan(scenes[1]),
        sprite = document.querySelector("#person");
      const point = () => ({
        x: parseFloat(sprite.style.left),
        y: parseFloat(sprite.style.top),
      });
      document.querySelector(".spot:nth-child(3)").click();
      let halfway,
        last = point(),
        steps = 0,
        maxStep = 0,
        collision = false,
        recent = [];
      while (
        !navEvents.some((event) => event.type === "llegada") &&
        steps < hz * 4
      ) {
        tick(1000 / hz);
        steps++;
        const next = point(),
          d = Math.hypot(next.x - last.x, (next.y - last.y) * 0.5);
        maxStep = Math.max(d, maxStep);
        if (!plan.clear(last, next)) collision = true;
        if (steps === hz / 2) halfway = next;
        recent.push(d);
        last = next;
      }
      const arrived = navEvents.some((event) => event.type === "llegada");
      cancel("fin del ensayo");
      return {
        hz,
        halfway,
        arrivalMs: (steps * 1000) / hz,
        arrived,
        last,
        collision,
        maxStep,
        ending: recent.slice(-3),
      };
    }, hz);
    assert.ok(
      measurement.arrived && !measurement.collision,
      JSON.stringify(measurement),
    );
    assert.ok(measurement.maxStep <= 41.4 / hz + 0.001);
    assert.ok(measurement.ending[0] > measurement.ending[2]);
    if (cadence.length) {
      assert.deepEqual(measurement.halfway, cadence[0].halfway);
      assert.deepEqual(measurement.last, cadence[0].last);
      assert.ok(
        Math.abs(measurement.arrivalMs - cadence[0].arrivalMs) <= 1000 / 30,
      );
    }
    cadence.push(measurement);
  }

  // EST-11, 20, 26 a 30. Servir la distribución compilada, verificar el PDF por bytes.
  const sizes = [
    [1920, 1080],
    [1440, 900],
    [1366, 768],
    [1280, 720],
    [768, 1024],
    [390, 844],
    [320, 640],
  ];
  for (const [width, height] of sizes) {
    const page = await b.newPage({
      viewport: { width, height },
      hasTouch: true,
      reducedMotion: "reduce",
    });
    watch(page);
    await enter(5, page);
    await page.screenshot({ path: out + "despues-" + width + ".png" });
    assert.ok(
      await page
        .locator(".spot span")
        .evaluateAll(
          (nodes) =>
            nodes.length === 3 &&
            nodes.every((n) => getComputedStyle(n).opacity === "1"),
        ),
    );
    if (await page.isVisible("#verZona")) await page.tap("#verZona");
    await page.tap(".spot[data-id]:first-child");
    await page.waitForSelector("dialog[open]");
    await page.tap(".expediente summary");
    const result = await page.evaluate(() => {
      const d = document.querySelector("dialog"),
        bounds = d.getBoundingClientRect();
      return {
        width: innerWidth,
        height: innerHeight,
        overflow: document.documentElement.scrollWidth - innerWidth,
        dialogOverflow: d.scrollWidth - d.clientWidth,
        top: bounds.top,
        bottom: bounds.bottom,
        paused: document.body.classList.contains("paused"),
      };
    });
    assert.ok(
      result.overflow === 0 &&
        result.dialogOverflow === 0 &&
        result.top >= 0 &&
        result.bottom <= height &&
        result.paused,
      JSON.stringify(result),
    );
    if (width === 320 || width === 390)
      await page.screenshot({ path: out + "panel-" + width + ".png" });
    await page.tap("#close");
    await page.waitForSelector("dialog", { state: "hidden" });
    await page.tap("#guide");
    await page.waitForSelector("#nextGuide");
    await page.tap("#pauseGuide");
    await page.waitForSelector("dialog", { state: "hidden" });
    responsive.push(result);
    await page.close();
  }
  await p.goto(url + "/perfil.html");
  const pdf = "/assets/cv-exequiel-gallardo.pdf";
  const hash = (buf) => createHash("sha256").update(buf).digest("hex");
  const response = await p.request.get(url + pdf);
  assert.equal(response.status(), 200);
  const cv = hash(await response.body());
  assert.equal(cv, hash(fs.readFileSync("public" + pdf)));
  assert.equal(
    hash(fs.readFileSync("dist/assets/social.jpg")),
    hash(fs.readFileSync("public/assets/social.jpg")),
  );
  const paths = fs
    .readdirSync("dist", { recursive: true })
    .filter((f) => fs.statSync("dist/" + f).isFile());
  assert.deepEqual(
    paths
      .filter((f) =>
        /privad|\.docx?$|\.zip$|\.pdf$|\.jpe?g$|\.png$|\.env$/i.test(f),
      )
      .map((f) => f.replaceAll("\\", "/"))
      .sort(),
    [pdf.slice(1), "assets/social.jpg"],
  );
  for (const file of paths.filter((f) => f.endsWith(".html"))) {
    const response = await p.request.get(
      url + "/" + file.replaceAll("\\", "/"),
    );
    assert.equal(response.status(), 200);
    assert.equal(
      hash(await response.body()),
      hash(fs.readFileSync("dist/" + file)),
    );
  }
  assert.deepEqual(errors, []);
  fs.writeFileSync(
    out + "mediciones.json",
    JSON.stringify(
      {
        stable,
        trace,
        audio,
        stages,
        reading,
        cadence,
        responsive,
        errors,
        files: paths.length,
        cv,
      },
      null,
      2,
    ),
  );
  console.log({
    escenas: stable.length,
    resoluciones: responsive.length,
    archivos: paths.length,
    errores: errors.length,
  });
} finally {
  await b.close();
  s.close();
}
