// Taller editorial. Ejecutar solo para redibujar los másteres individuales.
// El build y la regeneración WebP consumen los másteres sin leer referencias privadas.
import fs from "node:fs/promises";
import sharp from "sharp";
import { orden } from "../src/archivo.js";
const out = "arte/portadas/";
await fs.mkdir(out, { recursive: true });
const paper = "#ebf5fa",
  ink = "#10294a",
  blue = "#064881",
  teal = "#09738d",
  light = "#a1f4db",
  sun = "#ffca76";
let elements = [];
const add = (s) => elements.push(s);
const box = (x, y, w, h, c, b = "none", r = 0) =>
  add(
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${b}" rx="${r}"/>`,
  );
const path = (d, c, b = "none", width = 1) =>
  add(`<path d="${d}" fill="${c}" stroke="${b}" stroke-width="${width}"/>`);
const word = (x, y, s, n = 9, c = ink, weight = 700) =>
  add(
    `<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="${n}" fill="${c}" font-weight="${weight}">${s}</text>`,
  );
async function picture(source, x, y, w, h, crop, mode = "cover") {
  let img = sharp(source);
  if (crop) {
    const [left, top, width, height] = crop;
    img = img.extract({ left, top, width, height });
  }
  const data = await img
    .resize(w * 2, h * 2, { fit: mode })
    .png()
    .toBuffer();
  add(
    `<image x="${x}" y="${y}" width="${w}" height="${h}" href="data:image/png;base64,${data.toString("base64")}"/>`,
  );
}
async function tile(id, x, y, w, h) {
  const i = orden.indexOf(id),
    n = i % 9;
  await picture("arte/archivo" + (i < 9 ? 1 : 3) + ".png", x, y, w, h, [
    (n % 3) * 512 + 7,
    (i < 9 ? [6, 348, 690] : [6, 345, 681])[Math.floor(n / 3)],
    498,
    322,
  ]);
}
function frame(x, y, w, h, c = "#172943") {
  box(x + 4, y + 6, w, h, "#060d1fbb", "none", 5);
  box(x - 2, y - 2, w + 4, h + 4, c, "#030c19", 4);
  box(x - 1, y - 1, w + 2, h + 1, "none", "#7294aa", 3);
  box(x + 3, y + 3, w - 6, h - 6, paper, ink);
  for (let j = 0; j < 3; j++)
    box(x + 8 + 5 * j, y + 8, 3, 3, [teal, "#74adb8", "#e68a5f"][j]);
  box(x + 30, y + 8, w - 63, 3, "#b8d1e0");
  box(x + w - 19, y + 8, 10, 3, blue);
}
function tab(x, y, w, text, on = false) {
  box(x, y, w, 18, on ? "#c2e5f5" : "#f9fcfe", "#accbdc", 2);
  box(x + 4, y + 6, 5, 5, on ? teal : "#aec9d3");
  word(x + 13, y + 12, text, 8);
  if (on) box(x, y + 16, w, 2, "#1d8ea8");
}
function rows(x, y, w, n) {
  for (let i = 0; i < n; i++) {
    box(x, y + 11 * i, w, 9, i % 2 ? "#e2eff5" : "#d4e4ed");
    box(x + 5, y + 3 + 11 * i, 13 + 17 * (i % 3), 2, "#87adbf");
    box(x + w - 27, y + 3 + i * 11, 18, 2, "#538ab1");
  }
}
function button(x, y, w, t) {
  box(x, y, w, 17, blue, "none", 2);
  word(x + 6, y + 11, t, 8, paper);
}
function stamp(x, y) {
  for (let i = 0; i < 3; i++) box(x + i * 5, y, 3, 3, [sun, teal, light][i]);
}
function crt(x, y, w, h) {
  for (let i = 0; i < h; i += 3) box(x, y + i, w, 1, "#062b4810");
}
function begin(angle, x, y) {
  add(`<g transform="rotate(${angle},${x},${y})">`);
}
function end() {
  add("</g>");
}
async function save(id) {
  const svg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1494" height="966" viewBox="0 0 498 322">${elements.join("")}</svg>`,
  );
  // Muestreo en dos pasos para escalones de píxel y glifos de lectura nítidos.
  const raster = await sharp(svg).resize(996, 644).png().toBuffer();
  await sharp(raster)
    .resize(1494, 966, { kernel: "nearest" })
    .png()
    .toFile(out + id + ".png");
  elements = [];
}
const evidence = (id, n) =>
  "public/assets/evidencias/" + id + "/" + n + ".webp";
