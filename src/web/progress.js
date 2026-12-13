import { rooms } from "./data.js";
export const keys = rooms.flatMap((r) => r.objects.map((o) => o.id));
const storageKey = "eg-trayectoria-v1";
export function loadProgress() {
  try {
    const list = JSON.parse(
      localStorage.getItem(storageKey) ??
        localStorage.getItem("eg-v10-descubrimientos") ??
        "[]",
    );
    return new Set(
      Array.isArray(list) ? list.filter((id) => keys.includes(id)) : [],
    );
  } catch {
    return new Set();
  }
}
export const seen = loadProgress();
export function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...seen]));
  } catch {}
}
export const normalize = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
