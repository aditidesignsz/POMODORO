export const eio = (t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const sub = (p, start, end) =>
  eio(clamp((p - start) / (end - start), 0, 1));

export function getTOD() {
  const h = new Date().getHours();
  if (h >= 5  && h < 8)  return "dawn";
  if (h >= 8  && h < 17) return "day";
  if (h >= 17 && h < 20) return "dusk";
  return "night";
}

export function fmtTime(totalSecs) {
  const m = Math.floor(totalSecs / 60);
  const s = totalSecs % 60;
  return [String(m).padStart(2, "0"), String(s).padStart(2, "0")];
}

export function loadGarden() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("rooted_v5") || "[]");
  } catch {
    return [];
  }
}

export function saveGarden(garden) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("rooted_v5", JSON.stringify(garden));
  } catch {}
}
