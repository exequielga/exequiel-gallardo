import { browser } from "./chromium.mjs";
import { startPreview } from "./serve.mjs";
import { projects, profile } from "../src/profile.js";
import { rooms } from "../src/mundo.js";
import { writeFile } from "node:fs/promises";
import { strict as assert } from "node:assert";
const server = await startPreview({ port: 0 }),
  b = await browser(),
  url = "http://127.0.0.1:" + server.address().port;
const errors = [],
  access = [],
  log = [];
const base = "docs/pruebas/";
const record = (msg) => {
  log.push(msg);
  console.log(msg);
};
async function page(width, height, options = {}) {
  const p = await b.newPage({ viewport: { width, height }, ...options });
  p.setDefaultTimeout(12000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.status() + " " + r.url());
  });
  p.on("request", (r) => {
    if (!r.url().startsWith(url)) errors.push(r.url());
  });
  return p;
}
async function shot(p, name, fullPage = false) {
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    true,
    name,
  );
  const frame = await p.screenshot({ fullPage });
  // Un visor o el indexador de Windows puede retener brevemente el PNG anterior.
  for (let attempt = 0; ; attempt++) {
    try {
      await writeFile(base + name + ".png", frame);
      return;
    } catch (error) {
      if (!["UNKNOWN", "EPERM", "EBUSY"].includes(error.code) || attempt >= 4)
        throw error;
      await new Promise((resolve) => setTimeout(resolve, 150 * 2 ** attempt));
    }
  }
}
async function axe(p, name) {
  await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
  const violations = await p.evaluate(async () =>
    (
      await axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
        },
      })
    ).violations.map((v) => [v.id, v.nodes.map((n) => n.target.join(" "))]),
  );
  access.push([name, violations]);
}
const clickText = (p, label) =>
  p.getByRole("button", { name: label, exact: true }).click();
