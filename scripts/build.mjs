import { cp, mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { reading, casePage } from "../src/reading.js";
import { home } from "../src/home.js";
import { head } from "../src/layout.js";
import {
  profile,
  projects,
  career,
  education,
  certifications,
} from "../src/profile.js";
import { rooms, discoveries } from "../src/mundo.js";
const dist = new URL("../dist/", import.meta.url);
await rm(dist, { force: true, recursive: true });
await mkdir(new URL("casos/", dist), { recursive: true });
for (const path of ["../public/", "../src/web/"])
  await cp(new URL(path, import.meta.url), dist, {
    recursive: true,
    filter: (src) => !/colegas[0-3]\.webp$/i.test(src),
  });
const site = new URL(
  process.env.SITE_URL || "https://exequiel-gallardo.pages.dev/",
).origin;
await writeFile(
  new URL("robots.txt", dist),
  `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`,
);
const emit = (file, body) =>
  writeFile(
    new URL(file, dist),
    file.endsWith(".html") && site
      ? body
          .replace(
            "</head>",
            file === "404.html"
              ? '<meta name="robots" content="noindex"></head>'
              : `<link rel="canonical" href="${site}/${file === "index.html" ? "" : file}"><meta property="og:url" content="${site}/${file === "index.html" ? "" : file}"><meta property="og:locale" content="es_CL"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="EGA · Exequiel Gallardo Avila, liderazgo tecnológico y transformación digital"><meta name="twitter:image" content="${site}/assets/social.jpg"></head>`,
          )
          .replace(
            'content="/assets/social.jpg"',
            `content="${site}/assets/social.jpg"`,
          )
      : body,
  );
if (site)
  await emit(
    "sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["/", "/perfil.html", ...projects.map((p) => "/casos/" + p.id + ".html")].map((route) => `<url><loc>${site}${route}</loc></url>`).join("")}</urlset>`,
  );
// Solo la portada incorpora su CSS crítico para evitar solicitudes bloqueantes.
const links = [
  ...home.matchAll(/<link rel="stylesheet" href="\/([\w-]+\.css)">/g),
];
let landing = home;
for (const [tag, file] of links) {
  const css = await readFile(new URL(file, dist), "utf8");
  landing = landing.replace(tag, () => "<style>" + css + "</style>");
}
await emit(
  "index.html",
  landing.replace(
    "<head>",
    `<head><link rel="preload" href="/assets/movil.avif" type="image/avif" as="image" fetchpriority="high" media="(max-width:760px)">`,
  ),
);
await emit("perfil.html", reading);
for (const [i, p] of projects.entries())
  await emit("casos/" + p.id + ".html", casePage(p, i));
await emit(
  "404.html",
  head("Página no encontrada") +
    '<main id="contenido" class="wrap"><h1>Página no encontrada</h1><a href="/">Volver al inicio</a></main></body></html>',
);
await emit(
  "data.js",
  Object.entries({
    profile,
    projects,
    career,
    education,
    certifications,
    rooms,
    discoveries,
  })
    .map(([key, val]) => "export const " + key + "=" + JSON.stringify(val))
    .join("\n"),
);
