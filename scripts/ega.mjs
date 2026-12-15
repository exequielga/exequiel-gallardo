import { strict as assert } from "node:assert";
import { writeFile, readFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { startPreview } from "./serve.mjs";
const local = homedir() + "/AppData/Local/ms-playwright";
if (existsSync(local)) process.env.PLAYWRIGHT_BROWSERS_PATH ??= local;
const { browser } = await import("./chromium.mjs");
const b = await browser(),
  server = await startPreview({ port: 0 }),
  url = "http://127.0.0.1:" + server.address().port;
const out = "docs/pruebas/",
  checks = [],
  errors = [];
const ok = (name) => {
  checks.push(name);
  console.log(name);
};
const size = { width: 1366, height: 768 };
await mkdir("test-results", { recursive: true });
const p = await b.newPage({
  viewport: size,
  recordVideo: { dir: "test-results", size },
});
const video = p.video();
p.setDefaultTimeout(12000);
const wait = (ms) => p.waitForTimeout(ms);
const click = (sel) => p.click(sel);
const close = () => click("#close");
const trace = () => p.evaluate(() => window.recorded);
const pose = () =>
  p.evaluate(() => [
    parseFloat(document.querySelector("#person").style.left),
    document.querySelector("#person").dataset.state,
    document.querySelector("dialog").open,
  ]);
const landed = () => p.waitForSelector("dialog[open]");
const shot = async (name) => p.screenshot({ path: out + name + ".png" });
const floor = async (x, y) => {
  const box = await p.locator("#world").boundingBox();
  await p.evaluate(() =>
    document.addEventListener(
      "click",
      (ev) => {
        const box = document.querySelector("#world").getBoundingClientRect();
        window.floorX = ((ev.clientX - box.left) * 100) / box.width;
      },
      { capture: true, once: true },
    ),
  );
  await p.mouse.click(
    box.x + (box.width * x) / 100,
    box.y + (box.height * y) / 100,
  );
};
const idle = () => p.waitForSelector('#person[data-state="reposo"]');
const object = (k) => '[data-id="' + k + '"]';
async function verifyRail() {
  const positions = await p.locator("[data-room]").evaluateAll((items) =>
    items.map((a) => {
      const rect = a.getBoundingClientRect();
      return (
        rect.y > 0 &&
        rect.bottom <= innerHeight + 1 &&
        rect.x >= 0 &&
        rect.right <= innerWidth + 1 &&
        rect.height >= 38
      );
    }),
  );
  assert.deepEqual(positions, [true, true, true, true, true]);
}
try {
  p.on("pageerror", (e) => errors.push(e.message));
  await p.addInitScript(() => {
    window.recorded = [];
    document.addEventListener("ega:nav", (e) => window.recorded.push(e.detail));
  });
  await p.goto(url);
  await wait(700);
  await verifyRail();
  await shot("inicio1366");
  await click(".spot:nth-child(2)");
  await wait(160);
  assert.ok(!(await pose())[2]);
  await landed();
  assert.ok(await p.isVisible("#command"));
  await close();
  await click("#explore");
  await wait(600);
  await floor(14, 82);
  await wait(260);
  const [x, state, open] = await pose();
  assert.ok(x > 14 && x < 43 && !open && state === "desplazamiento");
  await idle();
  const delivered = await p.evaluate(() => window.floorX);
  assert.ok(
    Math.abs(delivered - 14) <
      100 / (await p.locator("#world").boundingBox()).width,
  );
  assert.ok(Math.abs((await pose())[0] - delivered) < 0.001);
  ok("EGA-02 suelo continuo");
  await click(object("formacion"));
  await wait(260);
  const [mx, , dialog] = await pose();
  assert.ok(mx > 14 && mx < 82 && !dialog);
  await shot("marcha");
  await landed();
  const history = await trace(),
    id = history.at(-1).id;
  assert.deepEqual(
    history.filter((e) => e.id === id).map((e) => e.type),
    ["solicitud", "marcha", "llegada", "acción"],
  );
  assert.equal(history.at(-1).x, 82);
  assert.ok(history.at(-1).y > 80);
  await wait(700);
  await close();
  await wait(100);
  assert.equal(
    await p.evaluate(() => document.activeElement.dataset.id),
    "formacion",
  );
  ok("EGA-03/04/16 llegada única al ancla y foco");
  await click(object("formacion"));
  await landed();
  const immediate = await trace();
  assert.equal(immediate.at(-3).type, "solicitud");
  await close();
  ok("EGA-10 interacción cercana");
  await click(object("software"));
  await wait(220);
  // Clic físico sobre el rombo mientras EGA sigue en movimiento.
  const board = await p.locator(object("diseno")).boundingBox();
  await p.mouse.click(board.x + board.width / 2, board.y + board.height / 2);
  await landed();
  assert.match(await p.innerText("#title"), /compras/);
  await wait(650);
  await close();
  ok("EGA-05 segundo objeto");
  await click(object("software"));
  await wait(190);
  await floor(81, 82);
  await idle();
  assert.ok(!(await pose())[2]);
  ok("EGA-06 suelo cancela");
  await click(object("software"));
  await wait(250);
  await click('[data-room="1"]');
  await wait(620);
  assert.equal(await p.getAttribute("#world", "data-art"), "ingresa");
  assert.ok(!(await pose())[2]);
  ok("EGA-07 cambio de etapa");
  await click(object("continuidad"));
  await wait(220);
  await p.keyboard.down("a");
  await wait(230);
  await p.keyboard.up("a");
  await wait(220);
  assert.ok(!(await pose())[2]);
  ok("EGA-08 teclado");
  await click("#next");
  await wait(120);
  assert.equal(await p.getAttribute("#world", "data-art"), "ingresa");
  await p.waitForSelector("#world[data-art=estudio]");
  await wait(580);
  await click("#guide");
  await wait(140);
  assert.ok(!(await pose())[2]);
  assert.equal(await p.getAttribute("#world", "data-art"), "estudio");
  await landed();
  await p.waitForSelector("#pauseGuide");
  await click("#pauseGuide");
  ok("EGA-11 puerta y guía");
  const log = await trace();
  for (const event of log.filter((e) => e.type === "cancelación")) {
    assert.ok(
      !log.some((other) => other.id === event.id && other.type === "acción"),
    );
  }
  assert.ok(log.filter((e) => e.type === "cancelación").length >= 4);
  for (const id of [1, 3, 6, 11, 12, 13])
    assert.deepEqual(
      log.filter((e) => e.id === id).map((e) => e.type),
      ["solicitud", "marcha", "llegada", "acción"],
    );
  for (const id of [5, 7, 9, 10])
    assert.deepEqual(
      log.filter((e) => e.id === id).map((e) => e.type),
      ["solicitud", "marcha", "cancelación"],
    );
  assert.equal(log.find((e) => e.id === 1 && e.type === "acción").y, 84);

  await writeFile(out + "traza-ega.json", JSON.stringify(log, null, 2));
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForSelector('#motion[aria-pressed="false"]');
  for (let i = 0; i < 5; i++) {
    await click('[data-room="' + i + '"]');
    assert.equal(await p.getAttribute("#person", "data-stage"), String(i + 1));
    assert.equal(
      await p.getAttribute("#face", "src"),
      "/assets/ega/rostro" + (i + 1) + ".webp",
    );
    assert.equal(await p.locator(".spot[data-id]").count(), 3);
    assert.equal(
      await p.getAttribute("[aria-current=step]", "data-room"),
      String(i),
    );
    await p.waitForSelector("#person.ready");
    await wait(150);
  }
  await click(object("registro"));
  await landed();
  assert.equal((await trace()).at(-3).type, "solicitud");
  await close();
  ok("EGA-01/12 sincronización y llegada reducida");
  await p.close();
  await video.saveAs(out + "navegacion.webm");
  await video.delete();
  const view = await b.newPage();
  for (const [width, height] of [
    [320, 640],
    [390, 844],
    [768, 1024],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
  ]) {
    await view.setViewportSize({ width, height });
    await view.goto(url);
    await view.waitForSelector("#person[data-stage]");
    await view.evaluate(() => document.fonts.ready);
    const valid = await view.locator("[data-room]").evaluateAll((items) =>
      items.every((el) => {
        const r = el.getBoundingClientRect();
        return (
          r.bottom <= innerHeight + 1 &&
          r.top >= 0 &&
          document
            .elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
            ?.closest("[data-room]") === el
        );
      }),
    );
    assert.ok(valid, "Hitos " + width);
  }
  ok("EGA-13/15 cinco hitos visibles y pulsables en seis tamaños");
  await view.setViewportSize(size);
  await view.goto(url + "/perfil.html#proyectos");
  await view.waitForTimeout(350);
  await view.screenshot({ path: out + "barra-proyectos.png" });
  assert.ok(
    await view
      .locator(".track")
      .evaluate(
        (el) =>
          el.getBoundingClientRect().bottom <= innerHeight &&
          window.scrollY > 0,
      ),
  );
  await view.click('[data-room="3"]');
  await view.waitForSelector("#world[data-art=servel]");
  ok("EGA-14 salto desde proyectos");
  assert.deepEqual(errors, []);
  await writeFile(
    out + "ega.json",
    JSON.stringify({ checks, errors }, null, 2),
  );
} finally {
  await b.close();
  server.close();
}
