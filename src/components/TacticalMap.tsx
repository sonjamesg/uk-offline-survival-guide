import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import {
  bearingDeg,
  formatCoord,
  gridLabel,
  haversineKm,
  inverseMercator,
  mercatorX,
  mercatorY,
  walkingTime,
  type LatLon,
} from "../lib/geo";
import {
  PIN_CATEGORIES,
  demoPins,
  loadPins,
  pinExport,
  savePins,
  type PinCategory,
  type PinStatus,
  type TacticalPin,
} from "../lib/pins";
import { REGIONS, type RegionId } from "../lib/region";
import {
  cacheStats,
  cachedTile,
  clearTileCache,
  downloadTiles,
  latToTileY,
  lonToTileX,
  tilesForRadius,
  type TileSource,
} from "../lib/tiles";

interface MapPlace {
  name: string;
  lat: number;
  lon: number;
  region: string;
}
interface MapBundle {
  source: string;
  land: Array<{ name: string; rings: number[][][] }>;
  borders: Array<{ name: string; nation: string; ring: number[][] }>;
  places: MapPlace[];
  roads: Array<{ name: string; line: number[][] }>;
  rivers: Array<{ name: string; line: number[][] }>;
  parks: Array<{ name: string; lat: number; lon: number }>;
}

type ToolMode = "pan" | "pin" | "measure";

const STATUSES: PinStatus[] = ["Verified", "Unverified", "Seasonal", "Avoid"];

