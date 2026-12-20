import { useEffect, useRef, useState } from "react";
import {
  detectInstallBrowser,
  getInstallPrompt,
  installSteps,
  isStandaloneDisplay,
  lockOfflineStorage,
  promptInstall,
  readOfflineStorage,
  subscribeInstallPrompt,
} from "../lib/installPrompt";

const PHOTO_COUNT = 164;

function appLink() {
  return `${window.location.origin}${window.location.pathname}`;
}

function useInstallState() {
  const [canPrompt, setCanPrompt] = useState(() => Boolean(getInstallPrompt()));
  const [standalone, setStandalone] = useState(() => isStandaloneDisplay());
  const [browser] = useState(() => detectInstallBrowser());
  const [storageNote, setStorageNote] = useState("Checking offline storage…");
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [installNote, setInstallNote] = useState("");
  const [showSteps, setShowSteps] = useState(false);
  const [copyNote, setCopyNote] = useState("");
  const stepsRef = useRef<HTMLDivElement>(null);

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
    if (getInstallPrompt()) {
      const outcome = await promptInstall();
      if (outcome === "accepted") setInstallNote("Installed. Open UK Survival from the Home Screen or app list.");
      else if (outcome === "dismissed") setInstallNote("Install was cancelled. You can try again, or use the steps below.");
      else {
        setShowSteps(true);
        setInstallNote("The browser did not show an install prompt. Follow the steps for this browser.");
      }
    } else {
      setShowSteps(true);
      setInstallNote("This browser has not offered an automatic install prompt. Follow the steps for this browser.");
      window.requestAnimationFrame(() => stepsRef.current?.scrollIntoView({ block: "nearest" }));
    }
    setCanPrompt(Boolean(getInstallPrompt()));
    setStandalone(isStandaloneDisplay());
  }

  async function copyLink() {
    const link = appLink();
    try {
      await navigator.clipboard.writeText(link);
      setCopyNote("App link copied. Paste it into Chrome or Safari.");
    } catch {
      setCopyNote(`Copy this link into Chrome or Safari: ${link}`);
    }
  }

  async function lockStorage() {
    const result = await lockOfflineStorage();
    await refreshStorage();
    if (!result.supported) {
      setInstallNote("This browser cannot lock persistent storage. The offline cache can still work. Add the app to the Home Screen and open it now and then.");
    } else if (result.granted) {
      setInstallNote("Offline storage is locked on this device.");
    } else {
      setInstallNote("Not granted yet. Android and iPhone browsers usually allow this only after the app is on the Home Screen. The offline cache is already active.");
    }
  }

  return {
    canPrompt,
    standalone,
    browser,
    storageNote,
    persisted,
    installNote,
    showSteps,
    copyNote,
    install,
    copyLink,
    lockStorage,
    stepsRef,
  };
}

function InstallBody() {
  const state = useInstallState();
  const steps = installSteps(state.browser);

  return (
    <div className="install-body">
      {state.standalone ? (
        <p>This copy is already running from the Home Screen or as an installed app.</p>
      ) : (
        <p>Save the guide on this phone or computer. After the first load, the guides, map, and {PHOTO_COUNT} photographs stay available with no network and no app store.</p>
      )}

      {!state.standalone && (
        <button className="solid-btn" type="button" onClick={() => state.install()}>
          Install to Phone / Desktop
        </button>
      )}

      {!state.standalone && (state.showSteps || !state.canPrompt) && (
        <div className="install-steps" ref={state.stepsRef}>
          <p><strong>Install steps for this browser</strong></p>
          <ol className="steps">
            {steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </div>
      )}

      {!state.standalone && (
        <div className="toolbar">
          <button className="ghost-btn" type="button" onClick={() => state.copyLink()}>Copy App Link</button>
        </div>
      )}
      {state.copyNote && <p className="install-feedback">{state.copyNote}</p>}

      <div className="toolbar">
        <button className="ghost-btn" type="button" onClick={() => state.lockStorage()}>Lock Offline Storage on This Device</button>
      </div>
      <p className="mono">{state.storageNote}</p>
      <p>
        Persistent storage: {state.persisted == null ? "unknown" : state.persisted ? "granted" : "not granted yet"}
      </p>
      <p className="lede-full">
        Android and iPhone browsers usually grant persistent storage only after the app is added to the Home Screen. “Not granted yet” before that is normal. The service worker cache, including the cached size and item count above, is already what keeps the guide available offline.
      </p>
      <p className="lede-short">“Not granted yet” is normal until the app is on the Home Screen. The offline cache is already active.</p>
      {state.installNote && <p className="install-feedback">{state.installNote}</p>}
      <p className="disclaimer lede-full">
        Locking storage asks the phone not to evict the cached guides when space runs low. It does not upload anything.
      </p>
      <p className="disclaimer lede-short">Locking storage keeps the offline cache on this phone. Nothing is uploaded.</p>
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
    <div className="modal-backdrop install-backdrop" onClick={onClose}>
      <div className="modal install-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-labelledby="save-phone-title">
        <header>
          <strong id="save-phone-title">Save to Phone (Offline)</strong>
          <button className="ghost-btn" type="button" onClick={onClose}>Close</button>
        </header>
        <div className="install-modal-body">
          <InstallBody />
        </div>
      </div>
    </div>
  );
}