await tile("tenders", 0, 0, 498, 322);
box(0, 0, 498, 322, "#00163141");
begin(-3, 250, 150);
frame(25, 21, 445, 276);
box(28, 37, 439, 257, "#082946");
await tile("tenders", 208, 37, 259, 257);
box(28, 37, 185, 257, "#08284b");
word(40, 60, "Mapa público", 17, "#fff");
word(40, 75, "Contratistas y consultores", 11, light);
tab(40, 87, 77, "Obras mayores", true);
tab(120, 87, 78, "Consultores");
word(40, 119, "CONSULTA DE EMPRESAS", 9, sun);
for (const [i, t] of [
  "Región y comuna",
  "Especialidad",
  "Categoría",
].entries()) {
  tab(40, 127 + i * 22, 158, t);
  word(183, 139 + i * 22, "+", 10);
}
word(40, 209, "Licitaciones abiertas", 10, "#fff");
rows(40, 216, 158, 3);
button(40, 258, 158, "Directorio público    ›");
box(344, 44, 113, 19, "#081c36df");
word(351, 57, "CHILE   /   TERRITORIO", 9, light);
for (let i = 0; i < 8; i++) {
  box(219, 50 + 28 * i, 7, 1, light);
  box(219, 55 + 28 * i, 3, 1, light);
}
crt(28, 37, 439, 257);
end();
await save("tenders");
await tile("simulator", 0, 0, 498, 322);
begin(-4, 210, 145);
frame(20, 24, 319, 215);
box(23, 40, 313, 50, blue);
word(33, 59, "Simule su clasificación", 15, paper);
word(33, 77, "de manera guiada", 15, paper);
word(34, 108, "¿Qué desea evaluar?", 11);
tab(34, 115, 73, "Experiencia", true);
tab(110, 115, 66, "Capacidad");
tab(179, 115, 100, "Evaluación conjunta");
word(34, 151, "Obras y partidas", 12);
word(34, 166, "Volúmenes    /    Especialidades    /    Categorías", 8, teal);
rows(34, 175, 211, 4);
crt(23, 40, 313, 174);
end();
begin(5, 370, 200);
add('<g transform="translate(0 18)">');
frame(252, 128, 214, 151, "#223954");
box(255, 144, 208, 34, "#0a375e");
word(263, 165, "Capacidad económica", 14, "white");
word(264, 193, "Registro y período financiero", 10);
tab(264, 202, 88, "Patrimonio", true);
tab(355, 202, 96, "Reservas");
rows(264, 224, 187, 2);
button(264, 251, 187, "Resultado orientativo");
end();
end();
await save("simulator");
await tile("certificates", 0, 0, 498, 322);
box(0, 0, 498, 322, "#2512253b");
frame(26, 25, 355, 218);
box(29, 41, 349, 69, blue);
word(44, 69, "Obtenga su certificado", 17, "white");
word(44, 90, "de vigencia", 17, "white");
word(43, 130, "01    Ingrese el RUT", 12);
box(43, 138, 135, 20, "white", "#93b5c7");
button(184, 139, 68, "Continuar");
word(43, 177, "02    Seleccione su inscripción", 10);
tab(43, 183, 208, "Registro", true);
button(43, 210, 114, "Generar certificado");
crt(29, 41, 227, 192);
begin(7, 370, 170);
box(286, 87, 166, 201, "#170f1fb0");
box(281, 82, 166, 201, "#fff5d6", "#b7945b");
box(290, 91, 148, 183, "none", "#c9a15b");
word(304, 115, "MUESTRA", 17, "#9a5335");
word(304, 130, "Documento ilustrativo", 9);
for (let i = 0; i < 6; i++)
  box(304, 144 + i * 8, i % 3 === 2 ? 70 : 115, 3, "#c5b790");
