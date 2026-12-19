const PREFIX = "survival-db:";

export function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveJson(key: string, value: unknown): void {
  localStorage.setItem(PREFIX + key, JSON.stringify(value));
}

export type ThemeMode = "tactical" | "daylight" | "night";

export function loadTheme(): ThemeMode {
  const value = loadJson<ThemeMode | null>("theme", null);
  if (value === "tactical" || value === "daylight" || value === "night") {
    return value;
  }
  return "tactical";
}

export function saveTheme(theme: ThemeMode): void {
  saveJson("theme", theme);
}
