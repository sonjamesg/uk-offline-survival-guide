import { assetUrl } from "./assetUrl";

export const APP_VERSION = "1.1.0";

export function appBuildLabel(): string {
  return `${APP_VERSION} · ${__APP_BUILD__}`;
}

export async function checkReachability(): Promise<boolean> {
  if (!navigator.onLine) return false;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch(`${assetUrl("/")}?reachability=${Date.now()}`, {
      cache: "no-store",
      credentials: "same-origin",
      signal: controller.signal,
    });
    return response.ok;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timer);
  }
}

function isAppShellCache(name: string): boolean {
  return /precache|workbox/i.test(name);
}

export async function clearAppShellCaches(): Promise<string[]> {
  if (!("caches" in window)) return [];
  const keys = await caches.keys();
  const removed: string[] = [];
  for (const key of keys) {
    if (!isAppShellCache(key)) continue;
    const deleted = await caches.delete(key);
    if (deleted) removed.push(key);
  }
  return removed;
}

export async function refreshServiceWorkers(): Promise<void> {
  if (!("serviceWorker" in navigator)) return;
  const registrations = await navigator.serviceWorker.getRegistrations();
  await Promise.all(registrations.map((registration) => registration.update().catch(() => undefined)));
  await Promise.all(registrations.map((registration) => registration.unregister().catch(() => undefined)));
}

export function reloadFresh(): void {
  const url = new URL(window.location.href);
  url.searchParams.set("updated", String(Date.now()));
  window.location.replace(url.toString());
}
