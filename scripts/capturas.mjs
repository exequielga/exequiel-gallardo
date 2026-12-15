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
p.setDefaultTimeout(12000);
const snap = async (n) => {
  await p.waitForTimeout(400);
  await p.screenshot({ path: out + n + ".png" });
  console.log(
    n,
    await p.evaluate(() =>
      Object.fromEntries(
        [".timeline", "#place", "#brief p", "#brief a", "#person"].map(
          (sel) => {
            let rect = document.querySelector(sel)?.getBoundingClientRect();
            return [sel, rect && [Math.round(rect.y), Math.round(rect.bottom)]];
          },
        ),
      ),
    ),
  );
};
for (let [width, height] of [
  [1366, 768],
  [390, 844],
  [320, 640],
  [768, 1024],
]) {
  await p.setViewportSize({ width, height });
  await p.goto(url + "/perfil.html#contacto");
  await snap("lectura" + width);
  await p.click('[data-room="4"]');
  await p.waitForSelector("#place");
  await snap("mop" + width);
  if (await p.isVisible("#verZona")) await p.click("#verZona");
  await p.click(".spot[data-id]");
  await p.waitForSelector(".restart");
  await snap("demo" + width);
}
for (const [width, height] of [
  [1366, 768],
  [320, 640],
]) {
  await p.setViewportSize({ width, height });
  for (let name of [
    "proyectos",
    "formacion",
    "intereses",
    "contacto",
    "caso",
    "portada",
  ]) {
    await p.goto(
      url +
        (name === "portada"
          ? "/"
          : name === "caso"
            ? "/casos/michis.html"
            : "/perfil.html#" + name),
    );
    await p.waitForTimeout(400);
    await p.screenshot({ path: out + name + width + ".png" });
    console.log(
      name,
      width,
      await p.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    );
  }
}
for (const [width, height] of [
  [1366, 768],
  [683, 384],
  [390, 844],
]) {
  await p.setViewportSize({ width, height });
  await p.goto(url);
  await p.waitForTimeout(350);
  await p.screenshot({ path: out + "portada" + width + ".png" });
  if (width === 683) {
    await p.click('[data-room="2"]');
    await p.waitForTimeout(250);
    await p.screenshot({ path: out + "zoom.png" });
    await p.click("#verZona");
    await p.screenshot({ path: out + "zoom-juego.png" });
  }
}
await p.setViewportSize({ width: 1366, height: 768 });
await p.goto(url);
await p.click('#spots button[data-x="91"]');
await p.waitForSelector("#command");
await p.fill("#command", "contacto");
await p.keyboard.press("Enter");
await snap("terminal");
await b.close();
s.close();
