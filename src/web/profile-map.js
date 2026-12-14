const dialog = document.querySelector("dialog");
document.querySelector("#close").onclick = () => dialog.close();
document.querySelector("[data-map]").onclick = async () => {
  const { mapPanel } = await import("./map.js");
  mapPanel((context, html) => {
    document.querySelector("#context").textContent = context;
    document.querySelector("#panel").innerHTML = html;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    document.querySelector("#close").focus({ preventScroll: true });
  });
};
const select = document.querySelector("#periodo"),
  cases = document.querySelectorAll(".project");
function filter() {
  let count = 0;
  const tipo = document.querySelector("[data-tipo][aria-pressed=true]").dataset
    .tipo;
  for (const item of cases) {
    item.hidden =
      tipo === "personal"
        ? item.dataset.periodo !== "0"
        : tipo === "institucional"
          ? item.dataset.periodo === "0"
          : select.value !== "*" && item.dataset.periodo !== select.value;
    if (!item.hidden) count++;
  }
  document.querySelector("#cantidad").textContent =
    count + (count === 1 ? " caso" : " casos");
}
const buttons = document.querySelectorAll("[data-tipo]");
function choose(b) {
  buttons.forEach((el) => el.setAttribute("aria-pressed", String(b === el)));
  filter();
}
buttons.forEach(
  (b) =>
    (b.onclick = () => {
      select.value = "*";
      choose(b);
    }),
);
select.onchange = () => choose(buttons[0]);
const observer = new IntersectionObserver((items) =>
  items.forEach((e) => e.target.classList.toggle("live", e.isIntersecting)),
);
document.querySelectorAll(".paisaje").forEach((el) => observer.observe(el));
window.addEventListener("pageshow", filter);
