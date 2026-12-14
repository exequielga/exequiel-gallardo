const sound = document.getElementById("sound"),
  slider = document.querySelector("#volumen"),
  notice = document.querySelector("#avisoAudio");
let audio,
  master,
  filter,
  music,
  enabled = false,
  scene = 0,
  request = 0;
function event(type) {
  sound.dispatchEvent(
    new CustomEvent("ega:audio", {
      bubbles: true,
      detail: {
        type,
        scene,
        enabled,
        state: audio?.state,
        volume: master?.gain.value,
      },
    }),
  );
}
function update() {
  const label = enabled ? "Silenciar música" : "Activar música";
  sound.setAttribute("aria-pressed", String(enabled));
  sound.title = label;
  sound.setAttribute("aria-label", label);
  slider.parentElement.hidden = !enabled;
}
function volume() {
  master.gain.value =
    enabled && !document.hidden ? Number(slider.value) / 100 : 0;
}
slider.oninput = () => {
  volume();
  event("volumen");
};
export function ambiente(n) {
  scene = n;
  if (filter)
    filter.frequency.setTargetAtTime(
      [1340, 950, 1160, 1480, 1820, 2180][n],
      audio.currentTime,
      0.6,
    );
  if (enabled) event("escena");
}
export function tone(freq = 420) {
  if (!enabled || !master || document.hidden) return;
  const osc = audio.createOscillator(),
    gain = audio.createGain(),
    now = audio.currentTime;
  osc.type = "triangle";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.06, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
  osc.connect(gain).connect(master);
  osc.start();
  osc.stop(now + 0.19);
}
// Impacto corto de talón, sincronizado con los dos contactos de cada ciclo.
let lastStep = -1;
export function footstep(left) {
  if (!enabled || !music || document.hidden || audio.state !== "running")
    return;
  const t = audio.currentTime;
  if (t - lastStep < 0.16) return;
  lastStep = t;
  const osc = audio.createOscillator(),
    gain = audio.createGain();
  osc.frequency.setValueAtTime(left ? 156 : 144, t);
  osc.frequency.exponentialRampToValueAtTime(68, t + 0.07);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(0.035, t + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
  osc.connect(gain).connect(master);
  osc.start(t);
  osc.stop(t + 0.09);
  event("paso");
}
function stop(type) {
  enabled = false;
  lastStep = -1;
  request++;
  if (master) volume();
  if (audio) audio.suspend().catch(() => {});
  update();
  event(type);
}
function fail() {
  stop("rechazo");
  notice.textContent = "No se pudo iniciar el audio.";
}
sound.onclick = async () => {
  if (enabled) {
    stop("silencio");
    return;
  }
  notice.textContent = "";
  const id = ++request;
  try {
    if (!audio) {
      audio = new AudioContext();
      master = audio.createGain();
      master.gain.value = 0;
      master.connect(audio.destination);
      filter = audio.createBiquadFilter();
      filter.connect(master);
    }
    enabled = true;
    sound.focus({ preventScroll: true });
    update();
    const [, score] = await Promise.all([
      audio.resume(),
      import("./partitura.js"),
    ]);
    if (id !== request) return;
    if (!music) {
      const buffer = score.partitura(audio),
        node = audio.createBufferSource();
      node.buffer = buffer;
      node.loop = true;
      node.connect(filter);
      node.start();
      music = node;
    }
    ambiente(scene);
    volume();
    event("inicio");
    if (document.hidden) await audio.suspend();
  } catch {
    if (id === request) fail();
  }
};
document.addEventListener("visibilitychange", async () => {
  if (!enabled) return;
  const id = request;
  try {
    volume();
    if (document.hidden) await audio.suspend();
    else await audio.resume();
    if (id === request) event(document.hidden ? "oculto" : "visible");
  } catch {
    if (id === request) fail();
  }
});
window.addEventListener("pagehide", () => stop("salida"));
update();
