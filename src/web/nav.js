const menu = document.querySelector("#menu"),
  nav = document.querySelector("nav");
function toggle(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
const bar = document.querySelector(".reader");
if (bar) {
  const jobs = [...document.querySelectorAll(".job")];
  function sync() {
    const job = jobs.find((j) => {
      const b = j.getBoundingClientRect();
      return b.top <= innerHeight * 0.48 && b.bottom > innerHeight * 0.48;
    });
    const stage = Number(document.querySelector("main").dataset.stage);
    for (const a of bar.querySelectorAll("[data-room]")) {
      if (
        (job && job.id === "etapa-" + (+a.dataset.room + 1)) ||
        stage === +a.dataset.room + 1
      )
        a.setAttribute("aria-current", "step");
      else a.removeAttribute("aria-current");
    }
  }
  window.addEventListener("scroll", sync, { passive: true });
  sync();
}
const fold = document.querySelector(".fold");
if (fold) {
  const timeline = fold.closest(".timeline");
  fold.onclick = () => {
    const small = timeline.classList.toggle("compact");
    fold.setAttribute("aria-expanded", !small);
    fold.title = (small ? "Ampliar" : "Compactar") + " trayectoria";
    fold.setAttribute("aria-label", fold.title);
  };
  if (!bar && matchMedia("(max-height:530px)").matches) fold.click();
  const zone = document.querySelector("#verZona"),
    scene = document.querySelector("#scene");
  const measure = () => {
    const height = timeline.offsetHeight;
    const needs =
      zone &&
      document.body.classList.contains("playing") &&
      scene.offsetTop +
        scene.offsetHeight * 0.94 +
        document.querySelector("#stage").offsetTop >
        innerHeight - height;
    document.documentElement.style.setProperty("--occupied", height + "px");
    zone?.classList.toggle("needed", !!needs);
  };
  const observer = new ResizeObserver(measure);
  observer.observe(timeline);
  if (zone) {
    observer.observe(scene);
    observer.observe(document.querySelector("#stage"));
    window.addEventListener("resize", measure);
  }
  measure();
  document.addEventListener("focusin", ({ target }) => {
    if (
      target.closest("dialog,.timeline,header,#world,#spots") ||
      target.id === "place" ||
      !target.matches(":focus-visible")
    )
      return;
    const bottom = target.getBoundingClientRect().bottom;
    const overlap = bottom - timeline.getBoundingClientRect().top;
    if (
      overlap > 0 &&
      target.offsetHeight < innerHeight - timeline.offsetHeight
    )
      scrollBy({ top: overlap + 10, behavior: "instant" });
  });
}
const copy = document.querySelector("#copiar");
if (copy)
  copy.onclick = async () => {
    const link = document.querySelector(".correo a"),
      feedback = document.querySelector("#respuesta");
    try {
      await navigator.clipboard.writeText(link.textContent);
      feedback.textContent = "Correo copiado.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(link);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent =
        "Correo seleccionado. Usa Copiar en tu dispositivo.";
    }
  };
