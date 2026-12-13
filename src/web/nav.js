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
    for (const a of bar.querySelectorAll("[data-room]")) {
      if (
        (job && job.id === "etapa-" + (+a.dataset.room + 1)) ||
        Number(document.querySelector("main").dataset.stage) ===
          +a.dataset.room + 1
      )
        a.setAttribute("aria-current", "step");
      else a.removeAttribute("aria-current");
    }
  }
  window.addEventListener("scroll", sync, { passive: true });
  sync();
}
