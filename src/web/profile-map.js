const dialog = document.querySelector("dialog");
document.querySelector("#close").onclick = () => dialog.close();
document.querySelector("[data-map]").onclick = async () => {
  const { mapPanel } = await import("./map.js");
  mapPanel((context, html) => {
    document.querySelector("#context").textContent = context;
    document.querySelector("#panel").innerHTML = html;
    if (!dialog.open) dialog.showModal();
  });
};
const select = document.querySelector("#periodo"),
  cases = document.querySelectorAll(".project");
function filter() {
  let count = 0;
  for (const item of cases) {
    item.hidden = select.value !== "*" && item.dataset.periodo !== select.value;
    if (!item.hidden) count++;
  }
  document.querySelector("#cantidad").textContent =
    count + (count === 1 ? " caso" : " casos");
}
select.onchange = filter;
window.addEventListener("pageshow", filter);
