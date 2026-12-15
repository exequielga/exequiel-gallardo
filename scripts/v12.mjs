import { startPreview } from "./serve.mjs";
import { browser } from "./chromium.mjs";
import { projects, career } from "../src/profile.js";
import { galeria, maestros } from "../src/evidencias.js";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import sharp from "sharp";
const out = "docs/calidad/capturas/",
  report = { covers: [], links: [], sea: [], reflow: [], errors: [] };
fs.mkdirSync(out, { recursive: true });
const digest = (f) =>
  createHash("sha256").update(fs.readFileSync(f)).digest("hex");
const art = () =>
  Object.values(maestros).map(({ original, web }) => [
    digest(original),
    digest(web),
  ]);
const old = art();
execFileSync(process.execPath, ["scripts/portadas.mjs"]);
assert.deepEqual(art(), old);
assert.equal(Object.keys(maestros).length, 7);
const priv = "referencias-privadas/",
  files = (dir) =>
    fs
      .readdirSync(dir, { recursive: true })
      .filter((f) => fs.statSync(dir + f).isFile());
const hashes = new Set(
  fs.existsSync(priv) ? files(priv).map((f) => digest(priv + f)) : [],
);
for (const dir of ["public/", "dist/"]) {
  const names = files(dir);
  for (const name of names) {
    assert.doesNotMatch(
      name,
      /referencias-privadas|buceo|\.zip$|\.docx?$|\.env$|\.png$|\.webm$/i,
    );
    if (!name.endsWith("cv-exequiel-gallardo.pdf"))
      assert.ok(!hashes.has(digest(dir + name)), name);
    if (name.match(/\.(html|css|js)$/))
      assert.doesNotMatch(
        fs.readFileSync(dir + name, "utf8"),
        /buceo|burbujas|referencias-privadas/i,
      );
  }
  report[dir] = names.length;
}
report.privateHashes = hashes.size;
const site = new URL(
  process.env.SITE_URL || "https://exequiel-gallardo.pages.dev/",
).origin;
const xml = fs.readFileSync("dist/sitemap.xml", "utf8");
assert.equal(xml.match(/<loc>/g).length, 19);
assert.ok(
  fs.readFileSync("dist/robots.txt", "utf8").includes(site + "/sitemap.xml"),
);
const { width, height } = await sharp("dist/assets/social.jpg").metadata();
assert.deepEqual([width, height], [1200, 630]);
const descriptions = new Set();
for (const path of [
  "/",
  "/perfil.html",
  ...projects.map((p) => "/casos/" + p.id + ".html"),
]) {
  const html = fs.readFileSync(
    "dist" + (path === "/" ? "/index.html" : path),
    "utf8",
  );
  assert.ok(xml.includes("<loc>" + site + path + "</loc>"));
  for (const tag of [
    'rel="canonical" href="' + site + path + '"',
    'property="og:url" content="' + site + path + '"',
    'property="og:image" content="' + site + '/assets/social.jpg"',
    'rel="icon"',
  ])
    assert.ok(html.includes(tag), path + tag);
  if (path.startsWith("/casos/"))
    descriptions.add(
      html.match(/<meta name="description" content="([^"]+)"/)[1],
    );
}
assert.equal(descriptions.size, 17);
const b = await browser(),
  s = await startPreview({ port: 0 }),
  url = "http://127.0.0.1:" + s.address().port,
  p = await b.newPage({ viewport: { width: 1366, height: 768 } });
