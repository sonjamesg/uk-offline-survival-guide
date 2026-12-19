import { useEffect, useState } from "react";
import {
  getInstallPrompt,
  isIosDevice,
  isStandaloneDisplay,
  lockOfflineStorage,
  promptInstall,
  readOfflineStorage,
  subscribeInstallPrompt,
} from "../lib/installPrompt";

const PHOTO_COUNT = 164;

function useInstallState() {
  const [canPrompt, setCanPrompt] = useState(() => Boolean(getInstallPrompt()));
  const [standalone, setStandalone] = useState(() => isStandaloneDisplay());
  const [ios] = useState(() => isIosDevice());
  const [storageNote, setStorageNote] = useState("Checking offline storage…");
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [installNote, setInstallNote] = useState("");

  async function refreshStorage() {
    const snapshot = await readOfflineStorage();
    setPersisted(snapshot.persisted);
    const size = snapshot.usageMb == null ? "cache size unknown" : `${snapshot.usageMb.toFixed(1)} MB cached`;
    const lock = snapshot.persisted == null
      ? "persistent storage status unknown"
      : snapshot.persisted
        ? "persistent storage granted"
        : "persistent storage not granted yet";
    setStorageNote(`${size} · ${snapshot.entries} cached items · ${lock}`);
  }

  useEffect(() => {
    const sync = () => {
      setCanPrompt(Boolean(getInstallPrompt()));
      setStandalone(isStandaloneDisplay());
    };
    const unsubscribe = subscribeInstallPrompt(sync);
    refreshStorage().catch(() => setStorageNote("Offline storage status unavailable."));
    const later = window.setTimeout(() => {
      refreshStorage().catch(() => setStorageNote("Offline storage status unavailable."));
    }, 1600);
    return () => {
      unsubscribe();
      window.clearTimeout(later);
    };
  }, []);

  async function install() {
    const outcome = await promptInstall();
    if (outcome === "accepted") setInstallNote("Installed. Open UK Survival from the Home Screen or app list.");
    else if (outcome === "dismissed") setInstallNote("Install was cancelled. You can try again from this card.");
    else setInstallNote("This browser has not offered an install prompt yet. Use the browser menu: Install app, or Add to Home screen.");
    setCanPrompt(Boolean(getInstallPrompt()));
    setStandalone(isStandaloneDisplay());
  }

  async function lockStorage() {
    const result = await lockOfflineStorage();
    await refreshStorage();
    if (!result.supported) setInstallNote("This browser cannot lock persistent storage. Keep the app installed and open it now and then.");
    else if (result.granted) setInstallNote("Offline storage is locked on this device.");
    else setInstallNote("The browser did not grant persistent storage. Install the app to the Home Screen, then try again.");
  }

  return { canPrompt, standalone, ios, storageNote, persisted, installNote, install, lockStorage };
}

function InstallBody() {
  const state = useInstallState();

  return (
    <div className="install-body">
      {state.standalone ? (
        <p>This copy is already running from the Home Screen or as an installed app.</p>
      ) : state.ios ? (
        <ol className="steps">
          <li>Tap the Share button.</li>
          <li>Tap “Add to Home Screen”.</li>
          <li>Open from your Home Screen — all guides, maps and {PHOTO_COUNT} photographs work offline.</li>
        </ol>
      ) : state.canPrompt ? (
        <p>Save the guide on this phone or computer. After the first load, the guides, map, and photographs stay available with no network and no app store.</p>
      ) : (
        <p>On Android, open this page in Chrome or Edge. When the browser offers it, use Install to Phone / Desktop. If the button is not ready yet, use the browser menu and choose Install app or Add to Home screen.</p>
      )}

      {!state.standalone && !state.ios && (
        <button className="solid-btn" onClick={() => state.install()} disabled={!state.canPrompt}>
          Install to Phone / Desktop
        </button>
      )}

      <div className="toolbar">
        <button className="ghost-btn" onClick={() => state.lockStorage()}>Lock Offline Storage on This Device</button>
      </div>
      <p className="mono">{state.storageNote}</p>
      <p>
        Persistent storage: {state.persisted == null ? "unknown" : state.persisted ? "granted" : "not granted"}
      </p>
      {state.installNote && <p>{state.installNote}</p>}
      <p className="disclaimer">
        Locking storage asks the phone not to evict the cached guides when space runs low. It does not upload anything.
      </p>
    </div>
  );
}

export function SaveToPhoneCard() {
  return (
    <section className="panel install-card">
      <p className="kicker">Phone offline install</p>
      <h2>Save to Phone (Offline)</h2>
      <p>A phone is easier to keep charged than a laptop. Save this guide to the Home Screen so it stays on the device with no app store.</p>
      <InstallBody />
    </section>
  );
}

export function SaveToPhoneModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal install-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-labelledby="save-phone-title">
        <header>
          <strong id="save-phone-title">Save to Phone (Offline)</strong>
          <button className="ghost-btn" onClick={onClose}>Close</button>
        </header>
        <div className="install-modal-body">
          <InstallBody />
        </div>
      </div>
    </div>
  );
}
