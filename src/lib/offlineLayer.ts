import L from "leaflet";
import { bundledBaseTile, fetchAndCacheTile, getCachedTile, type MapStyle } from "./tiles";

async function blobImage(blob: Blob) {
  const url = URL.createObjectURL(blob);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function ancestorBlob(style: MapStyle, z: number, x: number, y: number) {
  for (let zoom = z - 1; zoom >= 5; zoom--) {
    const scale = 2 ** (z - zoom);
    const ax = Math.floor(x / scale);
    const ay = Math.floor(y / scale);
    const cached = (await getCachedTile(style, zoom, ax, ay))
      ?? (style === "topo" ? null : await getCachedTile("topo", zoom, ax, ay))
      ?? (await bundledBaseTile(zoom, ax, ay));
    if (cached) return { blob: cached, zoom, ax, ay, scale };
  }
  return null;
}

async function paint(canvas: HTMLCanvasElement, style: MapStyle, z: number, x: number, y: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const exact = (await getCachedTile(style, z, x, y))
    ?? (navigator.onLine ? await fetchAndCacheTile(style, z, x, y) : null)
    ?? (await bundledBaseTile(z, x, y))
    ?? (style !== "topo" && navigator.onLine ? await fetchAndCacheTile("topo", z, x, y) : null);

  if (exact) {
    try {
      const image = await blobImage(exact);
      ctx.drawImage(image, 0, 0, 256, 256);
      return;
    } catch {
      // Fall through to a magnified parent tile.
    }
  }

  const parent = await ancestorBlob(style, z, x, y);
  if (parent) {
    const image = await blobImage(parent.blob);
    const size = 256 / parent.scale;
    const sx = (x - parent.ax * parent.scale) * size;
    const sy = (y - parent.ay * parent.scale) * size;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(image, sx, sy, size, size, 0, 0, 256, 256);
    return;
  }

  ctx.fillStyle = "#d5d0c4";
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = "#3d4a38";
  ctx.font = "12px sans-serif";
  ctx.fillText("Terrain tile unavailable", 16, 128);
}

const OfflineTileLayer = L.GridLayer.extend({
  createTile(coords: L.Coords, done: L.DoneCallback) {
    const canvas = L.DomUtil.create("canvas", "leaflet-tile") as HTMLCanvasElement;
    canvas.width = 256;
    canvas.height = 256;
    const style = (this.options as L.GridLayerOptions & { mapStyle: MapStyle }).mapStyle;
    void paint(canvas, style, coords.z, coords.x, coords.y)
      .then(() => done(undefined, canvas))
      .catch(() => done(undefined, canvas));
    return canvas;
  },
}) as unknown as new (options: L.GridLayerOptions & { mapStyle: MapStyle }) => L.GridLayer;

export function createOfflineLayer(style: MapStyle) {
  return new OfflineTileLayer({
    mapStyle: style,
    minZoom: 5,
    maxZoom: 16,
    tileSize: 256,
    attribution: style === "streets"
      ? "© OpenStreetMap contributors · street fallback © Esri"
      : style === "satellite"
        ? "Imagery © Esri"
        : "© OpenTopoMap, © OpenStreetMap contributors, SRTM · overview © Esri",
  });
}
