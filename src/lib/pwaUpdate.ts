type Listener = () => void;

let pending = false;
let applyUpdate: ((reloadPage?: boolean) => Promise<void>) | null = null;
const listeners = new Set<Listener>();

function emit() {
  listeners.forEach((listener) => listener());
}

export function setUpdateApplier(fn: (reloadPage?: boolean) => Promise<void>) {
  applyUpdate = fn;
}

export function markUpdateReady() {
  pending = true;
  emit();
}

export function updateIsPending() {
  return pending;
}

export function subscribeAppUpdate(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export async function applyAppUpdate() {
  if (!applyUpdate) {
    window.location.reload();
    return;
  }
  await applyUpdate(true);
}