p.on("pageerror", (e) => report.errors.push(e.message));
p.on("response", (r) => {
  if (r.status() >= 400) report.errors.push(r.url());
});
p.setDefaultTimeout(6500);
const wait = (ms) => p.waitForTimeout(ms);
const shot = async (name) => {
  await wait(245);
  await p.screenshot({ path: out + "v12-" + name + ".png" });
};
const go = async (path) => {
  await p.goto(url + path);
  await p.evaluate(() => document.fonts.ready);
};
const checkAxe = async () => {
  await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
  const issues = await p.evaluate(async () =>
    (
      await axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
        },
      })
    ).violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
  );
  assert.deepEqual(issues, []);
};
try {
  for (const [id, items] of Object.entries(galeria)) {
    const project = projects.find((p) => p.id === id);
    assert.equal(maestros[id].alt, project.alt);
    const { original, web } = maestros[id];
    assert.equal(digest(web), digest("dist/" + web.slice(7)));
    assert.ok((await sharp(original).metadata()).width >= 1200);
    await go("/casos/" + id + ".html");
    await p.locator(".case img").evaluate((el) => el.decode());
    assert.equal(await p.getAttribute(".case img", "alt"), project.alt);
    assert.equal(await p.getAttribute(".case a[target]", "href"), project.link);
    if (["hormigon", "michis"].includes(id))
      assert.match(await p.innerText(".case a[target]"), /Jugar en línea/);
    await shot("caso-" + id);
    assert.equal(await p.locator(".galeria a").count(), items.length);
    await p.locator(".galeria a").first().focus();
    await p.keyboard.press("Enter");
    await p.waitForSelector("#visor[open]");
    assert.equal(await p.evaluate(() => document.activeElement.id), "cerrar");
    for (const [i, item] of items.entries()) {
      if (i) await p.keyboard.press("ArrowRight");
      await p.locator(".zoom img").evaluate((el) => el.decode());
      assert.equal(
        await p
          .getAttribute(".zoom img", "src")
          .then((src) => new URL(src).pathname),
        item.src,
      );
      assert.equal(await p.getAttribute(".zoom img", "alt"), item.alt);
      report.links.push(item.src);
    }
    await p.keyboard.press("ArrowLeft");
    await shot("galeria-" + id);
    if (id === "tenders") await checkAxe();
    await p.click("#ampliar");
    assert.ok(
      await p
        .locator(".zoom")
        .evaluate(
          (el) =>
            el.classList.contains("full") && el.scrollHeight >= el.clientHeight,
        ),
    );
    await p.keyboard.press("Escape");
    await wait(70);
    assert.ok(
      await p
        .locator(".galeria a")
        .first()
        .evaluate((n) => n === document.activeElement),
    );
    report.covers.push(id);
  }
  console.log("Galerías", report.covers.length, report.links.length);
  await go("/perfil.html#intereses");
  await p.waitForFunction(() =>
    [...document.querySelectorAll(".paisaje img")].every((n) => n.naturalWidth),
  );
  const landscape = await p
    .locator(".mar article")
    .evaluateAll((nodes) =>
      nodes.map((n) => [
        n.getBoundingClientRect().top,
        n.querySelector("h3").innerText,
        n.querySelector("p").innerText,
      ]),
    );
  assert.equal(landscape.length, 2);
  assert.equal(landscape[0][0], landscape[1][0]);
  assert.ok(landscape.every((n) => n[2].length > 20));
  report.flight = await p.evaluate(async () => {
    const { birds, officeSky } = await import("/cielo.js");
    const c = document.createElement("canvas");
    c.width = 960;
    c.height = 480;
    const ctx = c.getContext("2d");
    const result = [];
    for (let i = 0; i < 12; i++) {
      ctx.clearRect(0, 0, 960, 480);
      birds(ctx, i * 0.16, 55, 847, 53, 39, "#442233", 1);
      const pixels = ctx.getImageData(0, 0, 960, 100).data,
        coords = [];
      for (let j = 3; j < pixels.length; j += 4)
        if (pixels[j]) coords.push(Math.floor(j / 4));
      const rows = coords.map((n) => Math.floor(n / 960));
      result.push({
        x: Math.min(...coords.map((n) => n % 960)),
        wing: Math.max(...rows) - Math.min(...rows),
      });
      for (const [office, edge] of [
        ["inicio", 511],
        ["mop", 483],
      ]) {
        ctx.clearRect(0, 0, 960, 480);
        officeSky(ctx, office, i * 2);
        if (ctx.getImageData(edge, 0, 1, 480).data.some(Boolean))
          throw Error("Ventana sin máscara");
      }
    }
    return result;
  });
  assert.ok(new Set(report.flight.map((f) => f.wing)).size >= 3);
  assert.ok(report.flight.at(-1).x > report.flight[0].x);
  const pixels = () =>
    p.evaluate(() =>
      [...document.querySelectorAll(".paisaje canvas")].map((c) => {
        const ctx = c.getContext("2d");
        const sum = (x, y, w, h) => {
          let hash = 0,
            n = 0;
          for (const alpha of ctx
            .getImageData(x, y, w, h)
            .data.filter((_, i) => i % 4 === 3)) {
            hash = (Math.imul(hash, 31) + alpha) >>> 0;
            if (alpha) n++;
          }
          return [n, hash];
        };
        const beach = c.closest(".detector");
        return {
          clouds: sum(0, 0, 860, beach ? 51 : 32),
          waves: sum(0, beach ? 128 : 170, 860, beach ? 64 : 110),
          person: sum(400, 55, 10, 43),
          horizon: sum(0, beach ? 119 : 155, 860, 3),
        };
      }),
    );
  for (let i = 0; i < 5; i++) {
    await wait(480);
    report.sea.push(await pixels());
    await p.locator(".mar").screenshot({ path: out + "v12-mar-" + i + ".png" });
  }
  for (const k of [0, 1]) {
    for (const part of ["waves", "clouds"])
      assert.ok(new Set(report.sea.map((row) => row[k][part][1])).size >= 3);
    for (const part of ["person", "horizon"])
      assert.ok(
        report.sea.every((row) => row[k][part][0] === 0),
        part,
      );
  }
  async function frozen() {
    await wait(200);
    const a = await pixels();
    await wait(460);
    assert.deepEqual(await pixels(), a);
  }
  await p.click("[data-ambiente]");
  await frozen();
  assert.equal(await p.getAttribute("#motion", "aria-pressed"), "false");
  await p.click("[data-ambiente]");
  await p.emulateMedia({ reducedMotion: "reduce" });
  await frozen();
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      value: true,
      configurable: true,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await frozen();
  await p.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event("visibilitychange"));
    document.querySelector("[data-map]").click();
  });
  await p.waitForSelector("dialog[open]");
  await frozen();
  await p.keyboard.press("Escape");
  await p.evaluate(() => scrollTo(0, 0));
  await frozen();
  await p.evaluate(() => document.querySelector("#intereses").scrollIntoView());
  await wait(380);
  const active = await pixels();
  await wait(390);
  assert.notDeepEqual(await pixels(), active);
  await p.click("[data-ambiente]");
  await go("/?etapa=1");
  assert.equal(await p.getAttribute("#motion", "aria-pressed"), "false");
  await p.click("#motion");
  console.log("Paisajes, máscaras, preferencia global y pausa");
  for (const path of [
    "/",
    ...["proyectos", "formacion", "intereses", "contacto"].map(
      (k) => "/perfil.html#" + k,
    ),
  ]) {
    await go(path);
    await wait(450);
    await shot(path === "/" ? "portada" : path.split("#")[1]);
  }
  for (const [width, height] of [
    [683, 384],
    [640, 360],
    [844, 390],
    [320, 640],
    [390, 844],
  ]) {
    await p.setViewportSize({ width, height });
    for (let i = 1; i <= 5; i++) {
      await go("/?etapa=" + i);
      await p.waitForSelector("#person.ready");
      const state = await p.evaluate(() => {
        const q = (k) => document.querySelector(k),
          r = (k) => q(k).getBoundingClientRect();
        return {
          overflow: document.documentElement.scrollWidth - innerWidth,
          place: r("#place").top,
          body: q("#brief p").innerText,
          end: r("#brief a").bottom,
          start: r("#scene").top,
          bar: r(".timeline").top,
        };
      });
      assert.equal(state.overflow, 0);
      assert.equal(state.body, career[5 - i].body);
      assert.ok(state.place > 0 && state.end < state.start);
      if (i === 2) await shot("baja-" + width);
      if (await p.isVisible("#verZona")) await p.click("#verZona");
      assert.ok(
        await p.evaluate(
          () =>
            document.querySelector("#person").getBoundingClientRect().bottom <=
            document.querySelector(".timeline").getBoundingClientRect().top + 1,
        ),
      );
      report.reflow.push({ width, height, i, ...state });
    }
    if (width === 320) {
      await go("/perfil.html#intereses");
      const r = await p
        .locator(".mar article")
        .evaluateAll((els) => els.map((e) => e.getBoundingClientRect()));
      assert.ok(r[1].top >= r[0].bottom);
      await shot("intereses-movil");
      await go("/casos/michis.html");
      await p.click(".galeria a");
      await shot("galeria-movil");
      assert.ok(
        await p
          .locator("#visor")
          .evaluate((d) => d.scrollWidth === d.clientWidth),
      );
    }
  }
  // Duplicar la escala CSS del texto además del viewport de 683 × 384.
  await p.setViewportSize({ width: 683, height: 384 });
  await go("/?etapa=2");
  await p.evaluate(() => {
    for (const [n, f] of [
      ...document.querySelectorAll(
        ".roomInfo h1,.roomInfo h2,.roomInfo p,.roomInfo a,#dates",
      ),
    ].map((n) => [n, parseFloat(getComputedStyle(n).fontSize)]))
      n.style.setProperty("font-size", 2 * f + "px", "important");
  });
  assert.ok(
    await p.evaluate(
      () =>
        document.documentElement.scrollWidth === innerWidth &&
        document.querySelector("#brief a").getBoundingClientRect().bottom <
          document.querySelector("#scene").getBoundingClientRect().top,
    ),
  );
  await shot("texto-doble");
  const scaled = await b.newPage({
    viewport: { width: 683, height: 384 },
    deviceScaleFactor: 2,
  });
  await scaled.goto(url + "/?etapa=2");
  await scaled.waitForSelector("#person.ready");
  assert.ok(
    await scaled.evaluate(
      () =>
        devicePixelRatio === 2 &&
        document.documentElement.scrollWidth === innerWidth &&
        document.querySelector("#brief a").getBoundingClientRect().bottom <
          document.querySelector("#scene").getBoundingClientRect().top,
    ),
  );
  await scaled.screenshot({ path: out + "v12-reflujo-200.png" });
  await scaled.close();
  assert.deepEqual(report.errors, []);
  fs.writeFileSync("docs/calidad/v12.json", JSON.stringify(report, null, 2));
  console.log("Reflujo", report.reflow.length, "Errores", report.errors);
} finally {
  await b.close();
  s.close();
}
