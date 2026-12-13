import { follow, resetCamera, layers } from "./camera.js";
import { cameraTarget } from "./navigation.js";
let cursor = 0;
import { illuminate } from "./effects.js";
import { tick, motionOn, cancel } from "./navigation.js";
const el = (id) => document.getElementById(id);
const world = el("world"),
  ctx = el("ambient").getContext("2d");
let config,
  visible = true,
  animation,
  last = 0,
  prior = 0;
function ambient(t) {
  ctx.clearRect(0, 0, 960, 480);
  illuminate(ctx, config.art, t);
  for (const [u, v, w, h] of config.screens) {
    const sx = u * 9.6,
      sy = v * 4.8,
      sw = w * 9.6,
      sh = h * 4.8;
    ctx.fillStyle = "rgba(106,255,209,.2)";
    ctx.fillRect(sx, sy + sh * ((t / 2200) % 1), sw, 1.6);
    ctx.fillStyle = "#aaffce";
    ctx.fillRect(sx + 3 + (Math.floor(t / 240) % 6) * 2, sy + sh - 4, 3, 2);
  }
  for (let i = 1; i <= 29; i++) {
    ctx.fillStyle =
      "rgba(255,221,158," + (0.27 + 0.22 * Math.sin(i + t / 990)) + ")";
    ctx.fillRect(
      Math.floor((i * 223 + t * 0.006) % 960),
      Math.floor(115 + ((i * 151) % 256) + Math.sin(i + t * 0.0008) * 6),
      1.4,
      1.4,
    );
  }
}

function draw(t) {
  animation = null;
  if (!motionOn() || !visible || document.hidden) return;
  const dt = Math.min(64, t - last);
  last = t;
  tick(dt);
  follow(dt, cameraTarget(), cursor);
  if (t - prior > 65) {
    ambient(t);
    prior = t;
  }
  run();
}
function run() {
  if (config && visible && motionOn() && !document.hidden && !animation)
    animation = requestAnimationFrame(draw);
}
world.addEventListener("motion", () => {
  resetCamera();
  run();
});
document.addEventListener("visibilitychange", run);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  if (!visible) cancel("escena oculta");
  document.body.classList.toggle("away", !visible);
  run();
}).observe(world);
world.onpointermove = (e) => {
  if (!motionOn() || e.pointerType !== "mouse" || innerWidth <= 760) return;
  const pan = (e.clientX / innerWidth - 0.5) * 18;
  world.style.setProperty("--pan", pan + "px");
  cursor = pan;
};

export function scene(c, index) {
  config = c;
  cursor = 0;
  resetCamera();
  layers();

  const back = el("back");
  if (back.getAttribute("src") !== "/assets/" + c.art + ".webp") {
    el("portrait").media = c.art === "inicio" ? "(max-width:760px)" : "not all";
    el("mobileAvif").media = el("portrait").media;
    back.sizes = "(max-width: 600px) 450px, 100vw";
    back.srcset = `/assets/compacta-${c.art}.webp 900w, /assets/${c.art}.webp 1728w`;
    back.src = "/assets/" + c.art + ".webp";
  }
  const [sx, sy] = c.screens.at(-1);
  el("light").style.background =
    `radial-gradient(ellipse 12% 20% at ${sx + 2}% ${sy + 3}%,#26ebac38,transparent)`;
  world.dataset.art = c.art;
  world.classList.remove("enter");
  if (c.art !== "inicio" || world.dataset.ready) {
    void world.offsetWidth;
    world.classList.add("enter");
  }
  world.dataset.ready = "true";
  ambient(0);
  run();
}
