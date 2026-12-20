import { loadJson, saveJson } from "./storage";

export function readTourniquetAt(): number | null {
  return loadJson<number | null>("tourniquet-at", null);
}

export function markTourniquetNow(): number {
  const stamp = Date.now();
  saveJson("tourniquet-at", stamp);
  return stamp;
}

export function clearTourniquetTime(): void {
  localStorage.removeItem("survival-db:tourniquet-at");
}
