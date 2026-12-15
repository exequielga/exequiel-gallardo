const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const controls = document.querySelectorAll("#motion,[data-ambiente]");
const key = "ega-pausa";
function preference() {
  try {
    return sessionStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}
let paused = preference(),
  override = false;
export const motionEnabled = () => !paused && (!reduced.matches || override);
function refresh() {
  const on = motionEnabled();
  document.body.classList.toggle("paused", !on);
  for (const button of controls) {
    button.setAttribute("aria-pressed", String(on));
    button.title = on ? "Pausar animaciones" : "Activar animaciones";
    if (button.hasAttribute("data-ambiente"))
      button.textContent = on ? "Pausar paisajes" : "Animar paisajes";
  }
  document.dispatchEvent(new Event("ega:motion"));
}
for (const b of controls)
  b.onclick = () => {
    paused = motionEnabled();
    override = !paused && reduced.matches;
    try {
      sessionStorage.setItem(key, paused ? "1" : "0");
    } catch {}
    refresh();
  };
reduced.addEventListener("change", () => {
  override = false;
  refresh();
});
window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    paused = preference();
    refresh();
  }
});
document.addEventListener("visibilitychange", () =>
  document.body.classList.toggle("paired-stop", document.hidden),
);
refresh();
