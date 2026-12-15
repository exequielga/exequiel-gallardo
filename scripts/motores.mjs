import { webkit, firefox } from "playwright";
import { startPreview } from "./serve.mjs";
import { homedir } from "node:os";
import { existsSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const server = await startPreview({ port: 0 }),
  base = "http://127.0.0.1:" + server.address().port;
const report = {};
for (const [name, engine, file] of [
  ["firefox", firefox, "firefox-1495/firefox/firefox.exe"],
  ["webkit", webkit, "webkit-2215/Playwright.exe"],
]) {
  let b;
  const row = (report[name] = { pages: [], errors: [] });
  try {
    const bin = homedir() + "/AppData/Local/ms-playwright/" + file;
    b = await engine.launch({
      executablePath:
        !existsSync(engine.executablePath()) && existsSync(bin)
          ? bin
          : undefined,
      timeout: 15000,
    });
    row.version = b.version();
    const p = await b.newPage({ reducedMotion: "reduce" });
    p.on("pageerror", (e) => row.errors.push(e.message));
    p.setDefaultTimeout(8000);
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
      await p.setViewportSize({ width, height });
      await p.goto(base + "/perfil.html#contacto");
      await p.click('[data-room="4"]');
      await p.waitForSelector("#person.ready");
      await p.waitForSelector("#brief a");
      const state = await p.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - innerWidth,
        cta: document.querySelector("#brief a").getBoundingClientRect().bottom,
        rail: document.querySelector(".timeline").getBoundingClientRect().top,
      }));
      assert.equal(state.overflow, 0);
      assert.ok(state.cta < state.rail);
      if (await p.isVisible("#verZona")) await p.click("#verZona");
      await p.click(".spot[data-id]");
      await p.waitForSelector(".restart");
      await p.keyboard.press("Escape");
      await p.waitForSelector("dialog", { state: "hidden" });
      row.pages.push({ width, height, ...state });
    }
    assert.deepEqual(row.errors, []);
  } catch (e) {
    row.error = e.message.split("\n")[0];
    process.exitCode = 1;
  } finally {
    await b?.close().catch(() => {});
  }
  console.log(name, row.version, row.pages.length, row.error, row.errors);
}
server.close();
writeFileSync("docs/calidad/motores.json", JSON.stringify(report, null, 2));