function download(filename: string, content: string) {
  const blob = new Blob([content], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function TacticalMap({ region }: { region: RegionId }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLElement>(null);
  const drawRef = useRef<() => void>(() => {});
  const [bundle, setBundle] = useState<MapBundle | null>(null);
  const [pins, setPins] = useState<TacticalPin[]>([]);
  const [mode, setMode] = useState<ToolMode>("pan");
  const [filters, setFilters] = useState<PinCategory[]>([]);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [cursor, setCursor] = useState<LatLon | null>(null);
  const [measure, setMeasure] = useState<LatLon[]>([]);
  const [draft, setDraft] = useState<TacticalPin | null>(null);
  const [jump, setJump] = useState("");
  const [tileTown, setTileTown] = useState("Newquay");
  const [radius, setRadius] = useState(15);
  const [source, setSource] = useState<TileSource>("osm");
  const [tileMessage, setTileMessage] = useState("");
  const [stats, setStats] = useState({ count: 0, bytes: 0 });
  const [online, setOnline] = useState(navigator.onLine);
  const [sheetOpen, setSheetOpen] = useState(false);
  const view = useRef({ x: mercatorX(-4.2), y: mercatorY(54.6), scale: 22000 });
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ distance: number; scale: number } | null>(null);
  const tileImages = useRef(new Map<string, HTMLImageElement>());

  useEffect(() => {
    fetch("/map/uk-ireland.json")
      .then((response) => response.json())
      .then((data: MapBundle) => setBundle(data))
      .catch(() => setBundle(null));
    loadPins().then(setPins);
    cacheStats().then(setStats);
    const onNet = () => setOnline(navigator.onLine);
    window.addEventListener("online", onNet);
    window.addEventListener("offline", onNet);
    return () => {
      window.removeEventListener("online", onNet);
      window.removeEventListener("offline", onNet);
    };
  }, []);

  useEffect(() => {
    const profile = REGIONS.find((item) => item.id === region) ?? REGIONS[0];
    view.current = {
      x: mercatorX(profile.mapFocus.lon),
      y: mercatorY(profile.mapFocus.lat),
      scale: profile.id === "all" ? 16000 : profile.mapFocus.zoom * 2800,
    };
    draw();
    // Region changes recentre the map. Drawing uses the latest refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [region, bundle]);

  const visiblePins = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pins.filter((pin) => {
      if (filters.length && !filters.includes(pin.category)) return false;
      if (!q) return true;
      return `${pin.title} ${pin.notes} ${pin.category}`.toLowerCase().includes(q);
    });
  }, [pins, filters, query]);

  function project(lat: number, lon: number, width: number, height: number) {
    const { x, y, scale } = view.current;
    return {
      px: (mercatorX(lon) - x) * scale + width / 2,
      py: (mercatorY(lat) - y) * scale + height / 2,
    };
  }

  function unproject(px: number, py: number, width: number, height: number): LatLon {
    const { x, y, scale } = view.current;
    return inverseMercator(x + (px - width / 2) / scale, y + (py - height / 2) / scale);
  }

  function draw() {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap || !bundle) return;
    const width = wrap.clientWidth;
    const height = window.innerWidth < 700
      ? Math.max(200, Math.min(244, window.innerHeight - 620))
      : Math.max(280, Math.min(460, window.innerHeight - 470));
    const ratio = window.devicePixelRatio || 1;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const styles = getComputedStyle(document.documentElement);
    const bg = styles.getPropertyValue("--bg").trim() || "#10140f";
    const ink = styles.getPropertyValue("--ink").trim() || "#e7efe3";
    const muted = styles.getPropertyValue("--muted").trim() || "#9aab94";
    const accent = styles.getPropertyValue("--accent").trim() || "#d7b15a";
    const line = styles.getPropertyValue("--line").trim() || "#31402e";
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    const zoom = Math.log2(view.current.scale / 256);
    if (zoom >= 8) drawTiles(ctx, width, height, zoom);
    drawRef.current = draw;

    ctx.lineJoin = "round";
    for (const land of bundle.land) {
      ctx.beginPath();
      for (const ring of land.rings) {
        ring.forEach(([lon, lat], index) => {
          const point = project(lat, lon, width, height);
          if (index === 0) ctx.moveTo(point.px, point.py);
          else ctx.lineTo(point.px, point.py);
        });
        ctx.closePath();
      }
      ctx.fillStyle = zoom >= 8 ? "rgba(40, 56, 40, 0.28)" : "#1c281c";
      if (document.documentElement.dataset.theme === "daylight") ctx.fillStyle = zoom >= 8 ? "rgba(214, 224, 196, 0.35)" : "#d7e0c8";
      if (document.documentElement.dataset.theme === "night") ctx.fillStyle = zoom >= 8 ? "rgba(80, 0, 0, 0.35)" : "#2a0000";
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.strokeStyle = line;
    ctx.lineWidth = 0.6;
    for (const border of bundle.borders) {
      ctx.beginPath();
      border.ring.forEach(([lon, lat], index) => {
        const point = project(lat, lon, width, height);
        if (index === 0) ctx.moveTo(point.px, point.py);
        else ctx.lineTo(point.px, point.py);
      });
      ctx.stroke();
    }

    ctx.strokeStyle = "#6aa7d8";
    ctx.lineWidth = 1.2;
    for (const river of bundle.rivers) {
      ctx.beginPath();
      river.line.forEach(([lon, lat], index) => {
        const point = project(lat, lon, width, height);
        if (index === 0) ctx.moveTo(point.px, point.py);
        else ctx.lineTo(point.px, point.py);
      });
      ctx.stroke();
    }

    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.4;
    for (const road of bundle.roads) {
      ctx.beginPath();
      road.line.forEach(([lon, lat], index) => {
        const point = project(lat, lon, width, height);
        if (index === 0) ctx.moveTo(point.px, point.py);
        else ctx.lineTo(point.px, point.py);
      });
      ctx.stroke();
    }

    ctx.fillStyle = muted;
    ctx.font = "11px IBM Plex Sans, sans-serif";
    if (zoom >= 6.2) {
      for (const park of bundle.parks) {
        const point = project(park.lat, park.lon, width, height);
        ctx.fillText(park.name, point.px + 4, point.py);
      }
    }
    ctx.fillStyle = ink;
    for (const place of bundle.places) {
      const point = project(place.lat, place.lon, width, height);
      ctx.beginPath();
      ctx.arc(point.px, point.py, 2.4, 0, Math.PI * 2);
      ctx.fill();
      if (zoom >= 6.4 || ["London", "Edinburgh", "Cardiff", "Dublin", "Belfast", "Newquay"].includes(place.name)) {
        ctx.fillText(place.name, point.px + 5, point.py - 4);
      }
    }

    for (const pin of visiblePins) {
      const point = project(pin.lat, pin.lon, width, height);
      const category = PIN_CATEGORIES.find((item) => item.id === pin.category);
      ctx.beginPath();
      ctx.fillStyle = category?.colour ?? accent;
      ctx.arc(point.px, point.py, pin.id === selectedId ? 9 : 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#000";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = "#111";
      ctx.font = "bold 10px IBM Plex Sans, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(category?.glyph ?? "?", point.px, point.py + 3);
      ctx.textAlign = "left";
    }

    if (measure.length) {
      ctx.strokeStyle = accent;
      ctx.fillStyle = accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      measure.forEach((point, index) => {
        const drawn = project(point.lat, point.lon, width, height);
        if (index === 0) ctx.moveTo(drawn.px, drawn.py);
        else ctx.lineTo(drawn.px, drawn.py);
        ctx.fillRect(drawn.px - 3, drawn.py - 3, 6, 6);
      });
      ctx.stroke();
    }
  }

  function drawTiles(ctx: CanvasRenderingContext2D, width: number, height: number, zoom: number) {
    const z = Math.max(8, Math.min(14, Math.round(zoom)));
    const northWest = unproject(0, 0, width, height);
    const southEast = unproject(width, height, width, height);
    const x0 = lonToTileX(northWest.lon, z);
    const x1 = lonToTileX(southEast.lon, z);
    const y0 = latToTileY(northWest.lat, z);
    const y1 = latToTileY(southEast.lat, z);
    for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) {
      for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) {
        const key = `${source}/${z}/${x}/${y}`;
        const image = tileImages.current.get(key);
        const n = 2 ** z;
        const lon0 = (x / n) * 360 - 180;
        const lon1 = ((x + 1) / n) * 360 - 180;
        const lat0 = (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / n))) * 180) / Math.PI;
        const lat1 = (Math.atan(Math.sinh(Math.PI * (1 - (2 * (y + 1)) / n))) * 180) / Math.PI;
        const a = project(lat0, lon0, width, height);
        const b = project(lat1, lon1, width, height);
        if (image?.complete) ctx.drawImage(image, a.px, a.py, b.px - a.px, b.py - a.py);
        else if (!tileImages.current.has(key)) {
          tileImages.current.set(key, new Image());
          cachedTile(source, z, x, y).then((url) => {
            if (!url || !url.startsWith("blob:")) return;
            const next = new Image();
            next.onload = () => {
              tileImages.current.set(key, next);
              draw();
            };
            next.src = url;
          });
        }
      }
    }
  }

  useEffect(() => {
    draw();
    const onResize = () => draw();
    window.addEventListener("resize", onResize);
    const canvas = canvasRef.current;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const factor = event.deltaY < 0 ? 1.15 : 1 / 1.15;
      view.current.scale = Math.max(8000, Math.min(180000, view.current.scale * factor));
      drawRef.current();
    };
    canvas?.addEventListener("wheel", onWheel, { passive: false });
    const themeWatch = new MutationObserver(() => drawRef.current());
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      window.removeEventListener("resize", onResize);
      canvas?.removeEventListener("wheel", onWheel);
      themeWatch.disconnect();
    };
    // draw reads current state; redraw when pins, filters, or measure change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bundle, visiblePins, selectedId, measure, source]);

  useEffect(() => {
    if (!draft) return;
    setSheetOpen(true);
  }, [draft]);

  useEffect(() => {
    if (!draft || !sheetOpen) return;
    const frame = window.requestAnimationFrame(() => {
      const sheet = editorRef.current?.closest(".map-side");
      const actions = editorRef.current?.querySelector(".toolbar");
      if (sheet instanceof HTMLElement && actions instanceof HTMLElement && window.innerWidth < 960) {
        const sheetBox = sheet.getBoundingClientRect();
        const actionBox = actions.getBoundingClientRect();
        if (actionBox.bottom > sheetBox.bottom - 12) {
          sheet.scrollTop += actionBox.bottom - sheetBox.bottom + 20;
        }
        return;
      }
      editorRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [draft, sheetOpen]);

  function clampScale(scale: number) {
    return Math.max(8000, Math.min(180000, scale));
  }

  function zoomBy(factor: number) {
    view.current.scale = clampScale(view.current.scale * factor);
    draw();
  }

  function pointerDistance() {
    const points = [...pointers.current.values()];
    if (points.length < 2) return 0;
    return Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
  }

  function pointerPos(event: PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    return { px: event.clientX - rect.left, py: event.clientY - rect.top, width: rect.width, height: rect.height };
  }

  function hitPin(lat: number, lon: number) {
    return visiblePins.find((pin) => haversineKm(pin, { lat, lon }) < 8 / Math.max(1, view.current.scale / 400));
  }

  async function persist(next: TacticalPin[]) {
    setPins(next);
    await savePins(next);
  }

  function openDraft(lat: number, lon: number, existing?: TacticalPin) {
    const now = new Date().toISOString();
    setDraft(
      existing ?? {
        id: `pin-${Date.now()}`,
        title: "",
        category: "water",
        notes: "",
        status: "Unverified",
        lat,
        lon,
        grid: gridLabel(lat, lon),
        createdAt: now,
        updatedAt: now,
      },
    );
  }

  function jumpTo(name: string) {
    const place = bundle?.places.find((item) => item.name.toLowerCase() === name.trim().toLowerCase());
    const profile = REGIONS.find((item) => item.label.toLowerCase() === name.trim().toLowerCase() || item.id === name);
    if (place) {
      view.current = { x: mercatorX(place.lon), y: mercatorY(place.lat), scale: 70000 };
      setCursor({ lat: place.lat, lon: place.lon });
    } else if (profile) {
      view.current = { x: mercatorX(profile.mapFocus.lon), y: mercatorY(profile.mapFocus.lat), scale: profile.id === "all" ? 16000 : profile.mapFocus.zoom * 2800 };
    }
    draw();
  }

  const measureText =
    measure.length === 2
      ? (() => {
          const km = haversineKm(measure[0], measure[1]);
          return `${km.toFixed(2)} km · ${(km * 0.621371).toFixed(2)} miles · bearing ${bearingDeg(measure[0], measure[1]).toFixed(0)}° · about ${walkingTime(km)} on foot at 4 km/h`;
        })()
      : measure.length === 1
        ? "Click the second point."
        : "Click two points to measure distance, bearing, and walking time.";

  return (
    <div className="tactical-map">
      <p className="kicker">Offline tactical map</p>
      <h1>UK & Ireland Tactical Map</h1>
      <p className="lede">
        Bundled coastline, borders, towns, roads, rivers, and parks. No network is required. Drop pins for water, food, trade, shelter, medicine, danger, caches, and comms. Optional local tiles can be cached while you are online.
      </p>
      <div className="map-toolbar">
        <label>
          Jump to
          <input list="map-places" value={jump} onChange={(event) => setJump(event.target.value)} placeholder="Town or region" />
          <datalist id="map-places">
            {REGIONS.map((item) => <option key={item.id} value={item.label} />)}
            {bundle?.places.map((place) => <option key={place.name} value={place.name} />)}
          </datalist>
        </label>
        <button className="ghost-btn" onClick={() => jumpTo(jump || "All UK & Ireland")}>Go</button>
        <div className="map-modes">
          <button className={mode === "pan" ? "solid-btn" : "ghost-btn"} onClick={() => setMode("pan")}>Pan</button>
          <button className={mode === "pin" ? "solid-btn" : "ghost-btn"} onClick={() => setMode("pin")}>Drop pin</button>
          <button className={mode === "measure" ? "solid-btn" : "ghost-btn"} onClick={() => { setMode("measure"); setMeasure([]); }}>Measure</button>
        </div>
        <span className="map-hint">Drag to pan. Pinch or use + and − to zoom. Drop pin, then tap the map.</span>
      </div>
      <div className="map-layout">
        <div className="map-stage" ref={wrapRef}>
          <div className="map-readout mono">
            {cursor ? `${formatCoord(cursor.lat, cursor.lon)} · ${gridLabel(cursor.lat, cursor.lon)}` : "Move across the map for latitude, longitude, and grid reference."}
            <br />
            {measureText}
          </div>
          <div className="map-zoom">
            <button className="solid-btn" type="button" aria-label="Zoom in" onClick={() => zoomBy(1.25)}>+</button>
            <button className="ghost-btn" type="button" aria-label="Zoom out" onClick={() => zoomBy(1 / 1.25)}>−</button>
          </div>
          <canvas
            ref={canvasRef}
            onPointerDown={(event) => {
              try {
                event.currentTarget.setPointerCapture(event.pointerId);
              } catch {
                // A pointer can end before capture is available. Pan and pin still use the event stream.
              }
              pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
              if (pointers.current.size === 2) {
                pinch.current = { distance: pointerDistance(), scale: view.current.scale };
                if (drag.current) drag.current.moved = true;
                return;
              }
              drag.current = { x: event.clientX, y: event.clientY, moved: false };
            }}
            onPointerMove={(event) => {
              const pos = pointerPos(event);
              const point = unproject(pos.px, pos.py, pos.width, pos.height);
              setCursor(point);
              if (pointers.current.has(event.pointerId)) {
                pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
              }
              if (pointers.current.size >= 2 && pinch.current) {
                const distance = pointerDistance();
                if (pinch.current.distance > 0 && distance > 0) {
                  view.current.scale = clampScale(pinch.current.scale * (distance / pinch.current.distance));
                  draw();
                }
                if (drag.current) drag.current.moved = true;
                return;
              }
              if (!drag.current) return;
              const dx = event.clientX - drag.current.x;
              const dy = event.clientY - drag.current.y;
              if (Math.hypot(dx, dy) > 8) drag.current.moved = true;
              if (drag.current.moved) {
                view.current.x -= dx / view.current.scale;
                view.current.y -= dy / view.current.scale;
                drag.current.x = event.clientX;
                drag.current.y = event.clientY;
                draw();
              }
            }}
            onPointerUp={(event) => {
              pointers.current.delete(event.pointerId);
              if (pointers.current.size < 2) pinch.current = null;
              const pos = pointerPos(event);
              const point = unproject(pos.px, pos.py, pos.width, pos.height);
              const moved = drag.current?.moved;
              drag.current = null;
              if (moved || pointers.current.size > 0) return;
              const existing = hitPin(point.lat, point.lon);
              if (existing) {
                setSelectedId(existing.id);
                openDraft(existing.lat, existing.lon, existing);
                return;
              }
              if (mode === "pin") openDraft(point.lat, point.lon);
              if (mode === "measure") setMeasure((current) => (current.length >= 2 ? [point] : [...current, point]));
            }}
            onPointerCancel={(event) => {
              pointers.current.delete(event.pointerId);
              if (pointers.current.size < 2) pinch.current = null;
              drag.current = null;
            }}
          />
        </div>
        <button className="ghost-btn map-sheet-toggle" type="button" onClick={() => setSheetOpen((open) => !open)}>
          {sheetOpen ? "Hide pins and filters" : "Pins, filters, and pin list"}
        </button>
        <aside className={`map-side panel ${sheetOpen ? "open" : ""}`}>
          <div className="map-sheet-head">
            <strong>Pins and filters</strong>
            <button className="ghost-btn" type="button" onClick={() => setSheetOpen(false)}>Close</button>
          </div>
          {draft && (
            <section className="pin-editor" ref={editorRef}>
              <h2>{pins.some((pin) => pin.id === draft.id) ? "Edit pin" : "New pin"}</h2>
              <p className="mono">{formatCoord(draft.lat, draft.lon)} · {draft.grid}</p>
              <label>Title<input value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></label>
              <label>Category
                <select value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value as PinCategory })}>
                  {PIN_CATEGORIES.map((category) => <option key={category.id} value={category.id}>{category.label}</option>)}
                </select>
              </label>
              <label>Status
                <select value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value as PinStatus })}>
                  {STATUSES.map((status) => <option key={status}>{status}</option>)}
                </select>
              </label>
              <label>Field notes<textarea value={draft.notes} onChange={(event) => setDraft({ ...draft, notes: event.target.value })} /></label>
              <div className="toolbar">
                <button
                  className="solid-btn"
                  onClick={() => {
                    const next = { ...draft, title: draft.title.trim() || "Untitled pin", updatedAt: new Date().toISOString(), grid: gridLabel(draft.lat, draft.lon) };
                    persist([...pins.filter((pin) => pin.id !== next.id), next]);
                    setSelectedId(next.id);
                    setDraft(null);
                  }}
                >
                  Save pin
                </button>
                <button className="ghost-btn" onClick={() => { persist(pins.filter((pin) => pin.id !== draft.id)); setDraft(null); }}>Delete pin</button>
                <button className="ghost-btn" onClick={() => setDraft(null)}>Close</button>
              </div>
            </section>
          )}
          <h2>Pins</h2>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pin titles and notes" />
          <div className="pin-filters">
            {PIN_CATEGORIES.map((category) => (
              <button
                key={category.id}
                className={filters.includes(category.id) ? "solid-btn" : "ghost-btn"}
                onClick={() => setFilters((current) => current.includes(category.id) ? current.filter((id) => id !== category.id) : [...current, category.id])}
              >
                {category.glyph} {category.label}
              </button>
            ))}
          </div>
          <ul className="pin-list">
            {visiblePins.map((pin) => (
              <li key={pin.id}>
                <button
                  className="ghost-btn"
                  onClick={() => {
                    setSelectedId(pin.id);
                    view.current = { x: mercatorX(pin.lon), y: mercatorY(pin.lat), scale: 80000 };
                    draw();
                    openDraft(pin.lat, pin.lon, pin);
                  }}
                >
                  {PIN_CATEGORIES.find((item) => item.id === pin.category)?.glyph} {pin.title || "Untitled pin"}
                </button>
              </li>
            ))}
          </ul>
          <div className="toolbar">
            <button className="ghost-btn" onClick={() => persist([...pins.filter((pin) => !pin.demo), ...demoPins(gridLabel)])}>Load example pins</button>
            <button className="ghost-btn" onClick={() => persist(pins.filter((pin) => !pin.demo))}>Clear demo pins</button>
            <button className="solid-btn" onClick={() => download("survival-db-pins.json", JSON.stringify(pinExport(pins, false), null, 2))}>Export all pins</button>
            <button className="ghost-btn" onClick={() => download("survival-db-shareable-pins.json", JSON.stringify(pinExport(pins, true), null, 2))}>Export shareable pins</button>
            <label className="ghost-btn">
              Import pins
              <input
                type="file"
                accept="application/json"
                hidden
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (!file) return;
                  file.text().then((text) => {
                    const parsed = JSON.parse(text) as { pins?: TacticalPin[] };
                    if (!parsed.pins) return;
                    persist([...pins.filter((pin) => !parsed.pins?.some((item) => item.id === pin.id)), ...parsed.pins]);
                  });
                }}
              />
            </label>
          </div>
          <p className="disclaimer">Shareable export leaves out supply caches and demo pins. Keep cache locations on this device unless you mean to share them.</p>
        </aside>
      </div>

      <section className="panel">
        <h2>Download high-detail local tiles</h2>
        <p>While online, cache OpenStreetMap or OpenTopoMap tiles for a town and radius. Offline, the bundled vector map stays available, and cached tiles appear when you zoom in.</p>
        <div className="map-toolbar">
          <label>Town
            <input list="map-places" value={tileTown} onChange={(event) => setTileTown(event.target.value)} />
          </label>
          <label>Radius
            <select value={radius} onChange={(event) => setRadius(Number(event.target.value))}>
              <option value={5}>5 km</option>
              <option value={15}>15 km</option>
              <option value={30}>30 km</option>
            </select>
          </label>
          <label>Source
            <select value={source} onChange={(event) => setSource(event.target.value as TileSource)}>
              <option value="osm">OpenStreetMap</option>
              <option value="opentopo">OpenTopoMap</option>
            </select>
          </label>
          <button
            className="solid-btn"
            disabled={!online}
            onClick={async () => {
              const place = bundle?.places.find((item) => item.name.toLowerCase() === tileTown.trim().toLowerCase());
              const centre = place ?? cursor;
              if (!centre) {
                setTileMessage("Choose a bundled town, or click the map first.");
                return;
              }
              const maxZ = radius <= 5 ? 14 : radius <= 15 ? 13 : 12;
              const tiles = tilesForRadius(centre.lat, centre.lon, radius, 10, maxZ).slice(0, 450);
              setTileMessage(`Caching ${tiles.length} tiles…`);
              try {
                await downloadTiles(source, tiles, (done, total) => {
                  setTileMessage(`Cached ${done} of ${total} tiles.`);
                  if (done === total || done % 8 === 0) cacheStats().then(setStats);
                });
                tileImages.current.clear();
                setStats(await cacheStats());
                setTileMessage(`Cached ${tiles.length} tiles for ${place?.name ?? "the selected point"}.`);
                draw();
              } catch {
                setTileMessage("Tile download failed. The bundled vector map is still available.");
              }
            }}
          >
            Download tiles
          </button>
          <button className="ghost-btn" onClick={async () => { await clearTileCache(); tileImages.current.clear(); setStats(await cacheStats()); setTileMessage("Tile cache cleared."); draw(); }}>Clear cache</button>
        </div>
        <p className="mono">{stats.count} tiles · {(stats.bytes / (1024 * 1024)).toFixed(2)} MB cached · {online ? "Online" : "Offline"}</p>
        {tileMessage && <p>{tileMessage}</p>}
        <p className="disclaimer">Map data: {bundle?.source ?? "Loading bundled map…"} Tiles © OpenStreetMap contributors, and © OpenTopoMap when that source is selected. Use the download only for a local area you need offline.</p>
      </section>
    </div>
  );
}
