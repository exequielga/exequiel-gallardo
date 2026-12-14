import { floorPlan, clamp, distance } from "./routes.js";
import { footstep } from "./audio.js";
const byId = (id) => document.getElementById(id);
const world = byId("world"),
  person = byId("person"),
  marker = byId("destination"),
  status = byId("status");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const held = new Set();
let serial = 0,
  order = null,
  plan,
  config,
  position,
  dir = 1,
  phase = 0,
  timer,
  elapsed = 0,
  frame = -1;
let chapter,
  atlas,
  ready = false,
  active = !reduced.matches;
const controls = {
  arrowleft: "a",
  arrowright: "d",
  arrowup: "w",
  arrowdown: "s",
  a: "a",
  s: "s",
  d: "d",
  w: "w",
};
const surfaces = [...person.querySelectorAll("canvas")].map((c) =>
  c.getContext("2d"),
);
function dispatch(type, job, reason) {
  const detail = {
    id: job.id,
    chapter: job.chapter,
    object: job.label,
    type,
    x: position.x,
    y: position.y,
    ms: performance.now(),
    reason,
  };
  world.dispatchEvent(new CustomEvent("ega:nav", { bubbles: true, detail }));
}
function state(name) {
  person.dataset.state = name;
  elapsed = 0;
}
function pose(n) {
  if (frame === n || !ready) return;
  frame = n;
  person.dataset.pose = n;
  for (const surface of surfaces) {
    surface.clearRect(0, 0, 300, 300);
    surface.drawImage(
      atlas,
      (n % 4) * 300,
      Math.floor(n / 4) * 300,
      300,
      300,
      0,
      0,
      300,
      300,
    );
  }
}
function setPosition(p) {
  position = p;
  person.style.left = p.x + "%";
  person.style.top = p.y + "%";
}
function face(sign) {
  if (!sign || dir === sign) return;
  dir = sign;

  person.style.setProperty("--dir", dir);
}
function clearUi() {
  marker.hidden = true;
  delete world.dataset.exit;
  status.textContent = "";
  const target = document.querySelector(".target");
  if (target) {
    target.classList.remove("target");
    target.removeAttribute("aria-busy");
    delete target.dataset.travel;
  }
}
export function cancel(reason = "cancelar") {
  const previous = order;
  order = null;
  held.clear();
  phase = 0;
  clearUi();
  if (previous) dispatch("cancelación", previous, reason);
  state("reposo");
  pose(8);
}
export const moving = () => Boolean(order);
export const inMotion = () => moving() || held.size > 0;
function wake() {
  world.dispatchEvent(new Event("paso"));
}
export const motionOn = () => active;
function motion(value) {
  cancel("movimiento");
  active = value;
  document.body.classList.toggle("paused", !active);
  const button = byId("motion");
  button.setAttribute("aria-pressed", active);
  button.title = active ? "Pausar animación" : "Animar";

  world.dispatchEvent(new Event("motion"));
}
byId("motion").onclick = () => motion(!active);
reduced.onchange = () => motion(!reduced.matches);
window.addEventListener("pagehide", () => cancel("salida"));
window.addEventListener("blur", () => cancel("foco"));
document.addEventListener("visibilitychange", () => {
  if (document.hidden) cancel("oculto");
});
function loadAtlas(stage) {
  const image = new Image();
  atlas = image;
  image.onload = () => {
    if (atlas !== image) return;
    ready = true;
    frame = -1;
    pose(8);
    person.classList.add("ready");
  };
  image.onerror = () => {
    if (atlas === image) {
      motion(false);
      status.textContent =
        "Animación no disponible. Vuelve a elegir el destino para abrirlo.";
    }
  };
  image.src = "/assets/ega/atlas" + stage + ".webp";
}
export function enter(c, index) {
  cancel("capítulo");
  clearTimeout(timer);
  chapter = index;
  config = c;
  plan = floorPlan(c);
  const stage = index || 5;
  const previous = person.dataset.stage;
  person.dataset.stage = stage;
  if (previous !== String(stage)) {
    ready = false;
    frame = -1;
    atlas = null;
    person.classList.remove("ready");
    person.querySelector("img").src = "/assets/ega/inicio" + stage + ".webp";
    if (index) loadAtlas(stage);
    else
      timer = setTimeout(() => {
        if (!chapter && !atlas) loadAtlas(stage);
      }, 2600);
  }
  if (previous === "5" && !atlas) loadAtlas(5);
  byId("face").src = "/assets/ega/rostro" + stage + ".webp";
  person.style.height = c.size + "%";
  dir = 1;
  person.style.setProperty("--dir", 1);
  setPosition(plan.valid(c.start, c.floor));
  state("reposo");
}
function execute() {
  const current = order;
  if (!current || current.chapter !== chapter) return;
  order = null;
  clearUi();
  state("reposo");
  if (current.action) {
    dispatch("acción", current);
    current.action();
  }
}
function arrive(immediate = false) {
  const job = order;

  face(Math.sign(job.look - position.x));
  dispatch("llegada", job);
  if (!job.action || immediate) {
    execute();
    pose(8);
    return;
  }
  if (job.trigger) job.trigger.dataset.travel = "activa";
  if (job.label !== "suelo") status.textContent = "Llegada · " + job.label;
  state("llegada");
  pose(8);
}
function request(label, target, action, look, trigger) {
  cancel("nuevo destino");
  if (!atlas) loadAtlas(chapter || 5);
  const path = plan.route(position, target);
  const length = path.reduce(
    (sum, p, i) => sum + distance(i ? path[i - 1] : position, p),
    0,
  );
  const ramp = Math.min(180, Math.sqrt(length / 0.00023));
  const cruise = Math.min(0.0414, ramp * 0.00023);
  const duration = length / (cruise || 1) + ramp;
  order = {
    id: ++serial,
    chapter,
    label,
    path,
    action,
    look,
    trigger,
    length,
    ramp,
    cruise,
    duration,
    covered: 0,
    turn: Math.sign(target.x - position.x) === -dir ? 75 : 0,
  };
  dispatch("solicitud", order);
  if (!active) {
    // La lectura inmediata conserva el punto de apoyo para las interacciones.
    if (!action)
      manual(
        clamp(target.x - position.x, -4, 4),
        clamp(target.y - position.y, -2, 2),
      );
    arrive(true);
    return;
  }
  if (distance(target, position) < 1.1) {
    arrive(true);
    return;
  }
  marker.hidden = false;
  marker.style.left = target.x + "%";
  marker.style.top = target.y + "%";
  if (label.startsWith("Salida"))
    world.dataset.exit = target.x < 50 ? "izquierda" : "derecha";
  if (trigger) {
    trigger.classList.add("target");
    trigger.dataset.travel = "seleccionada";
    trigger.setAttribute("aria-busy", "true");
  }
  if (label !== "suelo") status.textContent = "→ " + label;
  state("desplazamiento");
  dispatch("marcha", order);
  wake();
}
export function approach(label, x, action, trigger, door = false) {
  const target = door ? plan.valid(x, config.floor) : plan.anchor(x);
  request(label, target, action, x, trigger);
}
function walk(x, y) {
  request("suelo", plan.valid(x, y), null, x);
}
world.onclick = (e) => {
  const rect = world.getBoundingClientRect();
  world.focus({ preventScroll: true });
  walk(
    ((e.clientX - rect.left) * 100) / rect.width,
    ((e.clientY - rect.top) * 100) / rect.height,
  );
};
function nearest() {
  return [...byId("spots").children].sort(
    (a, b) =>
      Math.abs(position.x - a.dataset.x) - Math.abs(position.x - b.dataset.x),
  )[0];
}
function manual(dx, dy) {
  const next = plan.valid(position.x + dx, position.y + dy);
  if (!plan.clear(position, next)) {
    next.x = position.x;
    next.y = clamp(
      position.y + Math.abs(dx) * 1.8,
      position.y,
      config.floor + 4,
    );
  }
  moveTo(next);
}
function moveTo(next) {
  const traveled = distance(position, next);
  if (traveled < 1e-7) {
    pose(8);
    return;
  }
  const vertical =
    Math.abs(next.x - position.x) < 0.0001 && next.y !== position.y;
  const back = next.y < position.y;
  face(Math.sign(next.x - position.x));
  const prior = phase;
  phase = (phase + (traveled * 8) / 25) % 8;
  setPosition(next);
  if (active && Math.floor(prior / 4) !== Math.floor(phase / 4))
    footstep(phase < 4);
  pose(vertical ? (back ? 13 : 12) : Math.floor(phase));
}
document.addEventListener("keydown", (e) => {
  if (
    document.querySelector("dialog[open]") ||
    e.target.matches?.("input,select,textarea,[contenteditable]") ||
    e.ctrlKey ||
    e.altKey ||
    e.metaKey
  )
    return;
  if (e.key === "Escape") {
    cancel("Escape");
    return;
  }
  const key = controls[e.key.toLowerCase()];
  if (
    document.activeElement !== world &&
    document.activeElement !== byId("place") &&
    !order &&
    !held.size
  )
    return;
  if (key) {
    e.preventDefault();
    if (order) {
      cancel("teclado");
      world.focus({ preventScroll: true });
    }
    if (!atlas) loadAtlas(chapter || 5);
    if (active) {
      if (held.has(key)) return;
      held.add(key);
      wake();
      state("desplazamiento");
    } else {
      manual({ a: -4, d: 4 }[key] || 0, { w: -2, s: 2 }[key] || 0);
      pose(8);
    }
  } else if (
    ["e", "E", "Enter"].includes(e.key) &&
    [world, byId("place")].includes(document.activeElement) &&
    !e.repeat
  ) {
    e.preventDefault();
    nearest()?.click();
  }
});
document.addEventListener("keyup", (e) => {
  held.delete(controls[e.key.toLowerCase()]);
  if (!held.size && !order && person.dataset.state === "desplazamiento") {
    state("reposo");

    pose(8);
  }
});
for (const node of [world, byId("place")])
  node.addEventListener("blur", () => {
    if (held.size) cancel("foco");
  });
