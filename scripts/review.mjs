import { browser } from "./chromium.mjs";
import { startPreview } from "./serve.mjs";
const server = await startPreview({ port: 0 }),
  b = await browser();
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [768, 1024],
    [1920, 1080],
  ]) {
    const p = await b.newPage({ viewport: { width, height } });
    p.on("pageerror", console.error);
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text());
    });
    await p.goto("http://127.0.0.1:" + server.address().port);
    const shot = async (name) => {
      await p.waitForTimeout(700);
      await p.screenshot({ path: "docs/pruebas/" + name + width + ".png" });
    };
    await shot("inicio");
    await p.click("#explore");
    await shot("ufro");
    await p.click(".spot");
    await p.click("text=Requisitos");
    await shot("flujo");
    await p.close();
  }
} finally {
  await b.close();
  server.close();
}
