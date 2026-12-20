import { useEffect, useRef } from "react";

export type DrawerIconName =
  | "act"
  | "map"
  | "medical"
  | "plants"
  | "food"
  | "radio"
  | "survival"
  | "essentials"
  | "library"
  | "games"
  | "vault"
  | "tools"
  | "settings"
  | "save";

export const DRAWER_GROUPS: Array<{
  title: string;
  icon: DrawerIconName;
  links: Array<[string, string]>;
}> = [
  { title: "Act Now", icon: "act", links: [["#/act", "Act Now"], ["#/guide/uk-emergency-help", "999 / Rescue"]] },
  { title: "Map", icon: "map", links: [["#/map", "Tactical map"]] },
  { title: "Medical & Medicines", icon: "medical", links: [["#/medical", "Medical"], ["#/medicines", "Medicines"], ["#/hygiene", "Hygiene"]] },
  { title: "Plants & Remedies", icon: "plants", links: [["#/plants", "Plants"], ["#/remedies", "Remedies"]] },
  { title: "Coastal, Fungi & Food", icon: "food", links: [["#/coast", "Coast"], ["#/freshwater", "Freshwater"], ["#/fungi", "Fungi"], ["#/cooking", "Cooking"], ["#/growing", "Growing"], ["#/storage", "Food storage"], ["#/coastal", "Coast & region"]] },
  { title: "Radio & Off-Grid", icon: "radio", links: [["#/radio", "Radio"], ["#/guide/offgrid-comms", "Comms"], ["#/guide/offgrid-power-devices", "Power"]] },
  { title: "Deep Survival", icon: "survival", links: [["#/survival", "Survival pack"], ["#/winter", "Winter"], ["#/security", "Security"], ["#/scenarios", "Scenarios"], ["#/playbooks", "Playbooks"]] },
  { title: "+50 Essentials", icon: "essentials", links: [["#/essentials", "Essentials"], ["#/encyclopedia", "Encyclopedia"]] },
  { title: "Reference Manuals", icon: "library", links: [["#/library", "Library"]] },
  { title: "Games Reference", icon: "games", links: [["#/games", "Games"]] },
  { title: "Field Vault", icon: "vault", links: [["#/vault", "Vault"], ["#/checklists", "Checklists"], ["#/family-card", "Family card"]] },
  { title: "Tools", icon: "tools", links: [["#/tools", "Tools"]] },
];

function DrawerIcon({ name }: { name: DrawerIconName }) {
  const common = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "act") return <svg {...common}><path d="M12 3v4" /><path d="M12 17v4" /><path d="M3 12h4" /><path d="M17 12h4" /><circle cx="12" cy="12" r="3.2" /></svg>;
  if (name === "map") return <svg {...common}><path d="M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2Z" /><path d="M9 4v14" /><path d="M15 6v14" /></svg>;
  if (name === "medical") return <svg {...common}><path d="M12 5v14" /><path d="M5 12h14" /></svg>;
  if (name === "plants") return <svg {...common}><path d="M12 21V11" /><path d="M12 11c0-5 4-8 8-8-1 5-4 8-8 8Z" /><path d="M12 14c0-4-3-7-7-7 1 4 3 7 7 7Z" /></svg>;
  if (name === "food") return <svg {...common}><path d="M4 12c2-6 14-6 16 0" /><path d="M6 12v7h12v-7" /><path d="M9 19v-4h6v4" /></svg>;
  if (name === "radio") return <svg {...common}><rect x="4" y="9" width="16" height="10" rx="2" /><path d="M8 9 16 4" /><circle cx="9" cy="14" r="1.4" /><path d="M13 13h4" /><path d="M13 16h4" /></svg>;
  if (name === "survival") return <svg {...common}><path d="M12 3 4 20h16L12 3Z" /><path d="M12 10v4" /></svg>;
  if (name === "essentials") return <svg {...common}><path d="M5 6h14" /><path d="M5 12h14" /><path d="M5 18h10" /></svg>;
  if (name === "library") return <svg {...common}><path d="M5 5h6v14H5z" /><path d="M13 5h6v14h-6z" /></svg>;
  if (name === "games") return <svg {...common}><rect x="4" y="7" width="16" height="11" rx="2" /><path d="M8 12h3" /><path d="M9.5 10.5v3" /><circle cx="15.5" cy="11.5" r="0.8" /><circle cx="17.5" cy="13.5" r="0.8" /></svg>;
  if (name === "vault") return <svg {...common}><rect x="4" y="5" width="16" height="14" rx="2" /><circle cx="12" cy="12" r="3" /><path d="M12 12h3" /></svg>;
  if (name === "tools") return <svg {...common}><path d="M14.5 6.5a3.5 3.5 0 0 0-4.7 4.2L4 16.5 7.5 20l5.8-5.8a3.5 3.5 0 0 0 4.2-4.7l-2.2 2.2-1.8-1.8 2-2Z" /></svg>;
  if (name === "settings") return <svg {...common}><circle cx="12" cy="12" r="3" /><path d="M12 3v2.2M12 18.8V21M4.9 6.5l1.6 1.6M17.5 15.9l1.6 1.6M3 12h2.2M18.8 12H21M4.9 17.5l1.6-1.6M17.5 8.1l1.6-1.6" /></svg>;
  return <svg {...common}><path d="M12 4v10" /><path d="m8 10 4 4 4-4" /><path d="M5 19h14" /></svg>;
}

