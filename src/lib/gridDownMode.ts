import { useEffect, useState } from "react";
import { loadJson, saveJson } from "./storage";

const KEY = "grid-down";
const EVENT = "survival-db-grid-down";

export function loadGridDown(): boolean {
  return loadJson<boolean>(KEY, false) === true;
}

export function saveGridDown(on: boolean): void {
  saveJson(KEY, on);
  window.dispatchEvent(new Event(EVENT));
}

export function useGridDown(): [boolean, (on: boolean) => void] {
  const [on, setOn] = useState(() => loadGridDown());
  useEffect(() => {
    const sync = () => setOn(loadGridDown());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return [on, saveGridDown];
}
