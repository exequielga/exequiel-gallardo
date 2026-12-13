// El plano compartido hace que los marcadores y getBoundingClientRect sigan la misma cámara.
const scene = document.querySelector("#scene"),
  back = document.querySelector("#back"),
  near = document.querySelector("#entorno"),
  ground = document.querySelector("#suelo");
let zoom = 1,
  focus = 50,
  pan = 0;
export function layers() {
  if (!back.currentSrc) return;
  const image = 'url("' + back.currentSrc + '")';
  for (const layer of [near, ground]) layer.style.backgroundImage = image;
}
back.addEventListener("load", layers);
export function resetCamera() {
  scene.style.scale = "";
  scene.style.translate = "";
  back.style.transform = "";
  near.style.transform = "";
  zoom = 1;
  focus = 50;
  pan = 0;
}
export function follow(dt, { x, target }, cursor) {
  const k = 1 - Math.exp(-dt / 175);
  focus += ((target ?? x) - focus) * k;
  zoom += ((target == null ? 1 : 1.018) - zoom) * k;
  pan += (cursor - pan) * k;
  if (Math.abs(zoom - (target == null ? 1 : 1.018)) < 0.00025)
    zoom = target == null ? 1 : 1.018;
  if (Math.abs(focus - (target ?? x)) < 0.1) focus = target ?? x;
  scene.style.scale = zoom.toFixed(5);
  scene.style.translate = ((50 - focus) * (zoom - 1)).toFixed(4) + "% 0";
  back.style.transform =
    "scale(1.009) translateX(" + (-pan * 0.32).toFixed(2) + "px)";
  near.style.transform =
    "scale(1.004) translateX(" + (-pan * 0.13).toFixed(2) + "px)";
}