box(304, 202, 39, 39, "none", ink);
word(310, 226, "QR", 16);
word(353, 216, "Código", 10);
word(353, 231, "Sin validez", 10, "#904331");
button(303, 250, 119, "Descargar PDF");
end();
await save("certificates");
await tile("cesantia", 0, 0, 498, 322);
begin(-2, 242, 160);
frame(60, 36, 378, 212);
box(63, 52, 372, 164, "#c6e8f4");
box(63, 52, 372, 18, "#0065ae");
word(72, 65, "Ingresa", 11, "white");
word(76, 91, "SUSPENSIÓN DE PAGO", 11, teal);
word(76, 109, "POR CESANTÍA", 15, blue);
word(76, 127, "O DESEMPLEO", 15, blue);
box(78, 137, 141, 68, "#d9f0f8", "#7fabc6", 3);
word(89, 150, "Ingreso a la plataforma", 9);
button(88, 157, 119, "ClaveÚnica");
box(88, 179, 119, 17, "#017e98");
word(95, 190, "ClaveIngresa", 8, "white");
await tile("cesantia", 239, 70, 196, 146);
box(63, 216, 372, 29, "#0b3765");
word(76, 234, "Solicitud de suspensión   /   Antecedentes", 9, "white");
crt(63, 52, 372, 184);
path("M60 248H438L473 279H25Z", "#7185a4", ink, 2);
for (let r = 0; r < 3; r++)
  for (let j = 0; j < 23; j++)
    box(67 + j * 15 - r * 3, 252 + r * 6, 12, 4, ink);
box(27, 279, 446, 5, ink);
end();
await save("cesantia");
await tile("contingencia", 0, 0, 498, 322);
begin(3, 220, 143);
frame(30, 27, 423, 211);
box(33, 42, 417, 17, "#016bb7");
word(45, 54, "Ingresa", 11, "white");
word(48, 85, "FORMULARIO DE POSTULACIÓN", 11, "#456783");
word(48, 107, "REBAJA CUOTAS AL 10%", 17, ink);
word(48, 129, "DE LA RENTA", 17, ink);
for (const [j, t] of [
  "Adjuntos",
  "Instructivo",
  "Preguntas",
  "Calendario",
].entries()) {
  const x = 49 + j * 63;
  box(x + 13, 141, 21, 23, "#fdfefe", teal, 2);
  if (j === 2) word(x + 19, 158, "?", 16, teal);
  else if (j === 3) {
    box(x + 13, 144, 21, 4, teal);
    for (let k = 0; k < 6; k++)
      box(x + 16 + 5 * (k % 3), 151 + 5 * Math.floor(k / 3), 3, 3, teal);
  } else
    for (let k = 0; k < 3; k++) box(x + 17, 147 + k * 5, 12 - k * 2, 2, teal);
  word(x, 178, t, 8, teal);
}
box(308, 75, 127, 106, "white", teal, 2);
word(320, 94, "Inicio de sesión", 10);
button(319, 103, 105, "ClaveÚnica");
box(319, 133, 105, 17, teal);
word(326, 145, "ClaveIngresa", 8, "white");
box(48, 189, 387, 16, "#c9ddea");
word(56, 200, "Atención   /   Solicitud de rebaja de cuota", 9);
box(33, 211, 417, 24, "#0d3768");
stamp(420, 222);
crt(33, 42, 417, 192);
end();
await save("contingencia");
// Montajes editoriales de los videojuegos del titular. Conservar los personajes reales.
await picture(evidence("hormigon", 3), 0, 0, 498, 322);
begin(-4, 145, 95);
box(14, 12, 262, 109, "#fff2be", ink, 3);
await picture(evidence("hormigon", 1), 18, 16, 254, 101, [153, 0, 1080, 429]);
end();
await save("hormigon");
await tile("michis", 0, 0, 498, 322);
begin(-3, 164, 157);
box(11, 17, 310, 289, "#fab181", ink, 4);
await picture(evidence("michis", 1), 15, 21, 302, 281, [0, 123, 504, 469]);
end();
begin(4, 418, 161);
frame(333, 15, 153, 285);
await picture(evidence("michis", 3), 337, 31, 145, 265);
end();
await save("michis");
