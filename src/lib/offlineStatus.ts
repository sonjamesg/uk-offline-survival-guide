import { readOfflineStorage } from "./installPrompt";

export type OfflineSnapshot = Awaited<ReturnType<typeof readOfflineStorage>>;

export function formatOfflineStorage(snapshot: OfflineSnapshot): string {
  const size = formatStoredSize(snapshot);
  const lock =
    snapshot.persisted == null
      ? "persistent storage status unknown"
      : snapshot.persisted
        ? "persistent storage granted"
        : "persistent storage not granted yet";
  return `${snapshot.entries} cached items · ${size} · ${lock}`;
}

function formatStoredSize(snapshot: OfflineSnapshot): string {
  const mb = snapshot.usageMb;
  if (mb != null && mb >= 0.1) return `${mb.toFixed(1)} MB stored`;
  if (snapshot.entries > 0) {
    if (mb != null && mb > 0) return `${Math.max(mb, 0.1).toFixed(1)} MB stored`;
    return "stored size updating";
  }
  if (mb != null && mb > 0) return `${mb.toFixed(1)} MB stored`;
  return "0.0 MB stored";
}

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function waitForServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  await Promise.race([
    navigator.serviceWorker.ready.then(() => undefined),
    wait(4000),
  ]);
}

export async function readHonestOfflineStorage(): Promise<OfflineSnapshot> {
  await waitForServiceWorker();
  let snapshot = await readOfflineStorage();
  for (let attempt = 0; attempt < 10 && snapshot.entries === 0; attempt += 1) {
    await wait(400);
    snapshot = await readOfflineStorage();
  }
  if (snapshot.entries > 0 && (snapshot.usageMb == null || snapshot.usageMb < 0.1)) {
    await wait(700);
    snapshot = await readOfflineStorage();
  }
  return snapshot;
}
