import { profile } from "../src/profile.js";
import { browser } from "./chromium.mjs";
const b = await browser();
const urls = [
  "https://mopzaniarcc.pages.dev/",
  "https://juego-joso-antu.pages.dev/",
  "https://maparcc.mop.gob.cl/",
  "https://certificadosproveedores.mop.gob.cl/",
  "https://simuladordeobrasrcc.mop.gob.cl/",
  "https://simuladordeobrasrcc.mop.gob.cl/Simulador/Crear?modo=obras",
  "https://simuladordeobrasrcc.mop.gob.cl/Simulador/Capacidad",
  "https://cesantia.ingresa.cl/",
  "https://contingencia.ingresa.cl/",
  profile.linkedin,
];
for (const url of urls) {
  const p = await b.newPage();
  try {
    const res = await p.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 35000,
    });
    await p.waitForTimeout(2500);
    console.log(
      url,
      res.status(),
      await p.title(),
      (await p.locator("body").innerText()).length,
      await p.locator("canvas").count(),
    );
  } catch (e) {
    console.log(url, e.message.split("\n")[0]);
  } finally {
    await p.close();
  }
}
await b.close();