for (const b of document.querySelectorAll("[data-step]"))
  b.onclick = () => walk(position.x + Number(b.dataset.step) * 10, position.y);
byId("use").onclick = () => nearest()?.click();
export function tick(dt) {
  if (!active) return;
  if (!ready && (order || held.size)) return;
  elapsed += dt;

  const dx = Number(held.has("d")) - Number(held.has("a")),
    dy = Number(held.has("s")) - Number(held.has("w"));
  if (dx || dy) {
    manual(dx * dt * 0.034, dy * dt * 0.014);
    return;
  }
  if (!order) {
    const t = elapsed % 4410;
    pose(t < 1800 ? 8 : t < 2700 ? 9 : t < 2810 ? 10 : 11);
    return;
  }
  if (person.dataset.state === "llegada") {
    if (elapsed >= 110) {
      state("interacción");
      pose(12);
    }
    return;
  }
  if (person.dataset.state === "interacción") {
    if (elapsed > 345) {
      execute();
      return;
    }
    const consult = [
      "Conversar",
      "IA documental",
      "Biblioteca",
      "Compras",
    ].includes(order.label);
    pose(
      elapsed < 55
        ? 8
        : elapsed < 120
          ? 12
          : elapsed <= 280 === consult
            ? 15
            : 14,
    );
    return;
  }
  // Distancia analítica del perfil trapezoidal. Consumir todos los tramos que
  // quepan en este fotograma evita una pausa artificial en cada esquina.
  const { turn, length, ramp, cruise, duration, path, trigger } = order;
  if (elapsed < turn) {
    pose(12);
    return;
  }
  const t = Math.min(duration, elapsed - turn);
  const traveled =
    t < ramp
      ? (cruise * t * t) / (2 * ramp)
      : t > duration - ramp
        ? length - (cruise * (duration - t) ** 2) / (2 * ramp)
        : cruise * (t - ramp / 2);
  if (trigger && trigger.dataset.travel === "seleccionada" && traveled > 0)
    trigger.dataset.travel = "marcha";
  let delta = traveled - order.covered;
  order.covered = traveled;
  while (path.length && (delta > 0 || t >= duration)) {
    const target = path[0],
      d = distance(position, target);
    if (delta >= d - 1e-7 || t >= duration) {
      moveTo(target);
      path.shift();
      delta -= d;
    } else {
      const ratio = delta / d;
      moveTo({
        x: position.x + (target.x - position.x) * ratio,
        y: position.y + (target.y - position.y) * ratio,
      });
      break;
    }
  }
  if (!path.length) arrive();
}
motion(active);
