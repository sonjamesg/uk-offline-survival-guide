export type PinCategory =
  | "water"
  | "food"
  | "trade"
  | "safe"
  | "medical"
  | "danger"
  | "cache"
  | "comms";

export type PinStatus = "Verified" | "Unverified" | "Seasonal" | "Avoid";

export interface TacticalPin {
  id: string;
  title: string;
  category: PinCategory;
  notes: string;
  status: PinStatus;
  lat: number;
  lon: number;
  grid: string;
  createdAt: string;
  updatedAt: string;
  demo?: boolean;
}

export const PIN_CATEGORIES: Array<{ id: PinCategory; label: string; glyph: string; colour: string }> = [
  { id: "water", label: "Water Source", glyph: "W", colour: "#3aa0ff" },
  { id: "food", label: "Food / Foraging / Fishing", glyph: "F", colour: "#7dcea0" },
  { id: "trade", label: "Trade Post / Barter", glyph: "T", colour: "#d7b15a" },
  { id: "safe", label: "Safe Community / Shelter", glyph: "S", colour: "#c9a0ff" },
  { id: "medical", label: "Medical / Pharmacy / Doctor", glyph: "+", colour: "#ff6b8a" },
  { id: "danger", label: "Danger / Hostile Zone", glyph: "!", colour: "#ff5a4a" },
  { id: "cache", label: "Supply Cache / Stash", glyph: "C", colour: "#f0b429" },
  { id: "comms", label: "Comms / High Ground", glyph: "R", colour: "#8eb4d8" },
];

export const SHAREABLE_CATEGORIES: PinCategory[] = ["water", "food", "trade", "safe", "medical", "danger", "comms"];

const DB_NAME = "survival-db-pins";
const STORE = "pins";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadPins(): Promise<TacticalPin[]> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readonly");
      const request = tx.objectStore(STORE).getAll();
      request.onsuccess = () => resolve((request.result as TacticalPin[]) ?? []);
      request.onerror = () => reject(request.error);
    });
  } catch {
    const raw = localStorage.getItem("survival-db:pins");
    return raw ? (JSON.parse(raw) as TacticalPin[]) : [];
  }
}

export async function savePins(pins: TacticalPin[]): Promise<void> {
  localStorage.setItem("survival-db:pins", JSON.stringify(pins));
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      const store = tx.objectStore(STORE);
      store.clear();
      for (const pin of pins) store.put(pin);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // localStorage already holds the pins if IndexedDB is unavailable.
  }
}

export function demoPins(gridFor: (lat: number, lon: number) => string): TacticalPin[] {
  const now = new Date().toISOString();
  const samples: Array<Omit<TacticalPin, "id" | "grid" | "createdAt" | "updatedAt" | "demo">> = [
    { title: "Demo spring above the lane", category: "water", notes: "Example only. Clear demo pins before you rely on this map.", status: "Unverified", lat: 50.43, lon: -5.08 },
    { title: "Demo mackerel mark", category: "food", notes: "Example fishing mark. Check tide and swell before you go.", status: "Seasonal", lat: 50.42, lon: -5.1 },
    { title: "Demo village noticeboard", category: "comms", notes: "Example check-in point for a local group.", status: "Unverified", lat: 50.415, lon: -5.075 },
    { title: "Demo pharmacy corner", category: "medical", notes: "Example medical point. Confirm it still exists.", status: "Unverified", lat: 50.412, lon: -5.07 },
    { title: "Demo flooded slipway", category: "danger", notes: "Example hazard. Avoid the slip on a big spring tide.", status: "Avoid", lat: 50.41, lon: -5.085 },
  ];
  return samples.map((sample, index) => ({
    ...sample,
    id: `demo-${index + 1}`,
    grid: gridFor(sample.lat, sample.lon),
    createdAt: now,
    updatedAt: now,
    demo: true,
  }));
}

const PIN_STATUSES: PinStatus[] = ["Verified", "Unverified", "Seasonal", "Avoid"];
const MAX_IMPORT_PINS = 400;

function clip(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function isCategory(value: unknown): value is PinCategory {
  return typeof value === "string" && PIN_CATEGORIES.some((item) => item.id === value);
}

function isStatus(value: unknown): value is PinStatus {
  return typeof value === "string" && PIN_STATUSES.includes(value as PinStatus);
}

export function parseImportedPins(raw: unknown): { pins: TacticalPin[]; skipped: number; error?: string } {
  if (!raw || typeof raw !== "object" || !Array.isArray((raw as { pins?: unknown }).pins)) {
    return { pins: [], skipped: 0, error: "That file is not a Survival-DB pin export." };
  }
  const rows = (raw as { pins: unknown[] }).pins;
  const pins: TacticalPin[] = [];
  let skipped = 0;
  const now = new Date().toISOString();
  for (const row of rows.slice(0, MAX_IMPORT_PINS)) {
    if (!row || typeof row !== "object") {
      skipped += 1;
      continue;
    }
    const item = row as Record<string, unknown>;
    const lat = typeof item.lat === "number" ? item.lat : Number(item.lat);
    const lon = typeof item.lon === "number" ? item.lon : Number(item.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      skipped += 1;
      continue;
    }
    if (!isCategory(item.category) || (item.status !== undefined && !isStatus(item.status))) {
      skipped += 1;
      continue;
    }
    const id = clip(item.id, 80) || `import-${pins.length + 1}-${Date.now()}`;
    pins.push({
      id,
      title: clip(item.title, 80) || "Imported pin",
      category: item.category,
      notes: clip(item.notes, 500),
      status: isStatus(item.status) ? item.status : "Unverified",
      lat,
      lon,
      grid: clip(item.grid, 40),
      createdAt: clip(item.createdAt, 40) || now,
      updatedAt: clip(item.updatedAt, 40) || now,
      demo: item.demo === true,
    });
  }
  skipped += Math.max(0, rows.length - MAX_IMPORT_PINS);
  return { pins, skipped };
}

export function pinExport(pins: TacticalPin[], shareableOnly: boolean) {
  const selected = shareableOnly ? pins.filter((pin) => SHAREABLE_CATEGORIES.includes(pin.category) && !pin.demo) : pins;
  return {
    name: shareableOnly ? "Survival-DB shareable pins" : "Survival-DB tactical pins",
    exportedAt: new Date().toISOString(),
    excluded: shareableOnly ? ["Supply caches and demo pins"] : [],
    pins: selected,
  };
}
