import { illuminate } from "./effects.js";
import { tick, motionOn, cancel, inMotion } from "./navigation.js";
const el = (id) => document.getElementById(id);
const dialog = document.querySelector("dialog"),
  world = el("world"),
  back = el("back"),
  ctx = el("ambient").getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)");
let config,
  visible = true,
  frame = null,
  idle = null,
  last = null,
  clock = 0,
  painted = 0,
  transition;
function ambient(t) {
  ctx.clearRect(0, 0, 960, 480);
  illuminate(ctx, config.art, t);
  for (const [u, v, w, h] of config.screens) {
    const x = Math.round(u * 9.6),
      y = Math.round(v * 4.8),
      width = Math.round(w * 9.6),
      height = Math.round(h * 4.8);
    ctx.fillStyle = "rgba(106,255,209,.17)";
    ctx.fillRect(x, y + Math.floor(height * ((t / 3600) % 1)), width, 1);
    ctx.fillStyle = "#aaffce94";
    ctx.fillRect(x + Math.floor((t / 400) % 6) * 2, y + height - 3, 2, 1);
  }
}
function running() {
  return config && visible && motionOn() && !document.hidden && !dialog.open;
}
function schedule() {
  if (running() && frame === null) frame = requestAnimationFrame(draw);
}
function wake() {
  clearTimeout(idle);
  last = null;
  schedule();
}
function sync() {
  const stopped = !running();
  document.body.classList.toggle("away", !visible || document.hidden);
  if (stopped) {
    transition?.cancel();
    clearTimeout(idle);
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    last = null;
  } else wake();
}
function draw(t) {
  frame = null;
  if (!running()) return;
  const dt = last === null ? 0 : Math.min(t - last, 100);
  last = t;
  clock += dt;
  tick(dt);
  if (clock - painted >= 80) {
    ambient(clock);
    painted = clock;
  }
  // La marcha sigue el refresco real. En reposo basta el ritmo de las pantallas.
  if (inMotion()) schedule();
  else if (running() && frame === null) idle = setTimeout(schedule, 72);
}
world.addEventListener("motion", sync);
world.addEventListener("paso", wake);
document.addEventListener("visibilitychange", sync);
new MutationObserver(sync).observe(dialog, {
  attributes: true,
  attributeFilter: ["open"],
});
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  if (!visible) cancel("escena oculta");
  sync();
}).observe(world);
export function scene(c) {
  const changed = !!config && config !== c;
  config = c;
  transition?.cancel();
  const src = "/assets/" + c.art + ".webp";
  if (back.getAttribute("src") !== src) {
    const media = c.art === "inicio" ? "(max-width:760px)" : "not all";
    el("mobileAvif").media = el("portrait").media = media;
    back.srcset = `/assets/compacta-${c.art}.webp 900w, ${src} 1728w`;
    back.src = src;
  }
  const [x, y, w, h] = c.screens.at(-1);
  el("light").style.background =
    `radial-gradient(ellipse 9% 14% at ${x + w / 2}% ${y + h / 2}%,#48f3c11f,transparent)`;
  world.dataset.art = c.art;
  world.dataset.ready = "true";
  if (changed && running() && !still.matches)
    transition = back.animate([{ opacity: 0.78 }, { opacity: 1 }], {
      duration: 300,
      easing: "ease-out",
    });
  clock = painted = 0;
  ambient(0);
  wake();
}
