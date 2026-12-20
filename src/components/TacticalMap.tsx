import { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { bearingDeg, formatCoord, gridLabel, haversineKm, walkingTime, type LatLon } from "../lib/geo";
import { createOfflineLayer } from "../lib/offlineLayer";
import {
  PIN_CATEGORIES,
  demoPins,
  loadPins,
  parseImportedPins,
  pinExport,
  savePins,
  type PinCategory,
  type PinStatus,
  type TacticalPin,
} from "../lib/pins";
import { REGIONS, type RegionId } from "../lib/region";
import { assetUrl } from "../lib/assetUrl";
import {
  MAP_STYLES,
  OFFLINE_AREAS,
  cacheStats,
  clearTileCache,
  downloadTiles,
  estimatePackMb,
  exportTilePack,
  importTilePack,
  listCachedRegions,
  saveCachedRegion,
  tilesForBounds,
  tilesForRadius,
  type MapStyle,
} from "../lib/tiles";

interface MapPlace {
  name: string;
  lat: number;
  lon: number;
}

type ToolMode = "pan" | "pin" | "measure";
type DetailPreset = "contours" | "footpaths";

const STATUSES: PinStatus[] = ["Verified", "Unverified", "Seasonal", "Avoid"];

function download(filename: string, content: Blob | string, type = "application/json") {
  const blob = typeof content === "string" ? new Blob([content], { type }) : content;
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function pinIcon(pin: TacticalPin, selected: boolean) {
  const category = PIN_CATEGORIES.find((item) => item.id === pin.category);
  return L.divIcon({
    className: `pin-marker${selected ? " selected" : ""}`,
    html: `<span style="background:${category?.colour ?? "#d7b15a"}">${category?.glyph ?? "?"}</span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

export function TacticalMap({ region }: { region: RegionId }) {
  const mapNode = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.GridLayer | null>(null);
  const markerLayer = useRef<L.LayerGroup | null>(null);
  const measureLayer = useRef<L.LayerGroup | null>(null);
  const coverageLayer = useRef<L.LayerGroup | null>(null);
  const editorRef = useRef<HTMLElement>(null);
  const modeRef = useRef<ToolMode>("pan");
  const [places, setPlaces] = useState<MapPlace[]>([]);
  const [pins, setPins] = useState<TacticalPin[]>([]);
  const [mode, setMode] = useState<ToolMode>("pan");
  const [style, setStyle] = useState<MapStyle>("topo");
  const [trueColour, setTrueColour] = useState(true);
  const [filters, setFilters] = useState<PinCategory[]>([]);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [cursor, setCursor] = useState<LatLon | null>(null);
  const [measure, setMeasure] = useState<LatLon[]>([]);
  const [draft, setDraft] = useState<TacticalPin | null>(null);
  const [jump, setJump] = useState("");
  const [area, setArea] = useState("Current map view");
  const [areaQuery, setAreaQuery] = useState("");
  const [radius, setRadius] = useState(15);
  const [detail, setDetail] = useState<DetailPreset>("contours");
  const [packStyle, setPackStyle] = useState<MapStyle>("topo");
  const [tileMessage, setTileMessage] = useState("");
  const [pinImportMessage, setPinImportMessage] = useState("");
  const [progress, setProgress] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const [stats, setStats] = useState({ count: 0, bytes: 0 });
  const [regions, setRegions] = useState<Awaited<ReturnType<typeof listCachedRegions>>>([]);
  const [showCoverage, setShowCoverage] = useState(false);
  const [online, setOnline] = useState(navigator.onLine);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [layersOpen, setLayersOpen] = useState(false);
  const [coordsOpen, setCoordsOpen] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const measureRef = useRef<LatLon[]>([]);
  const [viewBounds, setViewBounds] = useState<{ west: number; south: number; east: number; north: number } | null>(null);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  useEffect(() => {
    measureRef.current = measure;
  }, [measure]);

  const visiblePins = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pins.filter((pin) => {
      if (filters.length && !filters.includes(pin.category)) return false;
      if (!q) return true;
      return `${pin.title} ${pin.notes} ${pin.category}`.toLowerCase().includes(q);
    });
  }, [pins, filters, query]);

  const detailRange = detail === "footpaths" ? { minZ: 9, maxZ: 15 } : { minZ: 9, maxZ: 13 };
  const areaChoices = useMemo(() => {
    const seen = new Set(OFFLINE_AREAS.map((place) => place.name));
    return [...OFFLINE_AREAS, ...places.filter((place) => !seen.has(place.name))];
  }, [places]);

  const plannedTiles = useMemo(() => {
    if (area === "Current map view" && viewBounds) {
      return tilesForBounds(viewBounds.west, viewBounds.south, viewBounds.east, viewBounds.north, detailRange.minZ, detailRange.maxZ);
    }
    const place = areaChoices.find((item) => item.name === area) ?? OFFLINE_AREAS[0];
    return tilesForRadius(place.lat, place.lon, radius, detailRange.minZ, detailRange.maxZ);
  }, [area, areaChoices, radius, detailRange.minZ, detailRange.maxZ, viewBounds]);

  useEffect(() => {
    fetch(assetUrl("/map/uk-ireland.json"))
      .then((response) => response.json())
      .then((data: { places?: MapPlace[] }) => setPlaces(data.places ?? []))
      .catch(() => setPlaces([]));
    loadPins().then(setPins);
    cacheStats().then(setStats);
    listCachedRegions().then(setRegions);
    const onNet = () => setOnline(navigator.onLine);
    window.addEventListener("online", onNet);
    window.addEventListener("offline", onNet);
    return () => {
      window.removeEventListener("online", onNet);
      window.removeEventListener("offline", onNet);
    };
  }, []);

  useEffect(() => {
    if (!mapNode.current || mapRef.current) return;
    const profile = REGIONS.find((item) => item.id === region) ?? REGIONS[0];
    const map = L.map(mapNode.current, {
      minZoom: 5,
      maxZoom: 16,
      zoomControl: false,
      attributionControl: true,
    }).setView([profile.mapFocus.lat, profile.mapFocus.lon], profile.id === "all" ? 6 : profile.mapFocus.zoom);
    L.control.zoom({ position: "bottomright" }).addTo(map);
    const layer = createOfflineLayer("topo").addTo(map);
    const markers = L.layerGroup().addTo(map);
    const lines = L.layerGroup().addTo(map);
    const coverage = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerRef.current = layer;
    markerLayer.current = markers;
    measureLayer.current = lines;
    coverageLayer.current = coverage;

    map.on("mousemove", (event: L.LeafletMouseEvent) => {
      setCursor({ lat: event.latlng.lat, lon: event.latlng.lng });
    });
    const rememberBounds = () => {
      const bounds = map.getBounds();
      setViewBounds({ west: bounds.getWest(), south: bounds.getSouth(), east: bounds.getEast(), north: bounds.getNorth() });
    };
    map.on("moveend", () => {
      rememberBounds();
      const centre = map.getCenter();
      setCursor({ lat: centre.lat, lon: centre.lng });
    });
    rememberBounds();
    const start = map.getCenter();
    setCursor({ lat: start.lat, lon: start.lng });
    map.on("click", (event: L.LeafletMouseEvent) => {
      const point = { lat: event.latlng.lat, lon: event.latlng.lng };
      setCursor(point);
      if (modeRef.current === "pin") openDraft(point.lat, point.lon);
      if (modeRef.current === "measure") {
        setMeasure((current) => (current.length >= 2 ? [point] : [...current, point]));
      }
    });

    const resize = () => map.invalidateSize();
    window.addEventListener("resize", resize);
    const timer = window.setTimeout(resize, 80);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", resize);
      map.remove();
      mapRef.current = null;
    };
    // The map is created once. Region changes are handled below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const profile = REGIONS.find((item) => item.id === region) ?? REGIONS[0];
    map.setView([profile.mapFocus.lat, profile.mapFocus.lon], profile.id === "all" ? 6 : profile.mapFocus.zoom);
  }, [region]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (layerRef.current) map.removeLayer(layerRef.current);
    const layer = createOfflineLayer(style).addTo(map);
    layerRef.current = layer;
  }, [style]);

  useEffect(() => {
    const group = markerLayer.current;
    if (!group) return;
    group.clearLayers();
    for (const pin of visiblePins) {
      const marker = L.marker([pin.lat, pin.lon], { icon: pinIcon(pin, pin.id === selectedId), title: pin.title || "Untitled pin" });
      marker.on("click", (event) => {
        L.DomEvent.stopPropagation(event);
        setSelectedId(pin.id);
        openDraft(pin.lat, pin.lon, pin);
      });
      marker.addTo(group);
    }
  }, [visiblePins, selectedId]);

  useEffect(() => {
    const group = measureLayer.current;
    if (!group) return;
    group.clearLayers();
    if (!measure.length) return;
    const latlngs = measure.map((point) => [point.lat, point.lon] as [number, number]);
    L.polyline(latlngs, { color: "#d7b15a", weight: 3 }).addTo(group);
    for (const point of measure) L.circleMarker([point.lat, point.lon], { radius: 5, color: "#d7b15a" }).addTo(group);
  }, [measure]);

  useEffect(() => {
    const group = coverageLayer.current;
    if (!group) return;
    group.clearLayers();
    if (!showCoverage) return;
    for (const item of regions) {
      L.rectangle([[item.south, item.west], [item.north, item.east]], {
        color: "#d7b15a",
        weight: 1,
        fillOpacity: 0.08,
      }).bindTooltip(`${item.label} · Z${item.minZ}–${item.maxZ}`).addTo(group);
    }
  }, [regions, showCoverage]);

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
        if (actionBox.bottom > sheetBox.bottom - 12) sheet.scrollTop += actionBox.bottom - sheetBox.bottom + 20;
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [draft, sheetOpen]);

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
    const map = mapRef.current;
    if (!map) return;
    const needle = name.trim().toLowerCase();
    if (!needle) return;
    const placesToSearch = [...OFFLINE_AREAS, ...places];
    const place = placesToSearch.find((item) => item.name.toLowerCase() === needle)
      ?? placesToSearch.find((item) => item.name.toLowerCase().includes(needle));
    const profile = REGIONS.find((item) => item.label.toLowerCase() === needle || item.id === needle)
      ?? REGIONS.find((item) => item.label.toLowerCase().includes(needle));
    if (place) {
      map.setView([place.lat, place.lon], 13);
      setCursor({ lat: place.lat, lon: place.lon });
    } else if (profile) {
      map.setView([profile.mapFocus.lat, profile.mapFocus.lon], profile.id === "all" ? 6 : profile.mapFocus.zoom);
    }
  }

  function openTerrainPack() {
    setLayersOpen(false);
    setSheetOpen(false);
    document.getElementById("terrain-pack")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const mobileMeasure =
    measure.length === 2
      ? `${haversineKm(measure[0], measure[1]).toFixed(2)} km · ${bearingDeg(measure[0], measure[1]).toFixed(0)}°`
      : measure.length === 1
        ? "Tap the second point"
        : "Tap two points";

  const measureText =
    measure.length === 2
      ? (() => {
          const km = haversineKm(measure[0], measure[1]);
          return `${km.toFixed(2)} km · ${(km * 0.621371).toFixed(2)} miles · bearing ${bearingDeg(measure[0], measure[1]).toFixed(0)}° · about ${walkingTime(km)} on foot at 4 km/h`;
        })()
      : measure.length === 1
        ? "Tap the second point."
        : "Tap two points to measure distance, bearing, and walking time.";

  return (
    <div className="tactical-map">
      <p className="kicker">Offline all-terrain map</p>
      <h1>UK & Ireland Tactical Map</h1>
      <p className="lede">
        Topographic terrain, roads, footpaths, and contours for Britain and Ireland. A bundled overview works offline. Download a local terrain pack for street, lane, and footpath detail.
      </p>
      <div className="map-toolbar map-jump">
        <label>
          Jump to
          <input list="map-places" value={jump} onChange={(event) => setJump(event.target.value)} placeholder="Town or region" />
          <datalist id="map-places">
            {REGIONS.map((item) => <option key={item.id} value={item.label} />)}
            {OFFLINE_AREAS.map((place) => <option key={place.name} value={place.name} />)}
            {places.map((place) => <option key={place.name} value={place.name} />)}
          </datalist>
        </label>
        <button className="ghost-btn" onClick={() => jumpTo(jump || "All UK & Ireland")}>Go</button>
        <div className="map-modes">
          <button className={mode === "pan" ? "solid-btn" : "ghost-btn"} onClick={() => setMode("pan")}>Pan</button>
          <button className={mode === "pin" ? "solid-btn" : "ghost-btn"} onClick={() => setMode("pin")}>Drop pin</button>
          <button className={mode === "measure" ? "solid-btn" : "ghost-btn"} onClick={() => { setMode("measure"); setMeasure([]); }}>Measure</button>
        </div>
        <button className="solid-btn" type="button" onClick={() => document.getElementById("terrain-pack")?.scrollIntoView({ behavior: "smooth", block: "start" })}>
          Download Offline Terrain Pack
        </button>
      </div>
      <div className="map-style-switch" role="group" aria-label="Map style">
        {MAP_STYLES.map((item) => (
          <button key={item.id} className={style === item.id ? "solid-btn" : "ghost-btn"} onClick={() => { setStyle(item.id); setPackStyle(item.id); }}>
            <span className="style-full">{item.label}</span>
            <span className="style-short">{item.short}</span>
          </button>
        ))}
        <button className={trueColour ? "solid-btn" : "ghost-btn"} onClick={() => setTrueColour((value) => !value)}>
          <span className="style-full">{trueColour ? "True Colour Map" : "Night Filter"}</span>
          <span className="style-short">{trueColour ? "Colour" : "Night"}</span>
        </button>
      </div>
      <p className="map-hint">Drag to pan. Pinch or use + and − to zoom from the whole of Britain and Ireland down to streets, lanes, and footpaths. Drop pin, then tap the map.</p>
      <div className="map-layout">
        <div className={`map-stage ${trueColour ? "true-colour" : "dim-map"}`}>
          <div className={`map-readout mono ${cursor || measure.length ? "" : "idle"}`}>
            {cursor ? `${formatCoord(cursor.lat, cursor.lon)} · ${gridLabel(cursor.lat, cursor.lon)}` : "Move across the map for latitude, longitude, and grid reference."}
            <br />
            {measureText}
          </div>
          <div ref={mapNode} className="leaflet-map" />
          <div className="map-mobile-ui">
            <form
              className="map-search-pill"
              onSubmit={(event) => {
                event.preventDefault();
                jumpTo(jump);
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="6" />
                <path d="m16 16 4 4" />
              </svg>
              <input
                list="map-places-mobile"
                value={jump}
                onChange={(event) => setJump(event.target.value)}
                placeholder="Search UK & Ireland place..."
                aria-label="Search UK and Ireland place"
              />
              <datalist id="map-places-mobile">
                {REGIONS.map((item) => <option key={item.id} value={item.label} />)}
                {OFFLINE_AREAS.map((place) => <option key={place.name} value={place.name} />)}
                {places.map((place) => <option key={place.name} value={place.name} />)}
              </datalist>
              {jump && (
                <button type="button" className="map-search-clear" onClick={() => setJump("")}>Clear</button>
              )}
              <button type="submit">Go</button>
            </form>
            {mode === "pin" && (
              <div className="map-mode-pill">
                <span>Tap map to drop pin</span>
                <button type="button" onClick={() => setMode("pan")}>Done</button>
              </div>
            )}
            {mode === "measure" && (
              <div className="map-mode-pill">
                <span>{mobileMeasure}</span>
                <button type="button" onClick={() => setMeasure([])}>Clear</button>
                <button type="button" onClick={() => { setMode("pan"); setMeasure([]); }}>Done</button>
              </div>
            )}
            <div className="map-fab-stack">
              <button
                type="button"
                className={layersOpen ? "active" : ""}
                aria-label="Map layers"
                title="Map layers"
                aria-expanded={layersOpen}
                onClick={() => setLayersOpen((open) => !open)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="m12 4 8 4-8 4-8-4 8-4Z" />
                  <path d="m4 12 8 4 8-4" />
                  <path d="m4 16 8 4 8-4" />
                </svg>
              </button>
              <button
                type="button"
                className={mode === "pin" ? "active" : ""}
                aria-label="Drop pin"
                title="Drop pin"
                aria-pressed={mode === "pin"}
                onClick={() => setMode((current) => (current === "pin" ? "pan" : "pin"))}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
                  <circle cx="12" cy="11" r="2" />
                </svg>
              </button>
              <button
                type="button"
                className={mode === "measure" ? "active" : ""}
                aria-label="Measure"
                title="Measure"
                aria-pressed={mode === "measure"}
                onClick={() => {
                  setMode((current) => (current === "measure" ? "pan" : "measure"));
                  setMeasure([]);
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M4 16 16 4l4 4L8 20H4v-4Z" />
                  <path d="m14 6 2 2" />
                  <path d="m11 9 2 2" />
                  <path d="m8 12 2 2" />
                </svg>
              </button>
              <button type="button" aria-label="Zoom in" title="Zoom in" onClick={() => mapRef.current?.zoomIn()}>+</button>
              <button type="button" aria-label="Zoom out" title="Zoom out" onClick={() => mapRef.current?.zoomOut()}>−</button>
            </div>
            {layersOpen && (
              <div className="map-layers-card" role="dialog" aria-label="Map layers">
                <strong>Map layers</strong>
                <div className="map-layers-styles">
                  {MAP_STYLES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={style === item.id ? "active" : ""}
                      onClick={() => { setStyle(item.id); setPackStyle(item.id); }}
                    >
                      {item.short}
                    </button>
                  ))}
                </div>
                <button type="button" className="map-layers-colour" onClick={() => setTrueColour((value) => !value)}>
                  {trueColour ? "Colour" : "Tactical Mono"}
                </button>
                <button type="button" className="map-layers-pack" onClick={openTerrainPack}>Offline Terrain Pack</button>
              </div>
            )}
            <button
              type="button"
              className="map-coord-pill"
              onClick={() => setCoordsOpen((open) => !open)}
              aria-expanded={coordsOpen}
            >
              {cursor
                ? coordsOpen
                  ? `${formatCoord(cursor.lat, cursor.lon)} · ${gridLabel(cursor.lat, cursor.lon)}`
                  : gridLabel(cursor.lat, cursor.lon)
                : "OS grid"}
            </button>
            <button className="map-sheet-handle" type="button" onClick={() => setSheetOpen((open) => !open)}>
              — Pins & Offline Map —
            </button>
          </div>
        </div>
        <button className="ghost-btn map-sheet-toggle" type="button" onClick={() => setSheetOpen((open) => !open)}>
          {sheetOpen ? "Hide pins, filters, and terrain pack" : "Pins, filters, and terrain pack"}
        </button>
        <aside className={`map-side panel ${sheetOpen ? "open" : ""}`}>
          <div className="map-sheet-head">
            <strong>Pins, filters, and terrain pack</strong>
            <button className="ghost-btn" type="button" onClick={() => setSheetOpen(false)}>Close</button>
          </div>
          <button
            className="solid-btn"
            type="button"
            onClick={() => {
              setSheetOpen(false);
              document.getElementById("terrain-pack")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            Open offline terrain pack
          </button>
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
                    mapRef.current?.setView([pin.lat, pin.lon], 14);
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
                    try {
                      const parsed = parseImportedPins(JSON.parse(text));
                      if (parsed.error) {
                        setPinImportMessage(parsed.error);
                        return;
                      }
                      persist([...pins.filter((pin) => !parsed.pins.some((item) => item.id === pin.id)), ...parsed.pins]);
                      setPinImportMessage(
                        parsed.skipped
                          ? `Imported ${parsed.pins.length} pins. Skipped ${parsed.skipped} rows with bad coordinates, categories, or text.`
                          : `Imported ${parsed.pins.length} pins.`,
                      );
                    } catch {
                      setPinImportMessage("Could not read that pin file.");
                    }
                  });
                }}
              />
            </label>
          </div>
          {pinImportMessage && <p>{pinImportMessage}</p>}
          <p className="disclaimer">Shareable export leaves out supply caches and demo pins. Keep cache locations on this device unless you mean to share them.</p>
        </aside>
      </div>

      <section className="panel" id="terrain-pack">
        <h2>Download Offline Terrain Pack</h2>
        <p>While online, save high-detail terrain, roads, and footpaths for an area onto this device. Offline, the bundled UK and Ireland overview still draws, and cached tiles fill in streets and contours. Missing close-up tiles are magnified from the nearest cached terrain tile.</p>
        <div className="map-toolbar map-pack-toolbar">
          <label>Find a town
            <input
              list="terrain-areas"
              value={areaQuery}
              onChange={(event) => {
                const value = event.target.value;
                setAreaQuery(value);
                const match = areaChoices.find((place) => place.name.toLowerCase() === value.trim().toLowerCase());
                if (match) setArea(match.name);
              }}
              placeholder="Search UK or Ireland town"
            />
            <datalist id="terrain-areas">
              {areaChoices.map((place) => <option key={place.name} value={place.name} />)}
            </datalist>
          </label>
          <label>Area
            <select
              value={area}
              onChange={(event) => {
                setArea(event.target.value);
                setAreaQuery(event.target.value === "Current map view" ? "" : event.target.value);
              }}
            >
              <option>Current map view</option>
              {areaChoices.map((place) => <option key={place.name}>{place.name}</option>)}
            </select>
          </label>
          <label>Radius
            <select value={radius} onChange={(event) => setRadius(Number(event.target.value))} disabled={area === "Current map view"}>
              <option value={5}>5 km</option>
              <option value={15}>15 km</option>
              <option value={30}>30 km</option>
              <option value={60}>60 km</option>
            </select>
          </label>
          <label>Detail
            <select value={detail} onChange={(event) => setDetail(event.target.value as DetailPreset)}>
              <option value="contours">Roads & contours Z9–Z13</option>
              <option value="footpaths">Full footpaths & streets Z9–Z15</option>
            </select>
          </label>
          <label>Map style
            <select value={packStyle} onChange={(event) => setPackStyle(event.target.value as MapStyle)}>
              {MAP_STYLES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
        </div>
        <p className="mono">{plannedTiles.length} tiles · about {estimatePackMb(plannedTiles.length).toFixed(1)} MB</p>
        {plannedTiles.length > 4000 && <p>This pack is large. A smaller radius or the roads and contours preset finishes sooner and uses less storage.</p>}
        <div className="progress" aria-hidden="true"><span style={{ width: `${Math.round(progress * 100)}%` }} /></div>
        <div className="toolbar">
          <button
            className="solid-btn"
            disabled={!online || downloading}
            onClick={async () => {
              const map = mapRef.current;
              let tiles = plannedTiles;
              let bounds = { west: 0, south: 0, east: 0, north: 0 };
              let label = area;
              if (area === "Current map view" && map) {
                const view = map.getBounds();
                bounds = { west: view.getWest(), south: view.getSouth(), east: view.getEast(), north: view.getNorth() };
                tiles = tilesForBounds(bounds.west, bounds.south, bounds.east, bounds.north, detailRange.minZ, detailRange.maxZ);
                label = "Current map view";
              } else {
                const place = areaChoices.find((item) => item.name === area) ?? OFFLINE_AREAS[0];
                const dLat = radius / 111;
                const dLon = radius / (111 * Math.max(0.2, Math.cos((place.lat * Math.PI) / 180)));
                bounds = { west: place.lon - dLon, south: place.lat - dLat, east: place.lon + dLon, north: place.lat + dLat };
                tiles = tilesForRadius(place.lat, place.lon, radius, detailRange.minZ, detailRange.maxZ);
              }
              const controller = new AbortController();
              abortRef.current = controller;
              setDownloading(true);
              setProgress(0);
              setTileMessage(`Caching ${tiles.length} tiles…`);
              try {
                const result = await downloadTiles(packStyle, tiles, (done, total) => {
                  setProgress(total ? done / total : 0);
                  setTileMessage(`Cached ${done} of ${total} tiles.`);
                  if (done === total || done % 12 === 0) cacheStats().then(setStats);
                }, controller.signal);
                await saveCachedRegion({
                  id: `${packStyle}-${label}-${Date.now()}`,
                  label,
                  style: packStyle,
                  ...bounds,
                  minZ: detailRange.minZ,
                  maxZ: detailRange.maxZ,
                });
                setRegions(await listCachedRegions());
                setStats(await cacheStats());
                layerRef.current?.redraw();
                setTileMessage(result.failed ? `Finished with ${result.failed} tiles unavailable. Cached terrain is still on this device.` : `Saved ${tiles.length} tiles for ${label}.`);
              } catch (error) {
                const reason = error instanceof Error ? error.message : "";
                setTileMessage(reason === "cancelled" ? "Download cancelled. Tiles already saved stay on this device." : "Tile download stopped. The bundled terrain map is still available.");
                setStats(await cacheStats());
              } finally {
                setDownloading(false);
                abortRef.current = null;
              }
            }}
          >
            Download terrain pack
          </button>
          <button className="ghost-btn" disabled={!downloading} onClick={() => abortRef.current?.abort()}>Cancel</button>
          <button className={showCoverage ? "solid-btn" : "ghost-btn"} onClick={() => setShowCoverage((value) => !value)}>
            {showCoverage ? "Hide offline coverage" : "Show offline coverage"}
          </button>
          <button
            className="ghost-btn"
            onClick={async () => {
              const pack = await exportTilePack();
              download("survival-db-terrain-pack.zip", pack, "application/zip");
              setTileMessage("Terrain pack exported.");
            }}
          >
            Export map pack
          </button>
          <label className="ghost-btn">
            Import map pack
            <input
              type="file"
              accept=".zip,application/zip"
              hidden
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                importTilePack(file).then(async ({ imported, rejected }) => {
                  setStats(await cacheStats());
                  setRegions(await listCachedRegions());
                  layerRef.current?.redraw();
                  setTileMessage(
                    rejected
                      ? `Imported ${imported} terrain ${imported === 1 ? "tile" : "tiles"}. Skipped ${rejected} ${rejected === 1 ? "file" : "files"} that failed the image checks.`
                      : `Imported ${imported} terrain ${imported === 1 ? "tile" : "tiles"}.`,
                  );
                }).catch(() => setTileMessage("Import failed. Use a Survival-DB terrain pack zip."));
              }}
            />
          </label>
          <button className="ghost-btn" onClick={async () => { await clearTileCache(); setStats(await cacheStats()); setRegions([]); layerRef.current?.redraw(); setTileMessage("Downloaded terrain cache cleared. The bundled overview remains."); }}>Clear downloaded tiles</button>
        </div>
        <p className="mono">{stats.count} tiles · {(stats.bytes / (1024 * 1024)).toFixed(2)} MB cached · {online ? "Online" : "Offline"}</p>
        {tileMessage && <p>{tileMessage}</p>}
        <p className="disclaimer">All-Terrain Topo uses OpenTopoMap, with Esri World Topographic Map if that source is busy. Roads & Streets uses OpenStreetMap, with Esri World Street Map if OpenStreetMap refuses the tile. Satellite uses Esri World Imagery. Overview tiles for zoom 5–8 are stored with the guide. Use downloaded packs for your own offline map.</p>
      </section>
    </div>
  );
}
