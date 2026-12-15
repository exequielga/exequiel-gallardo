const $ = (s) => document.querySelector(s),
  dialog = $("#visor"),
  image = $(".zoom img"),
  items = [...document.querySelectorAll(".galeria a")];
let index = 0,
  origin;
function zoom(value) {
  $(".zoom").classList.toggle("full", value);
  $("#ampliar").setAttribute("aria-pressed", value);
  $("#ampliar").textContent = value ? "Ajustar" : "Ampliar";
  $(".zoom").scrollTo(0, 0);
}
function render(i) {
  index = (i + items.length) % items.length;
  const link = items[index];
  image.alt = link.querySelector("img").alt;
  image.src = link.href;
  $("#leyenda").textContent = image.alt;
  $("#indice").textContent = `Captura ${index + 1} / ${items.length}`;
  zoom(false);
}
image.onerror = () =>
  ($("#leyenda").textContent = "No se pudo abrir esta captura.");
items.forEach(
  (a, i) =>
    (a.onclick = (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      origin = a;
      render(i);
      dialog.showModal();
      $("#cerrar").focus({ preventScroll: true });
    }),
);
$("#cerrar").onclick = () => dialog.close();
$("#anterior").hidden = $("#siguiente").hidden = items.length < 2;
$("#anterior").onclick = () => render(index - 1);
$("#siguiente").onclick = () => render(index + 1);
$("#ampliar").onclick = () => {
  zoom(!$(".zoom").classList.contains("full"));
  $(".zoom").focus({ preventScroll: true });
};
dialog.onkeydown = (e) => {
  if (e.target.matches(".zoom.full") && !e.altKey) return;
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    e.preventDefault();
    render(index + (e.key === "ArrowLeft" ? -1 : 1));
  }
};
dialog.onclose = () => origin?.focus({ preventScroll: true });