try {
  record("Chromium " + b.version() + " · Node " + process.version);
  const p = await page(1440, 900);
  await p.goto(url);
  await p.waitForTimeout(650);
  await shot(p, "inicio1440");
  await axe(p, "inicio");
  assert.equal(await p.getAttribute("#sound", "aria-pressed"), "false");
  await p.click("#sound");
  assert.equal(await p.getAttribute("#sound", "aria-pressed"), "true");
  await p.click("#sound");
  await p.click("#fullscreen");
  await p.waitForFunction(() => !!document.fullscreenElement);
  await p.click("#fullscreen");
  await p.waitForFunction(() => !document.fullscreenElement);
  const dl = p.waitForEvent("download");
  await p.click("header .cv");
  assert.equal((await dl).suggestedFilename(), "cv-exequiel-gallardo.pdf");
  await p.click("#help");
  await p.keyboard.press("Escape");
  assert.equal(await p.evaluate(() => document.activeElement.id), "help");
  await p.click("#motion");
  await p.focus("#world");
  await p.keyboard.press("d");
  assert.equal(
    await p.locator("#person").evaluate((el) => el.style.left),
    "65%",
  );
  await p.keyboard.press("a");
  await p.click("#motion");
  await p.click("#explore");
  await p.waitForTimeout(700);
  await shot(p, "ufro1440");
  await axe(p, "escenario");
  await p.focus("#world");
  await p.keyboard.down("ArrowLeft");
  await p.waitForTimeout(360);
  await p.keyboard.up("ArrowLeft");
  assert.ok(
    parseFloat(await p.locator("#person").evaluate((el) => el.style.left)) < 43,
  );
  await p.keyboard.press("e");
  await p.waitForSelector("dialog[open]");
  await p.keyboard.press("Escape");
  await p.click("#next");
  await p.waitForSelector("#world[data-art=ingresa]");
  await p.click("#previous");
  await p.waitForSelector("#world[data-art=ufro]");
  await p.click(".chat");
  await p.click("#try");
  await p.waitForSelector(".demo");
  await p.click("#close");
  record(
    "CV, sonido, pantalla completa, ayuda, foco, teclado, cambio de etapa y conversación",
  );
  for (let i = 0; i < 5; i++) {
    await p.click('[data-room="' + i + '"]');
    await p.waitForTimeout(700);
    await shot(p, "sala-" + (i + 1));
    for (const [j, o] of rooms[i].objects.entries()) {
      const key = o.id;
      await p.click('[data-id="' + key + '"]');
      await p.waitForSelector(".restart");
      const action = (s) => clickText(p, s);
      const match = async (re) =>
        assert.match(await p.innerText("output"), re, key);
      switch (key) {
        case "software":
          await action("Consolidar");
          await match(/Falta/);
          for (const v of [
            "Preparar pauta",
            "Aplicar prueba",
            "Validar respuestas",
            "Consolidar",
            "Vacía",
          ])
            await action(v);
          await match(/Revisar/);
          await action("B");
          await match(/válida/);
          await axe(p, "simulación");
          await shot(p, "flujo1440");
          break;
        case "diseno":
          await action("1 · Solicitud");
          await match(/Revisa/);
          await action("2 · Orden emitida");
          await match(/✓/);
          break;
        case "gestion":
        case "arquitectura": {
          const list =
            key === "gestion"
              ? ["Crear solicitud", "Adjuntar respaldo", "Enviar a revisión"]
              : ["Registrar venta", "Validar monto", "Emitir ejemplo"];
          await action(list[2]);
          await match(/Antes/);
          for (const x of list) await action(x);
          await match(/✓/);
          break;
        }
        case "riesgos":
          await action("Reducir las pruebas");
          await match(/costa/);
          await action("Acordar una entrega parcial");
          await match(/Conservas/);
          for (const sel of (await p.locator("select").all()).slice(0, 2))
            await sel.selectOption({ index: 2 });
          await match(/9\/9/);
          await action("Verificar despliegue");
          await match(/Bloqueado/);
          await p.locator("select").last().selectOption({ index: 1 });
          await action("Verificar despliegue");
          await match(/✓/);
          break;
        case "continuidad": {
          const income = p.locator(".demo input").first();
          await income.fill("0");
          await action("Comparar");
          await match(/enteros/);
          await income.fill("800000");
          await action("Comparar");
          await match(/30.000/);
          break;
        }
        case "integracion":
          await action("Distribuir");
          await match(/Faltan/);
          await p.locator("select").selectOption({ index: 1 });
          await action("Distribuir");
          await match(/✓/);
          break;
        case "consultoria":
          await action("Conectar");
          await match(/directa/);
          for (const sel of await p.locator("select").all())
            await sel.selectOption({ index: 1 });
          await action("Conectar");
          await match(/✓/);
          break;
        case "seguridad":
          for (const [index, expected] of [
            [2, /Falta/],
            [0, /A\.$/],
            [1, /B\.$/],
          ]) {
            await p.locator("select").selectOption({ index });
            await match(expected);
          }
          break;
        case "auditoria":
          for (const s of ["01", "01", "03", "04"])
            await p
              .locator(".demo button")
              .filter({ hasText: s })
              .first()
              .click();
          await match(/✓/);
          break;
        case "registro":
          for (const button of await p.locator(".demo .actions button").all())
            await button.click();
          await match(/✓/);
          break;
        case "datos":
          await action("Cargar");
          await match(/Primero/);
          await action("Normalizar");
          await action("Cargar");
          await match(/✓/);
          break;
        case "ia":
          await action("Buscar");
          await match(/Sin coincidencias/);
          await p.fill(".demo input", "riesgos");
          await action("Buscar");
          await match(/Guía 03/);
          break;
        case "proyectos":
          await action("Comprobar");
          await match(/Falta/);
          for (const sel of await p.locator("select").all())
            await sel.selectOption({ index: 1 });
          await action("Comprobar");
          await match(/✓/);
          assert.equal(await p.locator(".demo a").count(), 4);
          break;
        default:
          await p.locator(".demo button").first().click();
          await match(/.{10}/);
      }
      await shot(p, "demo-" + key);
      await p.click(".restart");
      assert.equal(await p.locator(".restart").count(), 1);
      await p.keyboard.press("Escape");
    }
  }
  await p.reload();
  assert.match(await p.innerText("[data-map]"), /15\/15/);
  await p.click("[data-map]");
  await p.click('[data-skill="4"]');
  await shot(p, "mapa");
  await axe(p, "mapa");
  assert.match(await p.innerText("#evidence"), /Servel/);
  p.once("dialog", (d) => d.accept());
  await p.click("#reset");
  await p.click("#close");
  assert.equal(await p.locator(".track .visited").count(), 0);
  record(
    "Cinco salas, 15 hallazgos, demostraciones, mapa, persistencia y reinicio confirmado",
  );
  await p.click("#guide");
  await p.click("#nextGuide");
  await p.click("#prevGuide");
  await p.click("#pauseGuide");
  await p.click("#guide");
  await p.waitForSelector("#nextGuide");
  assert.match(await p.innerText("#context"), /3\/15/);
  for (let i = 2; i < 15; i++) await p.click("#nextGuide");
  await p.waitForSelector("#evidence");
  await p.click("#close");
  await p.click("#terminal");
  await p.fill("#command", "form");
  await p.keyboard.press("Tab");
  assert.equal(await p.inputValue("#command"), "formación");
  await p.keyboard.press("Enter");
  await p.keyboard.press("ArrowUp");
  assert.equal(await p.inputValue("#command"), "formación");
  await p.keyboard.press("ArrowDown");
  await p.fill("#command", "<b>prueba</b>");
  await p.keyboard.press("Enter");
  assert.equal(await p.locator("#output b").count(), 0);
  assert.match(await p.innerText("#output"), /desconocido/);
  for (const option of await p.locator(".quick button").all())
    await option.click();
  assert.equal(await p.innerText("#output"), "");
  await clickText(p, "proyectos");
  assert.equal(await p.locator("#output a").count(), projects.length);
  await shot(p, "terminal");
  await axe(p, "terminal");
  record(
    "Guía completa con pausa, avance y retroceso. Terminal, sugerencias, Tab y entrada desconocida",
  );
  await p.goto(url + "/perfil.html");
  await p.waitForTimeout(390);
  await shot(p, "perfil");
  await axe(p, "perfil");
  for (const hash of ["sintesis", "trayectoria", "proyectos", "formacion"]) {
    await p.locator("#" + hash).evaluate((e) => e.scrollIntoView());
    await shot(p, hash);
  }
  await p.selectOption("#periodo", "2");
  assert.equal(await p.locator(".project:visible").count(), 2);
  await p.selectOption("#periodo", "*");
  assert.equal(await p.locator(".project:visible").count(), projects.length);
  await p.evaluate(() => scrollTo(0, 0));
  await p.click("[data-map]");
  await p.waitForSelector(".matrix");
  await p.click("#close");
  assert.equal(await p.getAttribute("footer .solid", "href"), profile.linkedin);
  for (const project of projects) {
    await p.goto(url + "/casos/" + project.id + ".html");
    assert.equal(await p.innerText("h1"), project.title);
    if (project.number === "01") {
      await shot(p, "caso");
      await p.locator(".facts").evaluate((e) => e.scrollIntoView());
      await shot(p, "ficha");
      await axe(p, "caso");
    }
  }
  await p.close();
  const disabled = await page(390, 844);
  await disabled.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw Error("Sin almacenamiento");
      },
    }),
  );
  await disabled.goto(url + "/?etapa=4");
  await disabled.click('[data-id="auditoria"]');
  await disabled.click("#close");
  assert.match(await disabled.innerText("[data-map]"), /1\/15/);
  await disabled.close();
  const plain = await page(390, 844, { javaScriptEnabled: false });
  await plain.goto(url + "/perfil.html");
  assert.equal(await plain.locator(".job").count(), 5);
  assert.equal(await plain.locator(".project").count(), projects.length);
  await plain.close();
  record(
    "Perfil sin JavaScript, enlace de LinkedIn, diecisiete rutas de caso y mapa directo",
  );
  for (const [w, h] of [
    [390, 844],
    [768, 1024],
    [1920, 1080],
    [320, 640],
    [1024, 768],
  ]) {
    const m = await page(w, h, {
      hasTouch: true,
      isMobile: true,
      reducedMotion: "reduce",
    });
    await m.goto(url);
    assert.equal(await m.getAttribute("#motion", "aria-pressed"), "false");
    await shot(m, "inicio" + w);
    await m.tap("#explore");
    await shot(m, "ufro" + w);
    if (await m.isVisible("#verZona")) await m.tap("#verZona");
    await m.tap('[data-id="software"]');
    await m.tap(".demo .actions button:nth-child(3)");
    await shot(m, "flujo" + w);
    await m.tap("#close");
    if (w <= 768) {
      for (let i = 0; i < 5; i++) {
        if (i) await m.tap("#next");
        if (w === 390 && i) await shot(m, "movil-" + (i + 1));
        const collisions = await m.evaluate(() => {
          const rects = [...document.querySelectorAll(".chat,.spot span")].map(
            (n) => n.getBoundingClientRect(),
          );
          return rects
            .flatMap((r, j) =>
              rects
                .slice(j + 1)
                .map((s, k) => [
                  j,
                  k + j + 1,
                  Math.min(r.right, s.right) - Math.max(r.left, s.left),
                  Math.min(r.bottom, s.bottom) - Math.max(r.top, s.top),
                ]),
            )
            .filter(([, , a, b]) => a > 0 && b > 0);
        });
        assert.deepEqual(
          collisions,
          [],
          "Solapamiento " + w + " sala " + (i + 1),
        );
      }
    }
    if (w === 390) {
      await m.tap("[data-map]");
      await shot(m, "mapa-movil");
      await m.tap("#close");
      await m.tap("#menu");
      await m.tap('nav a[href$="contacto"]');
      await m.waitForURL("**/perfil.html#contacto");
      await shot(m, "perfil-movil");
    }
    await m.close();
    record("Toque, movimiento reducido y ancho " + w + " × " + h);
  }
  assert.deepEqual(errors, []);
  assert.ok(
    access.every(([, violations]) => !violations.length),
    "Revisar informe axe",
  );
  record(
    "Sin excepciones, errores de consola, respuestas HTTP fallidas ni solicitudes externas",
  );
} finally {
  await writeFile(
    base + "informe.json",
    JSON.stringify({ log, errors, access }, null, 2),
  );
  console.log(JSON.stringify(access));
  await b.close();
  server.close();
}
