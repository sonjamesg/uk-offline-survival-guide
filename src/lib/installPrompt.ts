export type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

let deferred: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferred = event as BeforeInstallPromptEvent;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    notify();
  });
}

export function getInstallPrompt() {
  return deferred;
}

export function subscribeInstallPrompt(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export async function promptInstall() {
  if (!deferred) return "unavailable" as const;
  const promptEvent = deferred;
  await promptEvent.prompt();
  const choice = await promptEvent.userChoice;
  deferred = null;
  notify();
  return choice.outcome;
}

export function isIosDevice() {
  const ua = navigator.userAgent;
  const iOS = /iPad|iPhone|iPod/.test(ua);
  const iPadOs = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return iOS || iPadOs;
}

export function isStandaloneDisplay() {
  const nav = navigator as Navigator & { standalone?: boolean };
  return window.matchMedia("(display-mode: standalone)").matches || nav.standalone === true;
}

export async function readOfflineStorage() {
  let entries = 0;
  let cachesReady = false;
  if ("caches" in window) {
    const keys = await caches.keys();
    cachesReady = keys.length > 0;
    for (const key of keys) {
      const cache = await caches.open(key);
      entries += (await cache.keys()).length;
    }
  }
  let usageMb: number | null = null;
  let quotaMb: number | null = null;
  try {
    const estimate = await navigator.storage?.estimate?.();
    if (estimate?.usage != null) usageMb = estimate.usage / 1048576;
    if (estimate?.quota != null) quotaMb = estimate.quota / 1048576;
  } catch {
    usageMb = null;
  }
  let persisted: boolean | null = null;
  try {
    persisted = (await navigator.storage?.persisted?.()) ?? null;
  } catch {
    persisted = null;
  }
  return { entries, cachesReady, usageMb, quotaMb, persisted };
}

export async function lockOfflineStorage() {
  if (!navigator.storage?.persist) {
    return { granted: false, supported: false };
  }
  const granted = await navigator.storage.persist();
  return { granted, supported: true };
}
