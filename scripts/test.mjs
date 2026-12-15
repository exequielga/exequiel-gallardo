import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, stat, readdir } from "node:fs/promises";
import { rooms, discoveries } from "../src/mundo.js";
import {
  projects,
  education,
  certifications,
  career,
  profile,
} from "../src/profile.js";
import { scenes } from "../src/web/scenes.js";
import { startPreview } from "./serve.mjs";
import { gzipSync } from "node:zlib";
const html = await readFile("dist/perfil.html", "utf8");
const landing = await readFile("dist/index.html", "utf8");
test("Normalización de comandos de la terminal", async () => {
  const { normalize } = await import("../dist/progress.js");
  assert.equal(normalize(" FORMACIÓN "), "formacion");
});
test("Acceso ejecutivo, sala y terminal sin marcas antiguas", async () => {
  for (const id of ["trayectoria", "proyectos", "contacto"])
    assert.ok(html.includes(`id="${id}"`), id);
  assert.ok(landing.includes('id="world"'));
  assert.ok((await readFile("dist/terminal.js", "utf8")).includes('id="term"'));
  assert.doesNotMatch(html + landing, /RETRO EXPERIENCE|\bEG\b/);
});
test("Navegación directa, guiada y salidas", async () => {
  for (const id of ["guide", "previous", "next", "spots", "place"])
    assert.ok(landing.includes(`id="${id}"`), id);
  assert.ok((await readFile("dist/app.js", "utf8")).includes('id="nextGuide"'));
});
test("Cinco cargos, cuatro estudios, cuatro certificaciones en HTML", () => {
  assert.deepEqual(
    [career.length, education.length, certifications.length],
    [5, 4, 4],
  );
  for (const str of [
    ...career.flatMap((j) => Object.values(j)),
    ...education.flat(),
    ...certifications,
    profile.linkedin,
  ])
    assert.ok(html.includes(str), str);
});
test("Quince identificadores originales distintos y tres objetos por etapa", () => {
  assert.equal(rooms.length, 5);
  const ids = rooms.flatMap((r) => r.objects.map((o) => o.id));
  assert.equal(new Set(ids).size, 15);
  assert.deepEqual(Object.keys(discoveries).sort(), ids.sort());
  for (const c of scenes.slice(1)) assert.equal(c.spots.length, 3);
});
test("Arte y poses distintas", async () => {
  assert.equal(scenes.length, 6);
  for (const c of scenes)
    assert.ok((await stat("dist/assets/" + c.art + ".webp")).size > 90000);
  const poses = await Promise.all(
    Array.from({ length: 5 }, (_, i) =>
      readFile("dist/assets/ega/atlas" + (i + 1) + ".webp", "base64"),
    ),
  );
  assert.equal(new Set(poses).size, 5);
});
test("Diecisiete casos y enlaces externos declarados", async () => {
  assert.equal(projects.length, 17);
  for (const p of projects) {
    const txt = await readFile("dist/casos/" + p.id + ".html", "utf8");
    for (const s of [p.title, p.approach, p.challenge, p.value, p.link].filter(
      Boolean,
    ))
      assert.ok(txt.includes(s));
  }
});
test("CV íntegro en producción", async () => {
  const name = "/assets/cv-exequiel-gallardo.pdf";
  const b = await readFile("dist" + name);
  assert.equal(b.subarray(0, 4).toString(), "%PDF");
  assert.deepEqual(b, await readFile("public" + name));
});
test("Enlaces internos, archivos y anclas estáticas", async () => {
  for (const f of (await readdir("dist", { recursive: true })).filter((f) =>
    f.endsWith(".html"),
  )) {
    const doc = await readFile("dist/" + f, "utf8");
    for (const [, link] of doc.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (link.startsWith("https:")) continue;
      if (link.startsWith("mailto:")) {
        assert.equal(link, "mailto:exequielga@gmail.com");
        continue;
      }
      const url = new URL(link, "http://local/" + f.replaceAll("\\", "/"));
      const file =
        "dist" + (url.pathname === "/" ? "/index.html" : url.pathname);
      await stat(file);
      if (url.hash)
        assert.ok(
          (await readFile(file, "utf8")).includes(
            'id="' + url.hash.slice(1) + '"',
          ),
          file + url.hash,
        );
    }
  }
});
test("Distribución autónoma con presupuesto JS", async () => {
  const files = await readdir("dist");
  let js = 0;
  for (const f of files.filter((f) => f.endsWith(".js")))
    js += gzipSync(await readFile("dist/" + f)).length;
  console.log("Total de módulos JS gzip", js, "bytes");
  assert.ok(js < 200000);
  assert.ok(!files.includes("docs") && !files.includes("arte"));
  assert.ok(
    !/<(?:link|script|img)[^>]+(?:href|src)="https:/i.test(
      html.replace(/<link rel="canonical" href="https:\/\/[^"]+">/g, ""),
    ),
  );
});
test("Servidor HTTP, puerto ocupado, PDF y 404", async (t) => {
  const a = await startPreview({ port: 0 });
  t.after(() => a.close());
  const b = await startPreview({ port: a.address().port });
  t.after(() => b.close());
  assert.notEqual(a.address().port, b.address().port);
  const url = "http://127.0.0.1:" + b.address().port;
  assert.equal((await fetch(url)).status, 200);
  assert.equal(
    (await fetch(url + "/assets/cv-exequiel-gallardo.pdf")).headers.get(
      "content-type",
    ),
    "application/pdf",
  );
  assert.equal((await fetch(url + "/inexistente")).status, 404);
});
import { floorPlan } from "../src/web/routes.js";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
test("EGA-09 · las rutas no entran a mobiliario ni a pies de otros personajes", () => {
  let via = 0;
  for (const c of scenes) {
    const plan = floorPlan(c);
    for (let i = c.min; i < 94; i += 4)
      for (let j = c.min; j < 94; j += 5) {
        const start = plan.valid(i, 70),
          goal = plan.valid(j, 75);
        let current = start;
        const path = plan.route(start, goal);
        if (path.length > 1) via++;
        for (const end of path) {
          assert.ok(plan.clear(current, end));
          current = end;
        }
        assert.deepEqual(current, goal);
      }
  }
  assert.ok(via > 0);
});
test("EGA-18 · fotos excluidas de distribución e índice", async () => {
  const hashes = new Set([
    "2CDBE46A0C856C685BCE9B83AEFEDEC44556A655CE80E4DB66C95138919E2E4C",
    "999558F21355F651D86D2CBD14CC85B1ECD67D6F430A5D5D0387E3CBCBD7906B",
    "F2B1443C2E4DEAEFDDC1079F1FC6210855984BF280A94CDDF9A4C9DA600A4FB8",
    "6971612871566B2C4151E95F7EEBCB6B335D564B698B4FA66EE324F0EDA26ED6",
    "0F458EFE18DFA83579C7278C86546B9E8350F6708EEBE946A2F351A18A730034",
    "2131C8248699389F7CB9D719B7315FA4E2593EE7A6D3060B7389F8535368BC47",
  ]);
  const check = async (name, indexed) => {
    assert.doesNotMatch(
      name,
      /referencias-privadas|rostro-oficina|postura-chaqueta|marcha-cuerpo|postura-frontal|frente-barba|postura-sentado/i,
    );
    const data = indexed ?? (await readFile(name));
    assert.ok(
      !hashes.has(
        createHash("sha256").update(data).digest("hex").toUpperCase(),
      ),
      name,
    );
  };
  for (const dir of ["dist", "public", "arte"]) {
    for (const f of await readdir(dir, { recursive: true }))
      if ((await stat(dir + "/" + f)).isFile()) await check(dir + "/" + f);
  }
  if (await stat(".git").catch(() => null)) {
    const tracked = execFileSync("git", ["ls-files", "--stage", "-z"], {
      encoding: "utf8",
    })
      .split("\0")
      .filter(Boolean);
    // El índice puede contener otra versión o una ruta eliminada del árbol de trabajo.
    const entries = tracked.map((row) => {
      const tab = row.indexOf("\t");
      return { name: row.slice(tab + 1), oid: row.slice(0, tab).split(" ")[1] };
    });
    const blobs = execFileSync("git", ["cat-file", "--batch"], {
      input: entries.map((e) => e.oid + "\n").join(""),
      maxBuffer: 256 * 1024 * 1024,
    });
    let offset = 0;
    for (const { name, oid } of entries) {
      const end = blobs.indexOf(10, offset);
      const [hash, type, size] = blobs
        .toString("ascii", offset, end)
        .split(" ");
      assert.equal(hash, oid);
      assert.equal(type, "blob");
      await check(name, blobs.subarray(end + 1, end + 1 + Number(size)));
      offset = end + 2 + Number(size);
      if (
        await stat(name).catch((e) => {
          if (e.code !== "ENOENT") throw e;
        })
      )
        await check(name);
    }
  }
  assert.match(await readFile("dist/index.html", "utf8"), /EGA/);
});
test("A22 · Diecisiete fichas coherentes y nueve incorporaciones", async () => {
  const ids = projects.map((p) => p.id);
  assert.equal(new Set(ids).size, 17);
  for (const id of [
    "hormigon",
    "michis",
    "sep",
    "compras",
    "cesantia",
    "contingencia",
    "boleta",
    "rural",
    "electoral",
  ])
    assert.ok(ids.includes(id));
  for (const [, , project] of Object.values(discoveries))
    assert.ok(ids.includes(project));
  for (const project of projects) {
    const page = await readFile("dist/casos/" + project.id + ".html", "utf8");
    for (const item of [
      project.role,
      project.team,
      project.status,
      project.tech.join(" · "),
    ])
      assert.ok(page.includes(item));
  }
  assert.equal(career[1].period, "2022–2023");
  assert.equal(rooms[3].year, career[1].period);
  for (const file of (await readdir("dist", { recursive: true })).filter((f) =>
    /\.(html|js)$/.test(f),
  ))
    assert.doesNotMatch(
      (await readFile("dist/" + file, "utf8")).replaceAll(
        "exequielga@gmail.com",
        "",
      ),
      /septiembre(?: de)? 2022|enero(?: de)? 2022|referencias-privadas|@(?:gmail|hotmail)\./i,
    );
});
test("A18 · Solo el PDF autorizado, sin fuentes históricas", async () => {
  const list = await readdir("dist", { recursive: true });
  const files = list.filter((f) => f.endsWith(".pdf"));
  assert.equal(files.length, 1);
  assert.equal(
    createHash("sha256")
      .update(await readFile("dist/" + files[0]))
      .digest("hex")
      .toUpperCase(),
    "DE6AA934BEF9C7A36DD680CA454F96F2E682A26029C4795817FE2B9A354BA4D8",
  );
  for (const file of list)
    assert.doesNotMatch(
      file,
      /referencias|cv-fuentes|experiencia-\d|\.png|\.zip|\.webm|\.md$|\.env|\.git/i,
    );
});
