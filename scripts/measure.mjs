import { startPreview } from "./serve.mjs";
import { browser } from "./chromium.mjs";
import { writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
const { default: lighthouse } = await import(
  process.env.LIGHTHOUSE_PATH
    ? pathToFileURL(process.env.LIGHTHOUSE_PATH).href
    : "lighthouse"
);
const server = await startPreview({ port: 0 }),
  url = "http://127.0.0.1:" + server.address().port;
import { createServer } from "node:net";
const probe = createServer();
await new Promise((res) => probe.listen(0, "127.0.0.1", res));
const { port } = probe.address();
await new Promise((res) => probe.close(res));
const chrome = await browser({ args: ["--remote-debugging-port=" + port] });
try {
  for (const route of ["perfil.html", ""]) {
    const { lhr } = await lighthouse(url + "/" + route, {
      onlyCategories: ["performance", "accessibility"],
      output: "json",
      logLevel: "error",
      locale: "es",
      port,
    });
    const report = {
      version: lhr.lighthouseVersion,
      browser: lhr.userAgent,
      formFactor: lhr.configSettings.formFactor,
      throttling: lhr.configSettings.throttlingMethod,
      scores: Object.fromEntries(
        Object.entries(lhr.categories).map(([k, v]) => [k, v.score]),
      ),
      metrics: lhr.audits.metrics.details?.items[0],
      issues: Object.values(lhr.audits)
        .filter((a) => a.score != null && a.score < 0.9)
        .map((a) => [a.id, a.displayValue]),
    };
    console.log(report);
    await writeFile(
      "docs/pruebas/lighthouse-" + (route ? "perfil" : "inicio") + ".json",
      JSON.stringify(report, null, 2),
    );
  }
} finally {
  await chrome.close();
  server.close();
}