export function AppDrawer({
  open,
  onClose,
  onSaveToPhone,
}: {
  open: boolean;
  onClose: () => void;
  onSaveToPhone: () => void;
}) {
  const startX = useRef<number | null>(null);
  const startY = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  return (
    <div className={`drawer-root ${open ? "open" : ""}`} aria-hidden={!open}>
      <button className="drawer-backdrop" type="button" aria-label="Close menu" onClick={onClose} tabIndex={open ? 0 : -1} />
      <aside
        className="app-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        onTouchStart={(event) => {
          startX.current = event.changedTouches[0]?.clientX ?? null;
          startY.current = event.changedTouches[0]?.clientY ?? null;
        }}
        onTouchEnd={(event) => {
          const x = event.changedTouches[0]?.clientX;
          const y = event.changedTouches[0]?.clientY;
          if (startX.current == null || startY.current == null || x == null || y == null) return;
          const dx = x - startX.current;
          const dy = Math.abs(y - startY.current);
          if (dx > 64 && dy < 48) onClose();
          startX.current = null;
          startY.current = null;
        }}
      >
        <header className="drawer-head">
          <img src="/images/logo.webp" alt="" width="36" height="36" />
          <div>
            <strong>UK Survival</strong>
            <span>Britain & Ireland</span>
          </div>
          <button className="drawer-close" type="button" aria-label="Close menu" onClick={onClose}>✕</button>
        </header>
        <div className="drawer-quick">
          <a href="#/settings" onClick={onClose}><DrawerIcon name="settings" /><span>Settings</span></a>
          <button type="button" onClick={() => { onClose(); onSaveToPhone(); }}><DrawerIcon name="save" /><span>Save to Phone</span></button>
        </div>
        <nav className="drawer-nav">
          {DRAWER_GROUPS.map((group) => (
            <section key={group.title} className="drawer-group">
              <h2><DrawerIcon name={group.icon} /><span>{group.title}</span></h2>
              {group.links.map(([href, label]) => (
                <a key={href} href={href} onClick={onClose}>{label}</a>
              ))}
            </section>
          ))}
        </nav>
        <div className="drawer-foot">
          <a href="#/settings" onClick={onClose}><DrawerIcon name="settings" /><span>Settings</span></a>
          <button type="button" onClick={() => { onClose(); onSaveToPhone(); }}><DrawerIcon name="save" /><span>Save to Phone</span></button>
        </div>
      </aside>
    </div>
  );
}
