import { browser } from "./chromium.mjs";
import { startPreview } from "./serve.mjs";
import { writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { projects } from "../src/profile.js";
const server = await startPreview({ port: 0 }),
  base = "http://127.0.0.1:" + server.address().port;
const chrome = await browser(),
  out = "docs/pruebas/",
  results = { errors: [], read: [] };
try {
  const page = await chrome.newPage({ viewport: { width: 1366, height: 768 } });
  page.setDefaultTimeout(8000);
  page.on("pageerror", (e) => results.errors.push(e.message));
  await page.goto(base + "/?etapa=1");
  await page.waitForSelector("#person.ready");
  await page.waitForTimeout(600);
  await page.evaluate(() => {
    window.audit = [];
    document.addEventListener("ega:nav", (e) =>
      window.audit.push(e.detail.type),
    );
    document.addEventListener("visibilitychange", () =>
      window.audit.push(document.visibilityState),
    );
  });
  await page.click('[data-id="formacion"]');
  await page.waitForSelector('#person[data-state="desplazamiento"]');
  // Chromium sin ventana no oculta la pestaña al suspenderla por CDP.
  // Simular explícitamente la señal de la plataforma en el documento de prueba.
  results.visibilitySource = "Evento simulado en Chromium";
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: true,
    });
    Object.defineProperty(document, "visibilityState", {
      configurable: true,
      value: "hidden",
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.waitForTimeout(500);
  await page.evaluate(() => {
    delete document.hidden;
    delete document.visibilityState;
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.waitForTimeout(1600);
  results.visibility = await page.evaluate(() => window.audit.slice());
  console.log(results.visibility);
  assert.ok(
    results.visibility.includes("hidden") &&
      results.visibility.includes("cancelación") &&
      !results.visibility.includes("acción"),
  );
  await page.click('[data-id="formacion"]');
  await page.waitForSelector('#person[data-state="desplazamiento"]');
  await page.click("#motion");
  await page.waitForTimeout(900);
  assert.equal(await page.isVisible("dialog"), false);
  await page.click('[data-id="formacion"]');
  await page.waitForSelector(".restart");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(150);
  assert.equal(
    await page.evaluate(() => document.activeElement.dataset.id),
    "formacion",
  );
  results.pause = true;
  await page.click("[data-map]");
  for (let i = 0; i < 7; i++) {
    await page.click('[data-skill="' + i + '"]');
    assert.ok(await page.locator('#evidence a[href^="/casos/"]').count());
  }
  await page.locator('#evidence a[href*="guia="]').first().click();
  await page.waitForSelector("#nextGuide");
  results.guidedFromMap = true;
  await page.keyboard.press("Escape");
  await page.goto(base + "/?etapa=3");
  await page.waitForSelector(".colega");
  await page.waitForTimeout(680);
  await page.locator("#lista button").last().click();
  await page.waitForSelector(".restart");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  assert.ok(
    await page.evaluate(() => !!document.activeElement.closest("#lista")),
  );
  results.keyboard = true;
  const plain = await chrome.newPage({
    viewport: { width: 320, height: 640 },
    javaScriptEnabled: false,
  });
  for (const path of [
    "/",
    "/perfil.html",
    ...projects.map((p) => "/casos/" + p.id + ".html"),
  ]) {
    const response = await plain.goto(base + path);
    const w = await plain.evaluate(async () => {
      await document.fonts.ready;
      return document.documentElement.scrollWidth;
    });
    results.read.push({ path, width: w, status: response.status() });
    if (w > 320)
      console.log(
        path,
        w,
        await plain.evaluate(() =>
          Array.from(document.querySelectorAll("*"))
            .filter((n) => n.getBoundingClientRect().right > 321)
            .slice(0, 12)
            .map((n) => n.tagName + "." + n.className),
        ),
      );
    if (path === "/perfil.html") {
      await plain.waitForTimeout(550);
      await plain.screenshot({ path: out + "perfil-sin-js.png" });
      assert.equal(
        await plain.locator(".project:visible").count(),
        projects.length,
      );
    }
  }
  const m = await chrome.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  await m.goto(base + "/?etapa=5");
  await m.waitForSelector("#person.ready");
  await m.waitForTimeout(700);
  await m.tap('[data-id="ia"]');
  await m.waitForTimeout(160);
  assert.equal(await m.isVisible("dialog"), false);
  await m.waitForSelector(".restart");
  await m.tap("#close");
  results.touch = true;
  await m.goto(base + "/perfil.html#sintesis");
  await m.waitForTimeout(500);
  await m.screenshot({ path: out + "sintesis-movil.png" });
  assert.ok(results.read.every((e) => e.width === 320 && e.status === 200));
  assert.deepEqual(results.errors, []);
} finally {
  await writeFile(out + "continuidad.json", JSON.stringify(results, null, 2));
  await chrome.close();
  server.close();
}
