const CACHE = "survival-db-tiles-v1";

export type TileSource = "osm" | "opentopo";

export function tileUrl(source: TileSource, z: number, x: number, y: number) {
  if (source === "opentopo") return `https://a.tile.opentopomap.org/${z}/${x}/${y}.png`;
  return `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
}

export function lonToTileX(lon: number, z: number) {
  return Math.floor(((lon + 180) / 360) * 2 ** z);
}

export function latToTileY(lat: number, z: number) {
  const rad = (lat * Math.PI) / 180;
  return Math.floor(((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * 2 ** z);
}

export function tilesForRadius(lat: number, lon: number, radiusKm: number, minZ: number, maxZ: number) {
  const dLat = radiusKm / 111;
  const dLon = radiusKm / (111 * Math.max(0.2, Math.cos((lat * Math.PI) / 180)));
  const tiles: Array<{ z: number; x: number; y: number }> = [];
  for (let z = minZ; z <= maxZ; z++) {
    const x0 = lonToTileX(lon - dLon, z);
    const x1 = lonToTileX(lon + dLon, z);
    const y0 = latToTileY(lat + dLat, z);
    const y1 = latToTileY(lat - dLat, z);
    for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) {
      for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) {
        tiles.push({ z, x, y });
      }
    }
  }
  return tiles;
}

export async function cacheStats() {
  if (!("caches" in window)) return { count: 0, bytes: 0 };
  const cache = await caches.open(CACHE);
  const keys = await cache.keys();
  let bytes = 0;
  for (const key of keys) {
    const response = await cache.match(key);
    const blob = response ? await response.blob() : null;
    bytes += blob?.size ?? 0;
  }
  return { count: keys.length, bytes };
}

export async function clearTileCache() {
  if ("caches" in window) await caches.delete(CACHE);
}

export async function downloadTiles(
  source: TileSource,
  tiles: Array<{ z: number; x: number; y: number }>,
  onProgress: (done: number, total: number) => void,
) {
  if (!navigator.onLine) throw new Error("offline");
  const cache = await caches.open(CACHE);
  let done = 0;
  for (const tile of tiles) {
    if (!navigator.onLine) throw new Error("offline");
    const url = tileUrl(source, tile.z, tile.x, tile.y);
    const existing = await cache.match(url);
    if (!existing) {
      const response = await fetch(url, { mode: "cors" });
      if (response.ok) await cache.put(url, response.clone());
      await new Promise((resolve) => setTimeout(resolve, 350));
    }
    done += 1;
    onProgress(done, tiles.length);
  }
}

export async function cachedTile(source: TileSource, z: number, x: number, y: number) {
  if (!("caches" in window)) return null;
  const cache = await caches.open(CACHE);
  const response = await cache.match(tileUrl(source, z, x, y));
  if (!response) return null;
  const blob = await response.blob();
  return URL.createObjectURL(blob);
}
