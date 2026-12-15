import assert from "node:assert/strict";
import { projects, profile } from "../src/profile.js";
import { comparar } from "../src/archivo.js";
import { startPreview } from "./serve.mjs";
import { browser } from "./chromium.mjs";
import fs from "node:fs";
const b = await browser(),
  s = await startPreview({ port: 0 }),
  url = "http://127.0.0.1:" + s.address().port,
  out = "docs/calidad/capturas/";
fs.mkdirSync(out, { recursive: true });
const p = await b.newPage({
  viewport: { width: 1366, height: 768 },
  reducedMotion: "reduce",
});
p.setDefaultTimeout(4000);
const result = {
  urls: [
    "https://mopzaniarcc.pages.dev/",
    "https://juego-joso-antu.pages.dev/",
    "https://maparcc.mop.gob.cl/",
    "https://certificadosproveedores.mop.gob.cl/",
    "https://simuladordeobrasrcc.mop.gob.cl/",
    "https://cesantia.ingresa.cl/",
    "https://contingencia.ingresa.cl/",
  ],
  errors: [],
  filters: [],
  checks: [],
};
const ok = (name) => result.checks.push(name);
p.on("pageerror", (e) => result.errors.push(e.message));
try {
  await p.addInitScript(() => {
    window.events = [];
    window.sources = [];
    document.addEventListener("ega:audio", (e) => window.events.push(e.detail));
    window.AudioContext = class extends AudioContext {
      constructor() {
        super();
        window.testAudio = this;
      }
      createBufferSource() {
        const v = super.createBufferSource();
        sources.push(v);
        return v;
      }
    };
  });
  await p.goto(url);
  const silent = async () =>
    assert.deepEqual(
      await p.evaluate(() => [
        !!window.testAudio,
        sources.length,
        document.querySelector("#sound").ariaPressed,
      ]),
      [false, 0, "false"],
    );
  await silent();
  await p.click("#sound");
  await p.waitForFunction(() => events.some((e) => e.type === "inicio"));
  result.music = await p.evaluate(() => {
    const { buffer, loop } = sources[0],
      pcm = buffer.getChannelData(0);
    return {
      peak: pcm.reduce((a, v) => Math.max(a, Math.abs(v)), 0),
      rms: Math.sqrt(pcm.reduce((a, v) => a + v * v, 0) / pcm.length),
      duration: buffer.duration,
      loop,
      state: testAudio.state,
    };
  });
  assert.ok(
    result.music.rms > 0.01 &&
      result.music.peak < 1 &&
      result.music.loop &&
      result.music.state === "running",
  );
  await p.focus("#volumen");
  await p.keyboard.press("ArrowRight");
  await p.click('[data-room="2"]');
  for (const hidden of [true, false]) {
    await p.evaluate((value) => {
      Object.defineProperty(document, "hidden", { configurable: true, value });
      document.dispatchEvent(new Event("visibilitychange"));
    }, hidden);
    await p.waitForFunction(
      (type) => events.at(-1).type === type,
      hidden ? "oculto" : "visible",
    );
    assert.equal(
      await p.evaluate(() => testAudio.state),
      hidden ? "suspended" : "running",
    );
  }
  await p.click("#sound");
  await p.waitForFunction(() => testAudio.state === "suspended");
  await p.click("#sound");
  await p.waitForFunction(() => events.at(-1).type === "inicio");
  result.events = await p.evaluate(() => events);
  assert.equal(await p.evaluate(() => sources.length), 1);
  assert.ok(
    result.events.some(
      (e) => e.type === "volumen" && Math.abs(e.volume - 0.21) < 0.001,
    ),
  );
  assert.ok(result.events.some((e) => e.type === "escena" && e.scene === 3));
  assert.ok(
    result.events.some(
      (e) => e.type === "silencio" && e.volume === 0 && !e.enabled,
    ),
  );
  await p.reload();
  await silent();
  await p.evaluate(() => {
    AudioContext.prototype.resume = () => Promise.reject(new Error("prueba"));
  });
  await p.click("#sound");
  await p.waitForFunction(() => events.at(-1)?.type === "rechazo");
  result.failure = await p.evaluate(() => events.at(-1));
  assert.equal(result.failure.volume, 0);
  ok("Audio, recarga, volumen, rechazo, visibilidad simulada y una fuente");
  for (let link of result.urls)
    assert.ok(projects.some((item) => item.link === link));
  assert.deepEqual(projects, [...projects].sort(comparar));
  for (let project of projects) {
    assert.ok(
      project.audience &&
        project.alt &&
        project.estado &&
        project.tipoFecha &&
        project.fuenteFecha &&
        project.precisionFecha,
    );
    assert.equal(!!project.fechaReferencia, !!project.stage);
    assert.ok(fs.existsSync("dist/assets/archivo/" + project.id + ".webp"));
  }
  await p.goto(url + "/perfil.html#proyectos");
  const visible = () =>
    p
      .locator(".project:visible")
      .evaluateAll((items) =>
        items.map((a) => a.pathname.split("/").at(-1).split(".")[0]),
      );
  for (const type of [
    "todos",
    "personal",
    "institucional",
    "todos",
    "1",
    "2",
    "3",
    "4",
    "5",
    "0",
  ]) {
    if (isNaN(+type)) await p.click('[data-tipo="' + type + '"]');
    else await p.selectOption("#periodo", type);
    const ids = await visible();
    assert.deepEqual(
      ids,
      projects
        .filter(
          (item) =>
            type === "todos" ||
            (type === "personal"
              ? item.stage === 0
              : type === "institucional"
                ? !!item.stage
                : item.stage === Number(type)),
        )
        .map((p) => p.id),
    );
    assert.ok(
      await p.evaluate(
        () =>
          Math.abs(
            document.querySelector("#proyectos").getBoundingClientRect().top,
          ) < 100,
      ),
    );
    result.filters.push([type, ids]);
  }
  ok("Siete enlaces, fichas y diez filtros sin saltos");
  await p.goto(url + "/perfil.html#intereses");
  for (let item of await p.locator("#intereses article").all()) {
    assert.ok(await item.locator("h3").isVisible());
    assert.ok(await item.locator("p").isVisible());
  }
  assert.equal(await p.locator(".paisaje").count(), 2);
  assert.equal(
    await p.getAttribute(".correo a", "href"),
    "mailto:" + profile.email,
  );
  // Simular el destino de escritura mantiene intacto el portapapeles del equipo.
  await p.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (text) => {
          window.copied = text;
        },
        readText: async () => window.copied,
      },
    }),
  );
  await p.click("#copiar");
  await p.waitForFunction(
    () => document.querySelector("#respuesta").innerText === "Correo copiado.",
  );
  assert.equal(
    await p.evaluate(() => navigator.clipboard.readText()),
    profile.email,
  );
  await p.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", { value: null }),
  );
  await p.click("#copiar");
  assert.equal(
    await p.evaluate(() => getSelection().toString()),
    profile.email,
  );
  ok("Notas, correo, portapapeles y selección alternativa");
  for (const [width, height] of [
    [1366, 768],
    [320, 640],
    [683, 384],
  ]) {
    await p.setViewportSize({ width, height });
    await p.goto(url + "/perfil.html#contacto");
    for (let j = 0; j < 2; j++) {
      await p.click(".fold");
      await p.evaluate(() => scrollTo(0, document.body.scrollHeight));
      assert.ok(
        await p.evaluate(
          () =>
            document.querySelector("footer .cv").getBoundingClientRect()
              .bottom <=
            document.querySelector(".timeline").getBoundingClientRect().top + 1,
        ),
      );
    }
    for (const path of [
      "/",
      "/?etapa=4",
      "/perfil.html#formacion",
      "/casos/hormigon.html",
    ]) {
      await p.goto(url + path);
      await p.evaluate(() => document.fonts.ready);
      assert.equal(
        await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
        0,
        path + " " + width,
      );
    }
  }
  ok("Barra, pie y reflujo de 200 % equivalente en píxeles CSS");
  await p.goto(url + "/?etapa=5");
  await p.click("#verZona");
  assert.ok(
    await p.evaluate(
      () =>
        document.querySelector("#person").getBoundingClientRect().bottom <
        document.querySelector(".timeline").getBoundingClientRect().top,
    ),
  );
  assert.deepEqual(result.errors, []);
  console.log(result.checks, result.music);
} finally {
  fs.writeFileSync(
    "docs/calidad/verificacion.json",
    JSON.stringify(result, null, 2),
  );
  await b.close();
  s.close();
}
