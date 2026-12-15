import { motionEnabled } from "./motion.js";
import { birds, clouds } from "./cielo.js";
// Coordenadas sobre una celda de 860 × 283. Cada recorte deja los elementos
// sólidos y sus puntos de contacto en la ilustración original.
const coast = new Path2D(
  "M0 0H860V111H508L458 104H343L251 106L194 72L44 55L0 31Z",
);
const lake = new Path2D(
  "M155 0H792L743 23L667 35L588 61L469 49L318 26L173 20Z",
);
const shore = new Path2D(
  "M115 143L218 143L285 126L858 126V160L743 151L678 163L636 198L490 202L242 189L226 173L128 157Z",
);
const water = new Path2D(
  "M0 169H860V283H0Z M241 184L595 185L609 238L474 238L455 283H361L380 238L232 224Z",
);
function sky(c, t, sup) {
  c.save();
  c.clip(sup ? lake : coast);
  c.clip(
    new Path2D(
      sup
        ? "M0 0H860V283H0Z M379 0H474V70H379Z"
        : "M0 0H860V283H0Z M344 0H468V121H344Z",
    ),
    "evenodd",
  );
  clouds(c, t, 0, 860, sup ? 15 : 32, sup ? "#ffffff" : "#ffcc92");
  birds(c, t, 55, 847, sup ? 12 : 53, 39, sup ? "#224064" : "#482840");
  c.restore();
}
function surf(c, t) {
  c.save();
  c.clip(shore);
  c.clip(
    new Path2D(
      "M0 0H860V283H0Z M365 111H435L433 150L459 213H330L373 148Z M433 111L451 111L525 205H504Z",
    ),
    "evenodd",
  );
  for (let j = 0; j < 3; j++) {
    const phase = (t / 8.6 + j / 3) % 1;
    const life = Math.sin(phase * Math.PI);
    const front = 128 + 52 * Math.sin(phase * 1.97);
    for (let x = 110; x < 860; x += 3) {
      const y = Math.round(
        front +
          Math.sin(x * 0.035 + j * 4 + t * 0.78) * 2 +
          Math.cos(x * 0.014 - t * 0.53) * 3 +
          Math.sin(x * 0.25 + j),
      );
      const breakup = Math.sin(x * 0.43 + j * 2 + t) + Math.sin(x * 0.081 + t);
      const depth = Math.round(life * (4 + breakup * 1.75));
      c.globalAlpha = 0.42 * life;
      c.fillStyle = "#383263";
      c.fillRect(x, y - depth - 4, 3, depth + 4);
      c.globalAlpha = 0.52 * life;
      c.fillStyle = "#c87c90";
      c.fillRect(x, y - depth + 1, 3, depth + 3);
      c.globalAlpha = life * 0.84;
      c.fillStyle = x > 539 && x < 604 ? "#fff9b1" : "#ffe0cf";
      if (breakup > -0.96)
        c.fillRect(x, y - depth, 3, Math.max(1, (depth * 0.58) | 0));
      if (breakup > 0.2) c.fillRect(x + 1, y + 2 + (x % 5), 2, 1);
      if (breakup > 1.25) c.fillRect(x, y - depth - 2, 2, 2);
    }
  }
  c.restore();
  c.fillStyle = "#fffbb2";
  for (let i = 0; i < 55; i++) {
    const y = 125 + ((i * 29) % 143),
      x =
        567 + Math.round(24 * Math.sin(i * 5.71) + Math.sin(0.82 * t + i) * 4);
    c.globalAlpha = 0.08 + 0.65 * Math.max(0, Math.sin(t * 1.9 + i * 5.82));
    c.fillRect(x, y, 3 + (i % 13), 1 + (i % 2));
  }
  c.globalAlpha = 1;
}
function paddle(c, t) {
  c.save();
  c.clip(water, "evenodd");
  for (let i = 0; i < 275; i++) {
    const x = Math.round(((i * 197) % 857) + 3 * Math.sin(t + i)),
      y = Math.round(173 + ((i * 71) % 110) + Math.sin(t * 1.4 + i * 0.24));
    c.globalAlpha = 0.08 + 0.47 * Math.max(0, Math.sin(t * 1.65 + i * 0.29));
    c.fillStyle = x < 170 ? "#fff6bd" : i % 3 ? "#d3f9ff" : "#1b516e";
    c.fillRect(x, y, 3 + (i % 16), 1 + (i % 2));
    if (i % 4 === 0) c.fillRect(x + 2, y + 2, 3, 1);
  }
  c.restore();
  // Estela escalonada que nace en la popa y en el contacto de la pala.
  for (const [x, y, dir] of [
    [246, 220, -1],
    [400, 234, -1],
    [590, 218, 1],
  ]) {
    for (let i = 0; i < 3; i++) {
      const a = (t * 0.22 + i / 3) % 1;
      c.fillStyle = "#edffff";
      c.globalAlpha = 0.7 * Math.sin(Math.PI * a);
      for (let k = 0; k < 18; k++) {
        const u = k / 18;
        const dx = Math.round(
          (x === 246 ? 134 : 56) * a * Math.sin((u * Math.PI) / 2),
        );
        if (Math.cos(k + i + t * 0.5) > 0.8) continue;
        c.fillRect(
          x + dir * dx,
          Math.round(y + 3 + 7 * a * Math.cos((u * Math.PI) / 2)),
          3,
          1,
        );
      }
    }
  }
  c.globalAlpha = 1;
}
const visible = new Set(),
  targets = document.querySelectorAll("[data-lugar],[data-luz]");
let id,
  alarm,
  prev = 0,
  clock = 0;
const on = () =>
  visible.size &&
  motionEnabled() &&
  !document.hidden &&
  !document.querySelector("dialog[open]");
function draw(now) {
  id = null;
  if (!on()) return;
  if (!prev || now - prev >= 83) {
    clock += prev ? Math.min(now - prev, 130) : 0;
    prev = now;
    const t = clock / 1000;
    for (const el of visible) {
      if (el.dataset.luz) {
        el.style.setProperty(
          "--luz",
          (0.52 + 0.29 * Math.sin(t * 0.62)).toFixed(2),
        );
        continue;
      }
      const c = el.querySelector("canvas").getContext("2d"),
        sup = el.dataset.lugar === "sup";
      c.clearRect(0, 0, 860, 283);
      sky(c, t, sup);
      if (sup) paddle(c, t);
      else surf(c, t);
    }
  }
  if (on())
    alarm = setTimeout(() => {
      alarm = null;
      if (on()) id = requestAnimationFrame(draw);
    }, 76);
}
function sync() {
  if (!on()) {
    clearTimeout(alarm);
    alarm = null;
    if (id != null) cancelAnimationFrame(id);
    prev = 0;
    id = null;
  } else if (id == null && alarm == null) id = requestAnimationFrame(draw);
}
const observer = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries)
    if (isIntersecting) visible.add(target);
    else visible.delete(target);
  sync();
});
targets.forEach((el) => observer.observe(el));
document.addEventListener("visibilitychange", sync);
document.addEventListener("ega:motion", sync);
document
  .querySelectorAll("dialog")
  .forEach((d) =>
    new MutationObserver(sync).observe(d, {
      attributes: true,
      attributeFilter: ["open"],
    }),
  );
