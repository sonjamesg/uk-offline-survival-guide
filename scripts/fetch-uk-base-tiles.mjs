import { mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve("public/tiles/base");
// Zoom 5 covers a wide desktop view of the Atlantic and near continent.
// Zooms 6–8 stay tighter around Britain and Ireland, with a margin for the default overview.
const COVER = [
  { minZ: 5, maxZ: 5, west: -50.0, east: 20.0, south: 42.0, north: 63.0 },
  { minZ: 6, maxZ: 8, west: -20.0, east: 8.0, south: 49.0, north: 61.5 },
];
const UA = "UKOfflineSurvivalGuide/1.0 (offline UK terrain base; build-time fetch)";

function lonToTileX(lon, z) {
  return Math.floor(((lon + 180) / 360) * 2 ** z);
}

function latToTileY(lat, z) {
  const rad = (lat * Math.PI) / 180;
  return Math.floor(((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * 2 ** z);
}

function tiles() {
  const list = [];
  for (const area of COVER) {
    for (let z = area.minZ; z <= area.maxZ; z++) {
      const x0 = lonToTileX(area.west, z);
      const x1 = lonToTileX(area.east, z);
      const y0 = latToTileY(area.north, z);
      const y1 = latToTileY(area.south, z);
      for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) {
        for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) {
          list.push({ z, x, y });
        }
      }
    }
  }
  return list;
}

async function exists(file) {
  try {
    const info = await stat(file);
    return info.size > 800;
  } catch {
    return false;
  }
}

async function fetchTile(tile) {
  const url = `https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/${tile.z}/${tile.y}/${tile.x}`;
  for (let attempt = 1; attempt <= 4; attempt++) {
    const response = await fetch(url, { headers: { "User-Agent": UA, Accept: "image/jpeg,image/*" } });
    const type = response.headers.get("content-type") || "";
    if (response.ok && type.includes("image")) {
      const bytes = Buffer.from(await response.arrayBuffer());
      if (bytes.length > 800) return bytes;
    }
    await new Promise((resolve) => setTimeout(resolve, 250 * attempt));
  }
  throw new Error(`Failed ${tile.z}/${tile.x}/${tile.y}`);
}

const list = tiles();
await mkdir(OUT, { recursive: true });
let downloaded = 0;
let skipped = 0;
const queue = [...list];

async function worker() {
  while (queue.length) {
    const tile = queue.shift();
    if (!tile) return;
    const dir = path.join(OUT, String(tile.z), String(tile.x));
    const file = path.join(dir, `${tile.y}.jpg`);
    await mkdir(dir, { recursive: true });
    if (await exists(file)) {
      skipped += 1;
      continue;
    }
    const data = await fetchTile(tile);
    await writeFile(file, data);
    downloaded += 1;
    await new Promise((resolve) => setTimeout(resolve, 40));
  }
}

await Promise.all([worker(), worker(), worker(), worker()]);

let bytes = 0;
for (const tile of list) {
  bytes += (await stat(path.join(OUT, String(tile.z), String(tile.x), `${tile.y}.jpg`))).size;
}

const manifest = {
  source: "Esri World Topographic Map",
  attribution: "Tiles © Esri — Esri, HERE, Garmin, FAO, NOAA, USGS, © OpenStreetMap contributors, and the GIS User Community",
  minZoom: 5,
  maxZoom: 8,
  cover: COVER,
  tiles: list.length,
  bytes,
  fetchedAt: new Date().toISOString(),
};
await writeFile(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(`Base terrain tiles: ${list.length} total, ${downloaded} downloaded, ${skipped} already present, ${(bytes / 1048576).toFixed(2)} MB`);
