import { assetUrl } from "./assetUrl";

export type MapStyle = "topo" | "streets" | "satellite";

export interface TileCoord {
  z: number;
  x: number;
  y: number;
}

export interface CachedRegion {
  id: string;
  label: string;
  style: MapStyle;
  west: number;
  south: number;
  east: number;
  north: number;
  minZ: number;
  maxZ: number;
}

interface TileRecord extends TileCoord {
  id: string;
  style: MapStyle;
  blob: Blob;
  bytes: number;
}

const DB_NAME = "survival-db-tiles";
const TILES = "tiles";
const REGIONS = "regions";
const BASE_MIN = 5;
const BASE_MAX = 8;
const BASE_COVER = [
  { minZ: 5, maxZ: 5, west: -50, east: 20, south: 42, north: 63 },
  { minZ: 6, maxZ: 8, west: -20, east: 8, south: 49, north: 61.5 },
];

function tileInCover(z: number, x: number, y: number) {
  return BASE_COVER.some((area) => {
    if (z < area.minZ || z > area.maxZ) return false;
    const x0 = lonToTileX(area.west, z);
    const x1 = lonToTileX(area.east, z);
    const y0 = latToTileY(area.north, z);
    const y1 = latToTileY(area.south, z);
    return x >= Math.min(x0, x1) && x <= Math.max(x0, x1) && y >= Math.min(y0, y1) && y <= Math.max(y0, y1);
  });
}

export const MAP_STYLES: Array<{ id: MapStyle; label: string; short: string }> = [
  { id: "topo", label: "All-Terrain Topo", short: "Topo" },
  { id: "streets", label: "Roads & Streets", short: "Roads" },
  { id: "satellite", label: "Satellite / Terrain Hybrid", short: "Satellite" },
];

export const OFFLINE_AREAS: Array<{ name: string; lat: number; lon: number }> = [
  { name: "Newquay", lat: 50.4155, lon: -5.0737 },
  { name: "Cornwall", lat: 50.42, lon: -4.75 },
  { name: "Dartmoor", lat: 50.57, lon: -3.92 },
  { name: "Snowdonia", lat: 53.07, lon: -3.99 },
  { name: "Lake District", lat: 54.46, lon: -3.09 },
  { name: "Scottish Highlands", lat: 57.2, lon: -4.6 },
  { name: "Peak District", lat: 53.35, lon: -1.82 },
  { name: "London", lat: 51.5074, lon: -0.1278 },
  { name: "Edinburgh", lat: 55.9533, lon: -3.1883 },
  { name: "Cardiff", lat: 51.4816, lon: -3.1791 },
  { name: "Belfast", lat: 54.5973, lon: -5.9301 },
  { name: "Dublin", lat: 53.3498, lon: -6.2603 },
];

export function lonToTileX(lon: number, z: number) {
  return Math.floor(((lon + 180) / 360) * 2 ** z);
}

