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
const flags = [];
try {
  for (let [width, height] of [
    [1920, 1080],
    [1440, 900],
    [1024, 768],
    [1366, 768],
    [1280, 720],
    [768, 1024],
    [390, 844],
    [320, 640],
  ]) {
    await p.setViewportSize({ width, height });
    await p.goto(url);
    await p.waitForSelector("#world[data-ready]");
    await p.evaluate(() => document.fonts.ready);
    await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    for (let i = 0; i < 5; i++) {
      await p.click('[data-room="' + i + '"]');
      await p.waitForSelector("#person.ready");
      if (await p.isVisible("#verZona")) await p.click("#verZona");
      const results = await p.evaluate(async () => {
        const violations = (
          await axe.run(document, {
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
            },
          })
        ).violations.map((v) => [v.id, v.nodes.map((n) => n.target.join(" "))]);
        let list = [...document.querySelectorAll(".spot span,.chat")],
          rects = list.map((n) => n.getBoundingClientRect());
        const obs = [];
        rects.forEach((r, i) => {
          const n = list[i];
          if (!r.width) return;
          const inTools = !!n.closest(".tools");
          const b = n.closest("button");
          if (
            n.matches("span") &&
            (!b.getAttribute("aria-label").startsWith(n.innerText) ||
              getComputedStyle(n).opacity !== "1")
          )
            obs.push([n.innerText, b.getAttribute("aria-label")]);
          if (
            r.left < 0 ||
            r.right > innerWidth ||
            r.top < 0 ||
            (!inTools &&
              r.bottom >
                document.querySelector(".timeline").getBoundingClientRect().top)
          )
            obs.push([n.innerText, r.toJSON()]);
          for (let j = 0; j < i; j++) {
            let s = rects[j];
            if (
              s.width &&
              r.left < s.right &&
              r.right > s.left &&
              r.top < s.bottom &&
              r.bottom > s.top
            )
              obs.push([n.innerText, list[j].innerText]);
          }
        });
        return { obs, violations };
      });
      if (await p.locator(".tools .chat").count()) {
        await p.focus(".tools .chat");
        await p.waitForTimeout(40);
        assert.ok(
          await p.locator(".tools .chat").evaluate((n) => {
            const r = n.getBoundingClientRect();
            return (
              r.top >= 0 &&
              r.bottom <=
                document.querySelector(".timeline").getBoundingClientRect()
                  .top &&
              document
                .elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
                ?.closest("button") === n
            );
          }),
        );
      }
      flags.push({ width, stage: i + 1, ...results });
      if (results.obs.length || results.violations.length)
        console.log(JSON.stringify(flags.at(-1)));
    }
  }
  fs.writeFileSync(out + "etiquetas.json", JSON.stringify(flags, null, 2));
  assert.ok(flags.every((t) => !t.obs.length && !t.violations.length));
  console.log(
    "Combinaciones sin colisiones ni incidencias de axe",
    flags.length,
  );

  const landscape = [];
  for (const [width, height] of [
    [640, 360],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p.goto(url + "/?etapa=1");
    await p.waitForSelector("#person.ready");
    await p.click("#verZona");
    const bounds = await p.evaluate(() => ({
      width: innerWidth,
      height: innerHeight,
      scrollY,
      bottom: document.querySelector("#person").getBoundingClientRect().bottom,
      rail: document.querySelector(".timeline").getBoundingClientRect().top,
      overflow: document.documentElement.scrollWidth - innerWidth,
    }));
    assert.ok(
      bounds.scrollY > 0 &&
        bounds.bottom < bounds.rail &&
        bounds.overflow === 0,
    );
    landscape.push(bounds);
  }
  fs.writeFileSync(out + "horizontal.json", JSON.stringify(landscape, null, 2));
  await p.setViewportSize({ width: 1366, height: 768 });
  // Tomar las muestras en la misma sala y sin la inyección de axe de las pruebas anteriores.
  const cycles = [];
  const client = await p.context().newCDPSession(p);
  await client.send("Performance.enable");
  await p.goto(url + "/?etapa=1");
  await p.waitForSelector("#person.ready");
  for (let i = 1; i <= 60; i++) {
    await p.evaluate(
      (n) => document.querySelectorAll("[data-room]")[n % 5].click(),
      i,
    );
    await p.waitForSelector("#person.ready");
    await p.evaluate(() => document.querySelector("#back").decode());
    if (i % 10 === 0) {
      await p.waitForTimeout(440);
      await client.send("HeapProfiler.collectGarbage");
      const { metrics } = await client.send("Performance.getMetrics");
      const live = await p.evaluate(() => ({
        spots: document.querySelectorAll(".spot").length,
        canvas: document.querySelectorAll("canvas").length,
        npc: document.querySelectorAll(".npc").length,
        dom: document.querySelectorAll("*").length,
        animations: document.getAnimations().length,
      }));
      cycles.push({
        switches: i,
        ...live,
        ...Object.fromEntries(
          metrics
            .filter((m) =>
              [
                "JSHeapUsedSize",
                "Nodes",
                "JSEventListeners",
                "Documents",
              ].includes(m.name),
            )
            .map((m) => [m.name, m.value]),
        ),
      });
    }
  }
  console.table(cycles);
  fs.writeFileSync(out + "ciclos.json", JSON.stringify(cycles, null, 2));

  assert.ok(
    cycles.every(
      (c) =>
        c.spots === 3 &&
        c.canvas === 3 &&
        c.npc === 1 &&
        c.dom === cycles[0].dom,
    ),
  );
} finally {
  await b.close();
  s.close();
}
