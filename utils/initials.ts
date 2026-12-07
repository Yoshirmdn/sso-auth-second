/** Inisial 1–2 huruf dari nama (fallback ke username). */
export function initials(name?: string | null, fallback = "?") {
  const words = (name ?? "").trim().split(/\s+/).filter(Boolean);
  const letters = words.slice(0, 2).map((w) => w[0]).join("");
  return (letters || fallback.slice(0, 1)).toUpperCase();
}

export const firstName = (name?: string | null, fallback = "") =>
  (name ?? "").trim().split(/\s+/)[0] || fallback;