export function latToTileY(lat: number, z: number) {
  const rad = (lat * Math.PI) / 180;
  return Math.floor(((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * 2 ** z);
}

export function tileXToLon(x: number, z: number) {
  return (x / 2 ** z) * 360 - 180;
}

export function tileYToLat(y: number, z: number) {
  const n = Math.PI - (2 * Math.PI * y) / 2 ** z;
  return (180 / Math.PI) * Math.atan(Math.sinh(n));
}

function tileId(style: MapStyle, z: number, x: number, y: number) {
  return `${style}/${z}/${x}/${y}`;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(TILES)) db.createObjectStore(TILES, { keyPath: "id" });
      if (!db.objectStoreNames.contains(REGIONS)) db.createObjectStore(REGIONS, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function requestValue<T>(request: IDBRequest<T>) {
  return new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function getCachedTile(style: MapStyle, z: number, x: number, y: number) {
  try {
    const db = await openDb();
    const record = await requestValue(db.transaction(TILES, "readonly").objectStore(TILES).get(tileId(style, z, x, y)));
    return usableTile((record as TileRecord | undefined)?.blob ?? null);
  } catch {
    return null;
  }
}

export async function putCachedTile(style: MapStyle, z: number, x: number, y: number, blob: Blob) {
  const db = await openDb();
  const record: TileRecord = { id: tileId(style, z, x, y), style, z, x, y, blob, bytes: blob.size };
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(TILES, "readwrite");
    tx.objectStore(TILES).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function listCachedTiles() {
  const db = await openDb();
  return requestValue(db.transaction(TILES, "readonly").objectStore(TILES).getAll()) as Promise<TileRecord[]>;
}

export async function cacheStats() {
  try {
    const tiles = await listCachedTiles();
    return { count: tiles.length, bytes: tiles.reduce((sum, tile) => sum + tile.bytes, 0) };
  } catch {
    return { count: 0, bytes: 0 };
  }
}

export async function clearTileCache() {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction([TILES, REGIONS], "readwrite");
    tx.objectStore(TILES).clear();
    tx.objectStore(REGIONS).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function listCachedRegions() {
  try {
    const db = await openDb();
    return requestValue(db.transaction(REGIONS, "readonly").objectStore(REGIONS).getAll()) as Promise<CachedRegion[]>;
  } catch {
    return [];
  }
}

export async function saveCachedRegion(region: CachedRegion) {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(REGIONS, "readwrite");
    tx.objectStore(REGIONS).put(region);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function tilesForBounds(west: number, south: number, east: number, north: number, minZ: number, maxZ: number) {
  const tiles: TileCoord[] = [];
  for (let z = minZ; z <= maxZ; z++) {
    const limit = 2 ** z;
    const x0 = Math.max(0, lonToTileX(west, z));
    const x1 = Math.min(limit - 1, lonToTileX(east, z));
    const y0 = Math.max(0, latToTileY(north, z));
    const y1 = Math.min(limit - 1, latToTileY(south, z));
    for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) {
      for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) tiles.push({ z, x, y });
    }
  }
  return tiles;
}

export function tilesForRadius(lat: number, lon: number, radiusKm: number, minZ: number, maxZ: number) {
  const dLat = radiusKm / 111;
  const dLon = radiusKm / (111 * Math.max(0.2, Math.cos((lat * Math.PI) / 180)));
  return tilesForBounds(lon - dLon, lat - dLat, lon + dLon, lat + dLat, minZ, maxZ);
}

export function estimatePackMb(tileCount: number) {
  return (tileCount * 28) / 1024;
}

const BLOCKED_TILE_HASHES = new Set([
  "ed65ab236c17a3d866bd5e097c7a79b433b8bba2d590c8e5d3ff1649437c7ff1",
  "109722facb0459991ce2c9983b3ae40232e84be7273aaa454071b50049e3d88b",
]);

async function tileHash(blob: Blob) {
  const digest = await crypto.subtle.digest("SHA-256", await blob.arrayBuffer());
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function imageBytes(bytes: Uint8Array) {
  const png = bytes.length > 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  const jpeg = bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  return png || jpeg;
}

export async function usableTile(blob: Blob | null) {
  if (!blob || blob.size < 60) return null;
  const bytes = new Uint8Array(await blob.arrayBuffer());
  if (!imageBytes(bytes)) return null;
  if (blob.size <= 8000 && BLOCKED_TILE_HASHES.has(await tileHash(blob))) return null;
  return blob;
}

function mimeForTileExt(ext: string) {
  if (ext === "png") return "image/png";
  if (ext === "jpg") return "image/jpeg";
  return "";
}

function bytesMatchMime(bytes: Uint8Array, mime: string) {
  if (mime === "image/png") {
    return bytes.length > 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  }
  if (mime === "image/jpeg") {
    return bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  return false;
}

/** Same image, MIME, and size checks used for tiles downloaded online. */
export async function usableImportedTile(data: Uint8Array, ext: string) {
  const mime = mimeForTileExt(ext);
  if (!mime.startsWith("image/")) return null;
  const copy = new Uint8Array(data.byteLength);
  copy.set(data);
  const blob = new Blob([copy], { type: mime });
  if (!blob.type.startsWith("image/")) return null;
  if (!bytesMatchMime(copy, mime)) return null;
  return usableTile(blob);
}

function remoteUrls(style: MapStyle, z: number, x: number, y: number) {
  if (style === "topo") {
    const host = ["a", "b", "c"][(x + y) % 3];
    return [
      `https://${host}.tile.opentopomap.org/${z}/${x}/${y}.png`,
      `https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/${z}/${y}/${x}`,
    ];
  }
  if (style === "streets") {
    return [
      `https://tile.openstreetmap.org/${z}/${x}/${y}.png`,
      `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${z}/${y}/${x}`,
    ];
  }
  return [`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`];
}

async function fetchImage(url: string) {
  const response = await fetch(url, { mode: "cors" });
  const type = response.headers.get("content-type") || "";
  if (!response.ok || !type.startsWith("image/")) return null;
  if (response.headers.get("x-blocked")) return null;
  return usableTile(await response.blob());
}

export async function fetchAndCacheTile(style: MapStyle, z: number, x: number, y: number) {
  const existing = await getCachedTile(style, z, x, y);
  if (existing) return existing;
  if (!navigator.onLine) return null;
  for (const url of remoteUrls(style, z, x, y)) {
    try {
      const blob = await fetchImage(url);
      if (!blob) continue;
      await putCachedTile(style, z, x, y, blob);
      return blob;
    } catch {
      // Try the fallback source, then the offline layers.
    }
  }
  return null;
}

export async function bundledBaseTile(z: number, x: number, y: number) {
  if (z < BASE_MIN || z > BASE_MAX || !tileInCover(z, x, y)) return null;
  try {
    const response = await fetch(assetUrl(`/tiles/base/${z}/${x}/${y}.jpg`));
    if (!response.ok) return null;
    return usableTile(await response.blob());
  } catch {
    return null;
  }
}

export async function downloadTiles(
  style: MapStyle,
  tiles: TileCoord[],
  onProgress: (done: number, total: number) => void,
  signal?: AbortSignal,
) {
  if (!navigator.onLine) throw new Error("offline");
  let done = 0;
  let failed = 0;
  const queue = [...tiles];
  async function worker() {
    while (queue.length) {
      if (signal?.aborted) throw new Error("cancelled");
      if (!navigator.onLine) throw new Error("offline");
      const tile = queue.shift();
      if (!tile) return;
      const blob = await fetchAndCacheTile(style, tile.z, tile.x, tile.y);
      if (!blob) failed += 1;
      done += 1;
      onProgress(done, tiles.length);
      await new Promise((resolve) => setTimeout(resolve, 180));
    }
  }
  await Promise.all([worker(), worker()]);
  return { failed };
}

function crc32(bytes: Uint8Array) {
  let crc = ~0;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return ~crc >>> 0;
}

function u16(value: number) {
  const out = new Uint8Array(2);
  new DataView(out.buffer).setUint16(0, value, true);
  return out;
}

function u32(value: number) {
  const out = new Uint8Array(4);
  new DataView(out.buffer).setUint32(0, value, true);
  return out;
}

function concat(parts: Uint8Array[]) {
  const size = parts.reduce((sum, part) => sum + part.length, 0);
  const out = new Uint8Array(size);
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

export async function exportTilePack() {
  const tiles = await listCachedTiles();
  const regions = await listCachedRegions();
  const encoder = new TextEncoder();
  const locals: Uint8Array[] = [];
  const centrals: Uint8Array[] = [];
  let offset = 0;

  const addFile = (name: string, data: Uint8Array) => {
    const nameBytes = encoder.encode(name);
    const crc = crc32(data);
    const local = concat([
      u32(0x04034b50), u16(20), u16(0), u16(0), u16(0), u16(0),
      u32(crc), u32(data.length), u32(data.length), u16(nameBytes.length), u16(0),
      nameBytes, data,
    ]);
    const central = concat([
      u32(0x02014b50), u16(20), u16(20), u16(0), u16(0), u16(0), u16(0),
      u32(crc), u32(data.length), u32(data.length), u16(nameBytes.length), u16(0), u16(0), u16(0), u16(0), u32(0),
      u32(offset), nameBytes,
    ]);
    locals.push(local);
    centrals.push(central);
    offset += local.length;
  };

  addFile("manifest.json", encoder.encode(JSON.stringify({ exportedAt: new Date().toISOString(), tiles: tiles.length, regions }, null, 2)));
  for (const tile of tiles) {
    const ext = tile.blob.type.includes("png") ? "png" : "jpg";
    addFile(`${tile.style}/${tile.z}/${tile.x}/${tile.y}.${ext}`, new Uint8Array(await tile.blob.arrayBuffer()));
  }
  const central = concat(centrals);
  const end = concat([
    u32(0x06054b50), u16(0), u16(0), u16(locals.length), u16(locals.length),
    u32(central.length), u32(offset), u16(0),
  ]);
  return new Blob([concat([...locals, central, end])], { type: "application/zip" });
}

export async function importTilePack(file: File) {
  const buffer = new Uint8Array(await file.arrayBuffer());
  const view = new DataView(buffer.buffer);
  let offset = 0;
  let imported = 0;
  let rejected = 0;
  while (offset + 30 <= buffer.length && view.getUint32(offset, true) === 0x04034b50) {
    const method = view.getUint16(offset + 8, true);
    const size = view.getUint32(offset + 18, true);
    const nameLen = view.getUint16(offset + 26, true);
    const extraLen = view.getUint16(offset + 28, true);
    const name = new TextDecoder().decode(buffer.subarray(offset + 30, offset + 30 + nameLen));
    const start = offset + 30 + nameLen + extraLen;
    if (start + size > buffer.length) throw new Error("Damaged terrain pack");
    const data = buffer.subarray(start, start + size);
    offset = start + size;
    if (method !== 0) throw new Error("Unsupported pack compression");
    if (name === "manifest.json") {
      const manifest = JSON.parse(new TextDecoder().decode(data)) as { regions?: CachedRegion[] };
      for (const region of manifest.regions ?? []) await saveCachedRegion(region);
      continue;
    }
    const match = name.match(/^(topo|streets|satellite)\/(\d+)\/(\d+)\/(\d+)\.(png|jpg)$/);
    if (!match) continue;
    const style = match[1] as MapStyle;
    const blob = await usableImportedTile(data, match[5]);
    if (!blob) {
      rejected += 1;
      continue;
    }
    await putCachedTile(style, Number(match[2]), Number(match[3]), Number(match[4]), blob);
    imported += 1;
  }
  return { imported, rejected };
}
