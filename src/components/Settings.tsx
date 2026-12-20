import { useEffect, useRef, useState } from "react";
import { readOfflineStorage } from "../lib/installPrompt";
import { REGIONS, type RegionId } from "../lib/region";
import type { ThemeMode } from "../lib/storage";
import {
  appBuildLabel,
  checkReachability,
  clearAppShellCaches,
  refreshServiceWorkers,
  reloadFresh,
} from "../lib/appUpdate";

const THEMES: Array<{ id: ThemeMode; title: string; detail: string; swatches: [string, string, string] }> = [
  { id: "tactical", title: "Tactical Dark", detail: "Low-glare field colours for night movement.", swatches: ["#10140f", "#d7b15a", "#e7efe3"] },
  { id: "daylight", title: "Daylight Field", detail: "High-contrast paper tones for bright sun.", swatches: ["#f4efe4", "#8a4b12", "#1c1812"] },
  { id: "night", title: "Red-Light Night Vision", detail: "Red on black, to protect dark adaptation.", swatches: ["#000000", "#ff5a4a", "#ff3b2f"] },
];

const OFFLINE_WARNING = "No internet connection detected — do not clear the offline cache right now, or you will lose access to the app until you are back online.";

export function SettingsPage({
  theme,
  region,
  onTheme,
  onRegion,
  onSaveToPhone,
}: {
  theme: ThemeMode;
  region: RegionId;
  onTheme: (theme: ThemeMode) => void;
  onRegion: (region: RegionId) => void;
  onSaveToPhone: () => void;
}) {
  const [online, setOnline] = useState(navigator.onLine);
  const [reachable, setReachable] = useState<boolean | null>(null);
  const [storageNote, setStorageNote] = useState("Checking offline storage…");
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const confirmRef = useRef<HTMLDivElement | null>(null);

  async function refreshStatus() {
    const live = await checkReachability();
    setOnline(navigator.onLine && live);
    setReachable(live);
    const snapshot = await readOfflineStorage();
    const size = snapshot.usageMb == null ? "cache size unknown" : `${snapshot.usageMb.toFixed(1)} MB stored`;
    const lock = snapshot.persisted == null ? "persistent storage status unknown" : snapshot.persisted ? "persistent storage granted" : "persistent storage not granted yet";
    setPersisted(snapshot.persisted);
    setStorageNote(`${snapshot.entries} cached items · ${size} · ${lock}`);
    return live;
  }

  useEffect(() => {
    refreshStatus().catch(() => setStatus("Could not read offline storage status."));
    navigator.serviceWorker?.ready.then(() => refreshStatus()).catch(() => undefined);
    const on = () => { refreshStatus().catch(() => undefined); };
    const off = () => {
      setOnline(false);
      setReachable(false);
    };
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  async function startUpdate() {
    setStatus("");
    const live = await refreshStatus();
    if (!live) {
      setConfirmOpen(false);
      return;
    }
    setConfirmOpen(true);
  }

  async function clearAndUpdate() {
    setBusy(true);
    setStatus("");
    try {
      const live = await checkReachability();
      if (!live) {
        setOnline(false);
        setReachable(false);
        setConfirmOpen(false);
        return;
      }
      await refreshServiceWorkers();
      await clearAppShellCaches();
      reloadFresh();
    } catch {
      setBusy(false);
      setStatus("The update could not finish. Your notes, pins, and checklists were left in place.");
    }
  }

  const blocked = reachable === false || !online;

  useEffect(() => {
    if (!confirmOpen || blocked) return;
    confirmRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [confirmOpen, blocked]);

  return (
    <div className="settings-page">
      <p className="kicker">Device and display</p>
      <h1>Settings</h1>
      <p className="lede">Theme, region, offline storage, and app updates for this phone or computer.</p>

      <section className="panel">
        <h2>Display colour</h2>
        <div className="theme-grid">
          {THEMES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`theme-card ${theme === item.id ? "active" : ""}`}
              onClick={() => onTheme(item.id)}
              aria-pressed={theme === item.id}
            >
              <span className="theme-swatches" aria-hidden="true">
                {item.swatches.map((colour) => <span key={colour} style={{ background: colour }} />)}
              </span>
              <strong>{item.title}</strong>
              <span>{item.detail}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>UK & Ireland region</h2>
        <label className="settings-region">
          Region
          <select value={region} onChange={(event) => onRegion(event.target.value as RegionId)} aria-label="Region">
            {REGIONS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </label>
      </section>

      <section className="panel">
        <h2>Offline storage and Save to Phone</h2>
        <p>{storageNote}</p>
        <p>Persistent storage: {persisted == null ? "unknown" : persisted ? "granted" : "not granted yet"}</p>
        <button className="solid-btn" type="button" onClick={onSaveToPhone}>Save to Phone</button>
      </section>

      <section className="panel">
        <h2>App updates</h2>
        <p className="mono">Build {appBuildLabel()}</p>
        <p>
          Connection: {reachable == null ? "checking…" : online ? "Online" : "Offline"}
          {reachable === false ? " · the app could not reach its own server" : ""}
        </p>
        {blocked && (
          <div className="callout critical" role="alert">
            <strong>Offline cache protected</strong>
            {OFFLINE_WARNING}
          </div>
        )}
        <div className="toolbar settings-actions">
          <button className="solid-btn" type="button" onClick={() => { startUpdate().catch(() => setStatus("Could not check the connection.")); }} disabled={blocked || busy}>
            Check for Updates & Refresh App
          </button>
          <button className="ghost-btn" type="button" onClick={() => { refreshStatus().catch(() => setStatus("Could not re-check the connection.")); }}>
            Re-check Connection
          </button>
        </div>
        {confirmOpen && !blocked && (
          <div className="callout warning settings-confirm" ref={confirmRef}>
            <strong>Clear cache and update now?</strong>
            This clears only the app shell cache, then reloads the latest version. Personal map pins, Field Vault notes, checklists, imported manuals, and offline terrain packs stay on this device.
            <div className="toolbar settings-actions">
              <button className="solid-btn" type="button" onClick={() => { clearAndUpdate().catch(() => undefined); }} disabled={busy}>
                Clear Cache & Update Now
              </button>
              <button className="ghost-btn" type="button" onClick={() => setConfirmOpen(false)}>Cancel</button>
            </div>
          </div>
        )}
        {status && <p>{status}</p>}
      </section>
    </div>
  );
}
