import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  allArticles,
  buildSearchDocs,
  corpusStats,
  domains,
  findArticle,
  guides,
  library,
  playbooks,
  protocols,
} from "./data";
import type { Article, CalloutKind, Severity } from "./data/types";
import { highlight, searchCorpus } from "./lib/search";
import { loadTheme, saveTheme, type ThemeMode } from "./lib/storage";
import { loadRegion, regionProfile, saveRegion, REGIONS, type RegionId } from "./lib/region";
import { assetUrl } from "./lib/assetUrl";
import { TacticalMap } from "./components/TacticalMap";
import { ChecklistTool, MorseTool, WaterTool, WizardTool } from "./components/Tools";
import { ConvertTool, CprTool, RationTool, SunTool } from "./components/FieldTools";
import { FamilyCardPage } from "./components/FamilyCard";
import { HomesteadHub, HygieneHub, ScenariosHub, SecurityHub, WinterHub } from "./components/BibleHubs";
import { RadioHub, SurvivalPackHub } from "./components/V5Hubs";
import { EssentialsHub } from "./components/V6Hubs";
import { RemediesLibrary } from "./components/Remedies";
import { BoardGamesPage, CardGamesPage, GamesHub, RiddlesPage, SpokenGamesPage } from "./components/Games";
import { KnotGuide } from "./components/Knots";
import { toggleBookmark, VaultPage } from "./components/Vault";
import { PlantDetail, PlantLibrary } from "./components/Plants";
import { CoastDetail, CoastLibrary, FreshwaterDetail, FreshwaterLibrary, FungusDetail, FungiLibrary } from "./components/Species";
import { MedicalDetail, MedicalLibrary } from "./components/Medical";
import { MedicineDetail, MedicinesLibrary } from "./components/Medicines";
import { CoastalHub, CookingHub, GrowingHub } from "./components/Coastal";
import { FoodStoreList, StorageHub } from "./components/FoodStore";
import { FieldDiagram } from "./components/Diagrams";
import { SaveToPhoneCard, SaveToPhoneModal } from "./components/InstallApp";
import { ImporterPanel } from "./components/Importer";
import { AppDrawer } from "./components/AppDrawer";
import { SettingsPage } from "./components/Settings";
import { listImportedDocs, type ImportedDoc } from "./lib/imports";
import { applyAppUpdate, subscribeAppUpdate, updateIsPending } from "./lib/pwaUpdate";
import { formatOfflineStorage, readHonestOfflineStorage } from "./lib/offlineStatus";
import { loadJson } from "./lib/storage";
import { BleedingActions } from "./components/EmergencyActions";
import { EmergencyHelpBanner } from "./components/EmergencyHelp";
import { GridDownToggle, SignalHelp } from "./components/GridDownCare";
import { useGridDown } from "./lib/gridDownMode";
import type { SearchDoc } from "./data/types";
import type { VaultData } from "./components/Vault";

function NavIcon({ name }: { name: "home" | "act" | "map" | "guides" | "tools" | "search" | "menu" }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "home") return <svg {...common}><path d="M4 11.5 12 4l8 7.5" /><path d="M7 10.5V20h10v-9.5" /></svg>;
  if (name === "act") return <svg {...common}><path d="M12 3v4" /><path d="M12 17v4" /><path d="M3 12h4" /><path d="M17 12h4" /><circle cx="12" cy="12" r="3.2" /></svg>;
  if (name === "map") return <svg {...common}><path d="M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2Z" /><path d="M9 4v14" /><path d="M15 6v14" /></svg>;
  if (name === "guides") return <svg {...common}><path d="M5 5h9a3 3 0 0 1 3 3v11H8a3 3 0 0 0-3 3V5Z" /><path d="M8 5v14" /></svg>;
  if (name === "tools") return <svg {...common}><path d="M14.5 6.5a3.5 3.5 0 0 0-4.7 4.2L4 16.5 7.5 20l5.8-5.8a3.5 3.5 0 0 0 4.2-4.7l-2.2 2.2-1.8-1.8 2-2Z" /></svg>;
  if (name === "search") return <svg {...common}><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" /></svg>;
  return <svg {...common} strokeWidth={2.2}><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></svg>;
}

const ACT_NOW = [
  ["#/protocol/act-severe-bleeding", "Bleeding"],
  ["#/protocol/act-cpr-choking", "CPR & Choking"],
  ["#/protocol/act-cold-heat", "Cold / Heat"],
  ["#/protocol/act-fallout", "Fallout"],
  ["#/protocol/act-water", "Water"],
  ["#/protocol/act-storm-quake", "Storm / Flood"],
  ["#/guide/uk-emergency-help", "999 / Rescue"],
] as const;

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash || "#/");
  useEffect(() => {
    const onHash = () => setHash(window.location.hash || "#/");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const path = hash.replace(/^#/, "") || "/";
  const parts = path.split("/").filter(Boolean);
  return { path, parts };
}

function Callout({ kind, title, text }: { kind: CalloutKind; title: string; text: string }) {
  return (
    <div className={`callout ${kind}`}>
      <strong>{title}</strong>
      {text}
    </div>
  );
}

function ArticleView({ article, banner }: { article: Article; banner?: ReactNode }) {
  const href = window.location.hash;
  const [gridDown] = useGridDown();
  const protocol = article.kind === "protocol";
  const noAmbulance = protocol
    ? article.sections.filter((section) => section.heading.startsWith("No ambulance"))
    : [];
  const ordinary = protocol
    ? article.sections.filter((section) => !section.heading.startsWith("No ambulance"))
    : article.sections;
  const sections = protocol && gridDown
    ? ordinary
    : protocol
      ? [ordinary[0], ...noAmbulance, ...ordinary.slice(1)].filter((section): section is Article["sections"][number] => Boolean(section))
      : article.sections;
  const renderSection = (section: Article["sections"][number]) => (
        <section className={`section${section.heading.startsWith("No ambulance") ? " grid-down-care" : ""}`} key={section.heading}>
          <h2>{section.heading.startsWith("No ambulance") ? "No Signal / No Ambulance Coming" : section.heading}</h2>
          {section.body?.map((para) => <p key={para}>{para}</p>)}
          {section.callouts?.map((callout) => (
            <Callout key={callout.title + callout.text} {...callout} />
          ))}
          {section.steps && (
            <ol className="steps">
              {section.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          )}
          {section.bullets && (
            <ul className="bullets">
              {section.bullets.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
          {section.checklist && (
            <ul className="checklist">
              {section.checklist.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
          {section.table && (
            <>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>{section.table.headers.map((header) => <th key={header}>{header}</th>)}</tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row) => (
                      <tr key={row.join("|")}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="table-cards">
                {section.table.rows.map((row) => (
                  <article className="table-card" key={row.join("|")}>
                    {section.table?.headers.map((header, index) => (
                      <p key={header}><strong>{header}:</strong> {row[index]}</p>
                    ))}
                  </article>
                ))}
              </div>
            </>
          )}
          {section.diagram && <FieldDiagram id={section.diagram} />}
        </section>
  );
  return (
    <article className="article">
      {protocol && <GridDownToggle />}
      {gridDown && protocol ? noAmbulance.map(renderSection) : null}
      {gridDown && protocol ? null : banner}
      {gridDown && protocol && banner ? <SignalHelp>{banner}</SignalHelp> : null}
      <div className="meta">
        <span className={`badge ${article.severity}`}>{article.severity}</span>
        <span>{article.domain}</span>
        <span>{article.minutes} min</span>
      </div>
      <h1>{article.title}</h1>
      <p className="lede">{article.summary}</p>
      <div className="toolbar">
        <button className="ghost-btn" onClick={() => toggleBookmark(href)}>Bookmark</button>
        <button className="ghost-btn" onClick={() => window.print()}>Print</button>
      </div>
      {sections.map((section) => renderSection(section))}
      {article.related.length > 0 && (
        <section className="section">
          <h2>Related</h2>
          <div className="toolbar">
            {article.related.map((id) => {
              const related = findArticle(id);
              if (!related) return null;
              const relatedHref =
                related.kind === "protocol"
                  ? `#/protocol/${related.id}`
                  : related.kind === "playbook"
                    ? `#/playbook/${related.id}`
                    : `#/guide/${related.id}`;
              return <a key={id} className="ghost-btn" href={relatedHref}>{related.title}</a>;
            })}
          </div>
        </section>
      )}
      <p className="disclaimer">
        Field reference for preparedness and emergency self-help. It is not a substitute for professional medical care, official evacuation orders, or licensed radio procedure. When help exists, use it.
      </p>
    </article>
  );
}

function OfflineBadge({ onSaveToPhone }: { onSaveToPhone: () => void }) {
  const [online, setOnline] = useState(navigator.onLine);
  const [storage, setStorage] = useState("estimating cache size");
  const [verify, setVerify] = useState("");

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    let cancelled = false;
    const refresh = () => {
      readHonestOfflineStorage().then((snapshot) => {
        if (!cancelled) setStorage(formatOfflineStorage(snapshot));
      }).catch(() => {
        if (!cancelled) setStorage("Offline cache status unavailable");
      });
    };
    refresh();
    navigator.serviceWorker?.ready.then(() => refresh()).catch(() => undefined);
    return () => {
      cancelled = true;
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  async function verifyCache() {
    if (!("caches" in window)) {
      setVerify("Cache API unavailable in this browser.");
      return;
    }
    const keys = await caches.keys();
    let entries = 0;
    for (const key of keys) {
      const cache = await caches.open(key);
      entries += (await cache.keys()).length;
    }
    let shell = false;
    for (const key of keys) {
      const cache = await caches.open(key);
      const requests = await cache.keys();
      if (requests.some((request) => {
        const url = new URL(request.url);
        return url.pathname === "/" || url.pathname.endsWith("/index.html") || url.pathname.endsWith(".js");
      })) {
        shell = true;
      }
    }
    setVerify(
      shell
        ? `Offline cache ready: ${keys.length} caches, ${entries} entries, app shell found.`
        : `Caches present (${entries} entries) but app shell not confirmed yet. Reload once while online.`,
    );
  }

  return (
    <div className="panel">
      <div className="meta">
        <span className={`status-dot ${online ? "" : "off"}`} />
        <span>{online ? "Online" : "Offline"}</span>
        <span className="badge ok">cache</span>
      </div>
      <p>
        {corpusStats.guides} guides · {corpusStats.medical} medical entries · {corpusStats.medicines} medicine groups · {corpusStats.plants} plants · {corpusStats.remedies} remedies · {corpusStats.fungi} fungi · {corpusStats.coast} coastal species · {corpusStats.freshwater} freshwater species · {corpusStats.manuals} manuals
      </p>
      <p className="mono">{storage}</p>
      <div className="toolbar">
        <button className="ghost-btn" onClick={verifyCache}>Verify offline cache</button>
        <button className="solid-btn" onClick={onSaveToPhone}>Save to Phone (Offline)</button>
      </div>
      {verify && <p>{verify}</p>}
    </div>
  );
}

function SearchModal({
  open,
  onClose,
  docs,
}: {
  open: boolean;
  onClose: () => void;
  docs: SearchDoc[];
}) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("");
  const [severity, setSeverity] = useState<Severity | "">("");
  const inputRef = useRef<HTMLInputElement>(null);
  const hits = useMemo(
    () => searchCorpus(docs, query, { kind, severity }, 40),
    [docs, query, kind, severity],
  );

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    inputRef.current?.select();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="modal-backdrop search-backdrop" onClick={onClose}>
      <div className="modal search-modal" onClick={(event) => event.stopPropagation()}>
        <div className="search-box">
          <div className="search-box-row">
            <input
              ref={inputRef}
              autoFocus
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search UK guides, medical, medicines, plants, fungi, manuals…"
              style={{ width: "100%", fontSize: "16px" }}
            />
            <button className="ghost-btn" type="button" onClick={onClose}>Close</button>
          </div>
          <div className="filters">
            <select value={kind} onChange={(e) => setKind(e.target.value)}>
              <option value="">All types</option>
              <option value="protocol">Protocols</option>
              <option value="guide">Guides</option>
              <option value="playbook">Playbooks</option>
            <option value="plant">Plants</option>
            <option value="fungus">Fungi</option>
            <option value="coast">Coast & freshwater</option>
            <option value="medical">Medical</option>
            <option value="medicine">Medicines</option>
            <option value="remedy">Remedies</option>
            <option value="game">Games</option>
            <option value="manual">Manuals</option>
              <option value="encyclopedia">Wikipedia</option>
              <option value="tool">Tools</option>
            </select>
            <select value={severity} onChange={(e) => setSeverity(e.target.value as Severity | "")}>
              <option value="">Any severity</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="routine">Routine</option>
            </select>
          </div>
        </div>
        {hits.map((hit) => (
          <a key={hit.doc.id} className="hit" href={hit.doc.href} onClick={onClose}>
            <div className="meta">
              <span>{hit.doc.kind}</span>
              <span className={`badge ${hit.doc.severity}`}>{hit.doc.severity}</span>
            </div>
            <strong>
              {highlight(hit.doc.title, query).map((part, index) =>
                typeof part === "string" ? <span key={index}>{part}</span> : <mark key={index}>{part.mark}</mark>,
              )}
            </strong>
            <div>
              <small>
                {highlight(hit.snippet, query).map((part, index) =>
                  typeof part === "string" ? <span key={index}>{part}</span> : <mark key={index}>{part.mark}</mark>,
                )}
              </small>
            </div>
          </a>
        ))}
        {hits.length === 0 && <p style={{ padding: "1rem" }}>No matches in the offline corpus.</p>}
      </div>
    </div>
  );
}

const ACT_FIRST: Record<string, string> = {
  "act-severe-bleeding": "Press hard on the wound. Call 999 if you have signal. If not, pack the wound and use a wide tourniquet.",
  "act-cpr-choking": "Start compressions if they are not breathing normally. Call 999 if you have signal. If not, keep going until signs of life or you cannot continue.",
  "act-cold-heat": "Get them out of wind, wet, or heat. Call for help if you have signal. If not, rewarm or cool them and keep watching.",
  "act-fallout": "Get inside, stay inside, and stay tuned for official advice. If there is no signal, stay shielded and treat injuries with hands-on care.",
  "act-water": "Make the water safe before anyone drinks it. If phones are dead, treat diarrhoea with oral rehydration.",
  "act-storm-quake": "Move people away from floodwater, glass, and falling hazards. If no rescue is coming, start hands-on first aid.",
};

const ACT_GRID: Array<[string, string, string]> = [
  ["#/medical/heart-attack", "Heart attack", "Sit them semi-upright. Aspirin only if they are conscious, not allergic, and you do not suspect stroke or bleeding."],
  ["#/medical/stroke", "Stroke", "Protect the airway. Do not give aspirin, food, or drink. Note the time symptoms started."],
  ["#/medical/burns-scalds", "Burns", "Cool under clean water for 20 minutes. Keep the rest of the body warm."],
  ["#/medical/shock", "Shock", "Lay them flat, raise the legs if injuries allow, and keep them warm."],
  ["#/medical/anaphylaxis", "Anaphylaxis", "Use their adrenaline injector if they have one. Sit them up if breathing is hardest; lie them flat if they are faint."],
  ["#/medical/sepsis", "Sepsis", "Clean the source, give oral rehydration if they can swallow, and log pulse and breathing every 30 minutes."],
  ["#/guide/prolonged-field-care", "Prolonged care", "Pulse, breathing, AVPU, urine, oral rehydration, wound saline, and an improvised stretcher."],
];

const SEASON_LINKS: Record<number, Array<[string, string]>> = {
  1: [["#/winter", "Winter without power"], ["#/medical/carbon-monoxide", "Carbon monoxide"], ["#/medical/hypothermia", "Hypothermia"], ["#/guide/uk-emergency-help", "999 / Rescue"]],
  2: [["#/winter", "Winter without power"], ["#/playbook/flood", "Floods"], ["#/medical/carbon-monoxide", "Carbon monoxide"], ["#/checklists", "Checklists"]],
  3: [["#/plants", "Plants coming into season"], ["#/fungi", "Fungi"], ["#/coast", "Coast"], ["#/growing", "Start fast crops"]],
  4: [["#/plants", "Spring plants"], ["#/coast", "Coast season"], ["#/growing", "Growing"], ["#/freshwater", "Freshwater close seasons"]],
  5: [["#/coast", "Mackerel and shore fish"], ["#/plants", "Plants"], ["#/fungi", "Fungi"], ["#/growing", "Growing"]],
  6: [["#/coast", "Summer shore fishing"], ["#/plants", "Plants"], ["#/medical/sunburn", "Sunburn"], ["#/medical/jellyfish-weever", "Jellyfish & weever"]],
  7: [["#/coast", "Coast"], ["#/plants", "Plants"], ["#/fungi", "Fungi"], ["#/medical/heat-illness", "Heat illness"]],
  8: [["#/coast", "Coast"], ["#/plants", "Late summer plants"], ["#/fungi", "Fungi"], ["#/medical/heat-illness", "Heat illness"]],
  9: [["#/fungi", "Main fungi season"], ["#/plants", "Nuts and berries"], ["#/coast", "Coast"], ["#/storage", "Store the harvest"]],
  10: [["#/fungi", "Fungi"], ["#/coast", "Autumn coast"], ["#/storage", "Food storage"], ["#/winter", "Prepare for winter"]],
  11: [["#/winter", "Winter without power"], ["#/playbook/flood", "Floods"], ["#/storage", "Food storage"], ["#/medical/carbon-monoxide", "Carbon monoxide"]],
  12: [["#/winter", "Winter without power"], ["#/medical/carbon-monoxide", "Carbon monoxide"], ["#/playbook/flood", "Floods"], ["#/guide/uk-emergency-help", "999 / Rescue"]],
};

function topicIcon(id: string): string {
  const icons: Record<string, string> = {
    medicine: "✚",
    water: "💧",
    fire: "🔥",
    shelter: "⌂",
    food: "🌿",
    navigation: "⌖",
    selfsufficiency: "⚒",
    coastal: "〰",
    sanitation: "▣",
    winter: "❄",
    security: "⛨",
    scenarios: "⚠",
    cooking: "♨",
    growing: "🌱",
    storage: "▤",
    playbooks: "☰",
    library: "▥",
    map: "⌖",
    comms: "📡",
    power: "☀",
    medical: "✚",
    plants: "🌿",
    fungi: "◉",
    vault: "▣",
  };
  return icons[id] ?? "•";
}

function HomeSeasonStrip() {
  const month = new Date().getMonth() + 1;
  const label = new Date().toLocaleString("en-GB", { month: "long" });
  return (
    <section className="panel season-strip">
      <p className="kicker">{label} priorities</p>
      <div className="toolbar">
        {(SEASON_LINKS[month] ?? SEASON_LINKS[12]).map(([href, text]) => (
          <a key={href} className="ghost-btn" href={href}>{text}</a>
        ))}
      </div>
    </section>
  );
}

function HomePersonalStatus() {
  const vault = loadJson<Partial<VaultData>>("vault", {});
  const checklistIds = ["bug-out-bag", "get-home-bag", "home-stockpile", "first-aid-kit"];
  const checked = checklistIds.reduce((sum, id) => {
    const state = loadJson<{ checked?: Record<string, boolean> }>(`checklist:${id}`, {});
    return sum + Object.values(state.checked ?? {}).filter(Boolean).length;
  }, 0);
  const familyReady = Boolean(vault.familyContacts || vault.medicalIds || vault.rallyPoints);
  const vaultReady = Boolean(vault.rallyPoints || vault.pmrChannel || vault.notes || vault.radio);
  return (
    <section className="panel personal-status">
      <p className="kicker">Personal backup</p>
      <div className="status-grid">
        <a href="#/checklists"><strong>Checklists</strong><span>{checked ? `${checked} items ticked` : "None ticked yet"}</span></a>
        <a href="#/family-card"><strong>Family card</strong><span>{familyReady ? "Details saved on this device" : "Not filled in yet"}</span></a>
        <a href="#/vault"><strong>Field Vault</strong><span>{vaultReady ? "Backup notes saved" : "No rally point or notes yet"}</span></a>
      </div>
    </section>
  );
}

function ActNowHub() {
  const vault = loadJson<Partial<VaultData>>("vault", {});
  const rally = vault.rallyPoints?.trim();
  const channel = vault.pmrChannel?.trim();
  const [gridDown] = useGridDown();
  return (
    <div>
      <h1>Act Now</h1>
      <GridDownToggle />
      <section className="panel first-minute">
        <p className="kicker">First 60 seconds</p>
        <ol className="steps">
          <li>Make the scene safe, then deal with the life threat in front of you.</li>
          {gridDown ? (
            <li>No signal. Start the hands-on care on the card that matches the emergency. Call 999 or 112 only if a signal returns.</li>
          ) : (
            <li>Call 999 or 112 and give the location first. If phones are dead, switch to no-signal mode and start hands-on care.</li>
          )}
          <li>Send someone for a kit, radio, or defibrillator if one is nearby.</li>
        </ol>
        <p>
          Rally point: <strong>{rally || "Not set in the Field Vault"}</strong>
          {" · "}
          PMR446: <strong>{channel || "No channel saved yet"}</strong>
        </p>
        <SignalHelp>
          <div className="toolbar">
            <a className="solid-btn" href="tel:999">Call 999</a>
            <a className="ghost-btn" href="#/guide/uk-emergency-help">999 / Rescue</a>
            <a className="ghost-btn" href="#/vault">Open Field Vault</a>
          </div>
        </SignalHelp>
        {gridDown && (
          <div className="toolbar">
            <a className="ghost-btn" href="#/vault">Open Field Vault</a>
            <a className="ghost-btn" href="#/guide/prolonged-field-care">Prolonged field care</a>
          </div>
        )}
      </section>
      <div className="card-grid">
        {protocols.map((article) => (
          <a key={article.id} className="card" href={`#/protocol/${article.id}`}>
            <div className="meta"><span className="badge critical">critical</span></div>
            <h3>{article.title}</h3>
            <p className="first-action">{ACT_FIRST[article.id] ?? article.summary}</p>
          </a>
        ))}
        {ACT_GRID.map(([href, title, action]) => (
          <a key={href} className="card" href={href}>
            <div className="meta"><span className="badge critical">critical</span></div>
            <h3>{title}</h3>
            <p className="first-action">{action}</p>
          </a>
        ))}
        {!gridDown && (
          <a className="card" href="#/guide/uk-emergency-help">
            <div className="meta"><span className="badge critical">critical</span></div>
            <h3>999 / Rescue</h3>
            <p className="first-action">Call 999 or 112. Give location, then say what happened.</p>
          </a>
        )}
      </div>
      {gridDown && (
        <details className="grid-down-secondary">
          <summary>If a signal returns: 999 / Rescue</summary>
          <p><a href="#/guide/uk-emergency-help">Open the 999 and rescue guide</a></p>
        </details>
      )}
    </div>
  );
}

export default function App() {
  const { path, parts } = useHashRoute();
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [region, setRegion] = useState<RegionId>(() => loadRegion());
  const profile = regionProfile(region);
  const [searchOpen, setSearchOpen] = useState(false);
  const [installOpen, setInstallOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [updateReady, setUpdateReady] = useState(() => updateIsPending());
  const [imports, setImports] = useState<ImportedDoc[]>([]);
  const docs = useMemo(() => {
    const base = buildSearchDocs();
    for (const item of imports) {
      base.push({
        id: item.id,
        title: item.name,
        kind: "manual",
        domain: "import",
        severity: "routine",
        href: `#/library/import/${item.id}`,
        summary: "Imported personal manual stored on this device.",
        text: item.text.slice(0, 12000),
        tags: ["import", item.kind, "manual"],
      });
    }
    return base;
  }, [imports]);

  useEffect(() => {
    listImportedDocs().then(setImports).catch(() => setImports([]));
  }, [path]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveTheme(theme);
    const themeColor = theme === "daylight" ? "#f4efe4" : theme === "night" ? "#000000" : "#10140f";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColor);
  }, [theme]);

  useEffect(() => {
    saveRegion(region);
  }, [region]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => subscribeAppUpdate(() => setUpdateReady(updateIsPending())), []);

  useEffect(() => {
    setMenuOpen(false);
    setInstallOpen(false);
    const focused =
      (parts[0] === "remedies" && parts[1]) ||
      (parts[0] === "games" && parts[2]);
    if (!focused) window.scrollTo(0, 0);
  }, [path]);

  const nav = [
    ["#/", "Home"],
    ["#/map", "Map"],
    ["#/medical", "Medical"],
    ["#/medicines", "Medicines"],
    ["#/coastal", "Coast"],
    ["#/freshwater", "Freshwater"],
    ["#/hygiene", "Hygiene"],
    ["#/winter", "Winter"],
    ["#/security", "Security"],
    ["#/scenarios", "Scenarios"],
    ["#/guide/offgrid-comms", "Comms"],
    ["#/radio", "Radio"],
    ["#/survival", "Survival Pack"],
    ["#/remedies", "Remedies"],
    ["#/games", "Games"],
    ["#/guide/offgrid-power-devices", "Power"],
    ["#/cooking", "Cooking"],
    ["#/growing", "Growing"],
    ["#/storage", "Storage"],
    ["#/fungi", "Fungi"],
    ["#/plants", "Plants"],
    ["#/encyclopedia", "Encyclopedia"],
    ["#/essentials", "Essentials"],
    ["#/playbooks", "Playbooks"],
    ["#/library", "Library"],
    ["#/tools", "Tools"],
    ["#/checklists", "Checklists"],
    ["#/vault", "Vault"],
    ["#/settings", "Settings"],
  ] as const;

  let page: ReactNode = null;
  if (parts.length === 0) {
    page = (
      <>
        <section className="hero">
          <div className="panel hero-brand">
            <img className="hero-logo" src={assetUrl("/images/logo.webp")} alt="UK Offline Survival Guide" width="160" height="160" />
            <div>
            <p className="kicker">Offline UK and Ireland field manual</p>
            <h1>UK Offline Survival Guide</h1>
            <p className="lede lede-full">
              A self-contained guide to surviving in Britain and Ireland, with a tactical map, off-grid comms, a medical library, medicines guidance, and coastal, freshwater, plant, and fungi libraries. Once loaded, it works with the internet gone.
            </p>
            <p className="lede lede-short">Britain and Ireland, offline.</p>
            <div className="home-chip-groups">
              <div>
                <p className="kicker">Act Now</p>
                <div className="toolbar home-actions">
                  <a className="solid-btn" href="#/act">Act Now</a>
                  <a className="ghost-btn" href="#/medical">Medical library</a>
                  <a className="ghost-btn" href="#/medicines">Medicines & insulin</a>
                  <a className="ghost-btn" href="#/tools/wizard">What is your situation?</a>
                  <a className="ghost-btn" href="#/guide/uk-emergency-help">999 / Rescue</a>
                </div>
              </div>
              <div>
                <p className="kicker">Field</p>
                <div className="toolbar home-actions">
                  <a className="solid-btn" href="#/map">Tactical map</a>
                  <a className="ghost-btn" href="#/coastal">Coast & region</a>
                  <a className="ghost-btn" href="#/plants">Plants</a>
                  <a className="ghost-btn" href="#/survival">Survival pack</a>
                  <a className="ghost-btn" href="#/guide/offgrid-comms">Off-grid comms</a>
                  <a className="ghost-btn" href="#/radio">FM & AM radio</a>
                </div>
              </div>
              <div>
                <p className="kicker">House</p>
                <div className="toolbar home-actions">
                  <a className="ghost-btn" href="#/hygiene">Hygiene</a>
                  <a className="ghost-btn" href="#/winter">Winter</a>
                  <a className="ghost-btn" href="#/scenarios">Scenarios</a>
                  <a className="ghost-btn" href="#/guide/offgrid-power-devices">Off-grid power</a>
                  <a className="ghost-btn" href="#/storage">Food storage</a>
                </div>
              </div>
              <div>
                <p className="kicker">Personal</p>
                <div className="toolbar home-actions">
                  <button className="ghost-btn" onClick={() => setInstallOpen(true)}>Save to Phone</button>
                  <a className="ghost-btn" href="#/family-card">Family card</a>
                  <a className="ghost-btn" href="#/checklists">Checklists</a>
                  <a className="ghost-btn" href="#/vault">Field Vault</a>
                  <a className="ghost-btn" href="#/remedies">Herbal remedies</a>
                  <a className="ghost-btn" href="#/games">Games & morale</a>
                  <a className="ghost-btn" href="#/essentials">50 essential topics</a>
                </div>
              </div>
            </div>
            </div>
          </div>
          <div className="home-quick">
            <a className="solid-btn" href="#/map">Map</a>
            <a className="ghost-btn" href="#/medical">Medical</a>
            <a className="ghost-btn" href="#/plants">Plants</a>
            <a className="ghost-btn" href="#/tools/wizard">Situation</a>
          </div>
          <button className="home-save-banner" type="button" onClick={() => setInstallOpen(true)}>Save to Phone</button>
          <OfflineBadge onSaveToPhone={() => setInstallOpen(true)} />
        </section>
        <HomeSeasonStrip />
        <HomePersonalStatus />
        <div className="uk-help">
          <a href="#/guide/uk-emergency-help"><strong>{profile.emergency}</strong><span>Life-threatening emergency</span></a>
          <a href="#/guide/uk-emergency-help"><strong>Urgent care</strong><span>{profile.urgent}</span></a>
          <a href="#/guide/uk-emergency-help"><strong>Rescue</strong><span>{profile.rescue}</span></a>
          <a href="#/playbook/flood"><strong>Floods</strong><span>Floodline 0345 988 1188 · {profile.flood}</span></a>
        </div>
        <section className="panel region-panel">
          <h2>{profile.label}</h2>
          <div className="region-pills" role="group" aria-label="Region">
            {REGIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={region === item.id ? "solid-btn" : "ghost-btn"}
                onClick={() => setRegion(item.id)}
              >
                {item.shortLabel}
              </button>
            ))}
          </div>
          <p>{profile.climate}</p>
          <ul className="bullets">{profile.hazards.map((item) => <li key={item}>{item}</li>)}</ul>
          <p><strong>Rescue:</strong> {profile.rescue}</p>
          <p><strong>Weather:</strong> {profile.weather}</p>
          <p>{profile.growing}</p>
        </section>
        <SaveToPhoneCard />
        <div className="card-grid home-topic-grid">
          {domains.map((domain) => (
            <a key={domain.id} className="card" href={domain.id === "playbooks" ? "#/playbooks" : `#/encyclopedia/${domain.id}`}>
              <span className="card-icon" aria-hidden="true">{topicIcon(domain.id)}</span>
              <h3>{domain.title}</h3>
              <p>{domain.blurb}</p>
            </a>
          ))}
          <a className="card" href="#/library">
            <span className="card-icon" aria-hidden="true">{topicIcon("library")}</span>
            <h3>Reference Library</h3>
            <p>Public-domain manuals and open-license field references.</p>
          </a>
          <a className="card" href="#/map">
            <span className="card-icon" aria-hidden="true">{topicIcon("map")}</span>
            <h3>Tactical Map</h3>
            <p>Offline UK and Ireland map with pins, grid references, and distance.</p>
          </a>
          <a className="card" href="#/guide/offgrid-comms">
            <span className="card-icon" aria-hidden="true">{topicIcon("comms")}</span>
            <h3>Off-Grid Comms</h3>
            <p>Contact people with no internet: PMR446, Meshtastic, VHF, and rally points.</p>
          </a>
          <a className="card" href="#/guide/offgrid-power-devices">
            <span className="card-icon" aria-hidden="true">{topicIcon("power")}</span>
            <h3>Off-Grid Power</h3>
            <p>Portable solar, power banks, and long-battery devices for keeping a phone alive.</p>
          </a>
          <a className="card" href="#/coastal">
            <span className="card-icon" aria-hidden="true">{topicIcon("coastal")}</span>
            <h3>Coastal & Regional Survival</h3>
            <p>Fishing, tides, baits, and hazards for the selected region.</p>
          </a>
          <a className="card" href="#/cooking">
            <span className="card-icon" aria-hidden="true">{topicIcon("cooking")}</span>
            <h3>Zero-Power Cooking</h3>
            <p>Gas, clay and pit ovens, rocket stoves, haybox, and cold-food stages.</p>
          </a>
          <a className="card" href="#/growing">
            <span className="card-icon" aria-hidden="true">{topicIcon("growing")}</span>
            <h3>Survival Crops</h3>
            <p>Fast leaves, potatoes, winter greens, and regional growing notes.</p>
          </a>
          <a className="card" href="#/storage">
            <span className="card-icon" aria-hidden="true">{topicIcon("storage")}</span>
            <h3>Food Storage & Canning</h3>
            <p>Long-life staples, Mylar bags, Kilner jars, and UK bulk buying.</p>
          </a>
          <a className="card" href="#/guide/seawater-still-salt">
            <span className="card-icon" aria-hidden="true">{topicIcon("water")}</span>
            <h3>Seawater Stills & Sea Salt</h3>
            <p>Distil seawater and harvest salt. Never drink the sea.</p>
          </a>
          <a className="card" href="#/medical">
            <span className="card-icon" aria-hidden="true">{topicIcon("medical")}</span>
            <h3>Medical Library</h3>
            <p>Photographed injury and illness: what to look for, what you can do, and when to call 999.</p>
          </a>
          <a className="card" href="#/medicines">
            <span className="card-icon" aria-hidden="true">{topicIcon("medicine")}</span>
            <h3>Medicines & Insulin</h3>
            <p>What people who need pharmaceuticals do if supply stops. No homemade insulin.</p>
          </a>
          <a className="card" href="#/plants">
            <span className="card-icon" aria-hidden="true">{topicIcon("plants")}</span>
            <h3>UK Plant Library</h3>
            <p>Photographs, benefits, seasons, and deadly lookalikes.</p>
          </a>
          <a className="card" href="#/survival">
            <span className="card-icon" aria-hidden="true">{topicIcon("shelter")}</span>
            <h3>All-Scenarios Survival Pack</h3>
            <p>Childbirth, dental care, animals, vehicles, water, food, weather, and morale.</p>
          </a>
          <a className="card" href="#/radio">
            <span className="card-icon" aria-hidden="true">{topicIcon("comms")}</span>
            <h3>FM, AM & Long-Wave Radio</h3>
            <p>Repair a set, build a crystal radio, and boost reception.</p>
          </a>
          <a className="card" href="#/remedies">
            <span className="card-icon" aria-hidden="true">{topicIcon("plants")}</span>
            <h3>Natural & Herbal Remedies</h3>
            <p>Preparation ratios, ailment lookup, cautions, and red flags.</p>
          </a>
          <a className="card" href="#/games">
            <span className="card-icon" aria-hidden="true">♟</span>
            <h3>Entertainment & Games</h3>
            <p>Spoken games, card rules, drawable boards, and riddles. Reference only.</p>
          </a>
          <a className="card" href="#/essentials">
            <span className="card-icon" aria-hidden="true">{topicIcon("selfsufficiency")}</span>
            <h3>50 Essential Topics</h3>
            <p>Craft, pantry, fieldcraft, trauma care, and reference tables for Britain and Ireland.</p>
          </a>
          <a className="card" href="#/fungi">
            <span className="card-icon" aria-hidden="true">{topicIcon("fungi")}</span>
            <h3>UK Mushroom Library</h3>
            <p>Edible fungi and deadly lookalikes, with side-by-side photos.</p>
          </a>
          <a className="card" href="#/coast">
            <span className="card-icon" aria-hidden="true">{topicIcon("coastal")}</span>
            <h3>Coastal Fish & Shellfish</h3>
            <p>Photographed shore species with marks, bait, and season.</p>
          </a>
          <a className="card" href="#/freshwater">
            <span className="card-icon" aria-hidden="true">{topicIcon("food")}</span>
            <h3>Inland Fish & Crayfish</h3>
            <p>Trout, perch, pike, carp, roach, eels, and signal crayfish.</p>
          </a>
          <a className="card" href="#/hygiene">
            <span className="card-icon" aria-hidden="true">{topicIcon("sanitation")}</span>
            <h3>Sanitation & Hygiene</h3>
            <p>Twin-bucket toilets, soap, laundry, care hygiene, and pest-proof stores.</p>
          </a>
          <a className="card" href="#/winter">
            <span className="card-icon" aria-hidden="true">{topicIcon("winter")}</span>
            <h3>Winter Without Power</h3>
            <p>One-room heat, carbon monoxide rules, and freeze protection.</p>
          </a>
          <a className="card" href="#/security">
            <span className="card-icon" aria-hidden="true">{topicIcon("security")}</span>
            <h3>Security & Barter</h3>
            <p>Door hardening, light discipline, trade, and mutual aid.</p>
          </a>
          <a className="card" href="#/homestead">
            <span className="card-icon" aria-hidden="true">{topicIcon("food")}</span>
            <h3>Livestock & Field Repairs</h3>
            <p>Hens, rabbits, pets, bicycles, boots, and field glues.</p>
          </a>
          <a className="card" href="#/scenarios">
            <span className="card-icon" aria-hidden="true">{topicIcon("scenarios")}</span>
            <h3>Extreme Scenarios</h3>
            <p>Fallout, chemical smoke, floods, heatwave, and bug-in or bug-out.</p>
          </a>
          <a className="card" href="#/family-card">
            <span className="card-icon" aria-hidden="true">{topicIcon("vault")}</span>
            <h3>Family Emergency Card</h3>
            <p>Print a one-page paper backup from the Field Vault.</p>
          </a>
          <a className="card" href="#/checklists">
            <span className="card-icon" aria-hidden="true">☑</span>
            <h3>Checklists</h3>
            <p>Bug-out, get-home, stockpile, and first aid.</p>
          </a>
          <a className="card" href="#/vault">
            <span className="card-icon" aria-hidden="true">{topicIcon("vault")}</span>
            <h3>Field Vault</h3>
            <p>Notes, rally points, radio frequencies, and backups.</p>
          </a>
        </div>
      </>
    );
  } else if (parts[0] === "act") {
    page = <ActNowHub />;
  } else if (parts[0] === "encyclopedia") {
    const domain = parts[1] === "cornwall" ? "coastal" : parts[1];
    const list = domain ? guides.filter((article) => article.domain === domain) : guides;
    page = (
      <div>
        <h1>{domain ? domains.find((item) => item.id === domain)?.title ?? "Encyclopedia" : "Encyclopedia"}</h1>
        <div className="toolbar">
          <a className="solid-btn" href="#/essentials">Open the 50 essential topics</a>
        </div>
        <div className="filters">
          <a className="ghost-btn" href="#/encyclopedia">All</a>
          {domains.filter((item) => item.id !== "playbooks").map((item) => (
            <a key={item.id} className="ghost-btn" href={`#/encyclopedia/${item.id}`}>{item.title}</a>
          ))}
        </div>
        {domain === "selfsufficiency" && (
          <div className="toolbar">
            <a className="solid-btn" href="#/guide/field-tools-blades">Field tools, blades & sharpening</a>
            <a className="ghost-btn" href="#/guide/clay-pit-bbq">Clay ovens, pit ovens & BBQs</a>
            <a className="ghost-btn" href="#/guide/cordage">Cordage</a>
            <a className="ghost-btn" href="#/guide/offgrid-power-devices">Off-grid power</a>
          </div>
        )}
        {domain === "cooking" && (
          <div className="toolbar">
            <a className="solid-btn" href="#/cooking">Open cooking hub</a>
            <a className="ghost-btn" href="#/guide/clay-pit-bbq">Clay ovens, pit ovens & BBQs</a>
          </div>
        )}
        {domain === "medicine" && (
          <div className="toolbar">
            <a className="solid-btn" href="#/medical">Open medical library</a>
            <a className="ghost-btn" href="#/guide/prolonged-field-care">Prolonged field care</a>
            <a className="ghost-btn" href="#/medicines">Medicines when supply stops</a>
            <a className="ghost-btn" href="#/guide/insulin-no-supply">Insulin with no supply</a>
            <a className="ghost-btn" href="#/guide/emergency-childbirth">Emergency childbirth</a>
            <a className="ghost-btn" href="#/remedies">Herbal remedies</a>
          </div>
        )}
        {domain === "navigation" && (
          <div className="toolbar">
            <a className="solid-btn" href="#/radio">FM and AM radio</a>
            <a className="ghost-btn" href="#/guide/zero-gps-navigation">Zero-GPS navigation</a>
            <a className="ghost-btn" href="#/guide/uk-weather-forecasting">Weather without internet</a>
          </div>
        )}
        <div className="card-grid">
          {list.map((article) => (
            <a key={article.id} className="card" href={`#/guide/${article.id}`}>
              <div className="meta"><span className={`badge ${article.severity}`}>{article.severity}</span><span>{article.domain}</span></div>
              <h3>{article.title}</h3>
              <p>{article.summary}</p>
            </a>
          ))}
        </div>
      </div>
    );
  } else if (parts[0] === "playbooks") {
    page = (
      <div>
        <h1>Scenario Playbooks</h1>
        <div className="card-grid">
          {playbooks.map((article) => (
            <a key={article.id} className="card" href={`#/playbook/${article.id}`}>
              <div className="meta"><span className={`badge ${article.severity}`}>{article.severity}</span></div>
              <h3>{article.title}</h3>
              <p>{article.summary}</p>
            </a>
          ))}
        </div>
      </div>
    );
  } else if ((parts[0] === "guide" || parts[0] === "playbook" || parts[0] === "protocol") && parts[1]) {
    const article = findArticle(parts[1]);
    page = !article ? <p>Article not found.</p>
      : article.id === "uk-emergency-help" ? <ArticleView article={article} banner={<EmergencyHelpBanner />} />
      : article.id === "act-severe-bleeding" ? <ArticleView article={article} banner={<BleedingActions photo />} />
      : article.id === "act-cpr-choking" ? <ArticleView article={article} banner={<CprTool compact />} />
      : <ArticleView article={article} />;
  } else if (parts[0] === "library" && parts[1] === "import" && parts[2]) {
    const imported = imports.find((item) => item.id === parts[2]);
    page = imported ? (
      <article className="article">
        <div className="meta"><span>{imported.kind}</span><span>stored on this device</span></div>
        <h1>{imported.name}</h1>
        <div className="library-text">{imported.text}</div>
      </article>
    ) : <p>Imported manual not found.</p>;
  } else if (parts[0] === "library" && parts[1] && parts[2]) {
    const volume = library.find((item) => item.id === parts[1]);
    const chapter = volume?.chapters.find((item) => item.id === parts[2]);
    page = volume && chapter ? (
      <article className="article">
        <div className="meta"><span>{volume.license}</span></div>
        <h1>{chapter.title}</h1>
        <p className="lede">{volume.title} · {volume.author}</p>
        <p className="disclaimer">{volume.attribution}{volume.note ? ` ${volume.note}` : ""}</p>
        <div className="library-text">{chapter.text}</div>
      </article>
    ) : <p>Chapter not found.</p>;
  } else if (parts[0] === "library" && parts[1]) {
    const volume = library.find((item) => item.id === parts[1]);
    page = volume ? (
      <div>
        <h1>{volume.title}</h1>
        <p className="lede">{volume.author}{volume.year ? ` · ${volume.year}` : ""}</p>
        <p className="disclaimer">{volume.attribution}</p>
        <div className="card-grid">
          {volume.chapters.map((chapter) => (
            <a key={chapter.id} className="card" href={`#/library/${volume.id}/${chapter.id}`}>
              <h3>{chapter.title}</h3>
              <p>{chapter.text.slice(0, 140)}…</p>
            </a>
          ))}
        </div>
      </div>
    ) : <p>Volume not found.</p>;
  } else if (parts[0] === "library") {
    page = (
      <div>
        <h1>Reference Library</h1>
        <p className="lede lede-full">Public-domain and open-license manuals bundled for offline reading. US agency leaflets are kept out of the main UK library. Historical texts are labelled; use the UK guides for current British practice.</p>
        <p className="lede lede-short">Public-domain and open-license manuals, stored for offline reading.</p>
        <div className="card-grid">
          {library.map((volume) => (
            <a key={volume.id} className="card" href={`#/library/${volume.id}`}>
              <div className="meta"><span>{volume.kind}</span><span>{volume.chapters.length} {volume.chapters.length === 1 ? "chapter" : "chapters"}</span></div>
              <h3>{volume.title}</h3>
              <p>{volume.author}</p>
            </a>
          ))}
        </div>
        <ImporterPanel onChange={setImports} />
      </div>
    );
  } else if ((parts[0] === "plants" || parts[0] === "plant") && parts[1] && parts[2] === "vs" && parts[3]) {
    page = <PlantDetail id={parts[1]} compareId={parts[3]} />;
  } else if ((parts[0] === "plants" || parts[0] === "plant") && parts[1]) {
    page = <PlantDetail id={parts[1]} />;
  } else if (parts[0] === "plants") {
    page = <PlantLibrary />;
  } else if (parts[0] === "fungi" && parts[1] && parts[2] === "vs" && parts[3]) {
    page = <FungusDetail id={parts[1]} compareId={parts[3]} />;
  } else if (parts[0] === "fungi" && parts[1]) {
    page = <FungusDetail id={parts[1]} />;
  } else if (parts[0] === "fungi") {
    page = <FungiLibrary />;
  } else if (parts[0] === "coast" && parts[1] && parts[2] === "vs" && parts[3]) {
    page = <CoastDetail id={parts[1]} compareId={parts[3]} />;
  } else if (parts[0] === "coast" && parts[1]) {
    page = <CoastDetail id={parts[1]} />;
  } else if (parts[0] === "coast") {
    page = <CoastLibrary />;
  } else if (parts[0] === "freshwater" && parts[1]) {
    page = <FreshwaterDetail id={parts[1]} />;
  } else if (parts[0] === "freshwater") {
    page = <FreshwaterLibrary />;
  } else if (parts[0] === "medical" && parts[1]) {
    page = <MedicalDetail id={parts[1]} />;
  } else if (parts[0] === "medical") {
    page = <MedicalLibrary />;
  } else if (parts[0] === "medicines" && parts[1]) {
    page = <MedicineDetail id={parts[1]} />;
  } else if (parts[0] === "medicines") {
    page = <MedicinesLibrary />;
  } else if (parts[0] === "map") {
    page = <TacticalMap region={region} />;
  } else if (parts[0] === "coastal" || parts[0] === "cornwall") {
    page = <CoastalHub region={region} />;
  } else if (parts[0] === "cooking") {
    page = <CookingHub />;
  } else if (parts[0] === "growing") {
    page = <GrowingHub region={region} />;
  } else if (parts[0] === "storage" && parts[1] === "foods") {
    page = <FoodStoreList />;
  } else if (parts[0] === "storage") {
    page = <StorageHub />;
  } else if (parts[0] === "hygiene") page = <HygieneHub />;
  else if (parts[0] === "winter") page = <WinterHub region={region} />;
  else if (parts[0] === "security") page = <SecurityHub />;
  else if (parts[0] === "homestead") page = <HomesteadHub />;
  else if (parts[0] === "scenarios") page = <ScenariosHub region={region} />;
  else if (parts[0] === "survival") page = <SurvivalPackHub region={region} />;
  else if (parts[0] === "essentials") page = <EssentialsHub region={region} sectionId={parts[1]} />;
  else if (parts[0] === "radio") page = <RadioHub region={region} />;
  else if (parts[0] === "remedies") page = <RemediesLibrary focusId={parts[1]} />;
  else if (parts[0] === "games" && parts[1] === "spoken") page = <SpokenGamesPage focusId={parts[2]} />;
  else if (parts[0] === "games" && parts[1] === "cards") page = <CardGamesPage focusId={parts[2]} />;
  else if (parts[0] === "games" && parts[1] === "boards") page = <BoardGamesPage focusId={parts[2]} />;
  else if (parts[0] === "games" && parts[1] === "riddles") page = <RiddlesPage />;
  else if (parts[0] === "games") page = <GamesHub />;
  else if (parts[0] === "family-card") page = <FamilyCardPage />;
  else if (parts[0] === "tools" && parts[1] === "water") page = <WaterTool />;
  else if (parts[0] === "tools" && parts[1] === "morse") page = <MorseTool />;
  else if (parts[0] === "tools" && parts[1] === "knots") page = <KnotGuide />;
  else if (parts[0] === "tools" && parts[1] === "wizard") page = <WizardTool />;
  else if (parts[0] === "tools" && parts[1] === "ration") page = <RationTool />;
  else if (parts[0] === "tools" && parts[1] === "sun") page = <SunTool region={region} />;
  else if (parts[0] === "tools" && parts[1] === "cpr") page = <CprTool />;
  else if (parts[0] === "tools" && parts[1] === "convert") page = <ConvertTool />;
  else if (parts[0] === "tools") {
    page = (
      <div>
        <h1>Field Tools</h1>
        <div className="card-grid">
          <a className="card" href="#/tools/water"><h3>Water calculator</h3><p>Bleach, boiling, hydration.</p></a>
          <a className="card" href="#/tools/morse"><h3>Morse signaler</h3><p>Translate, tone, and flash.</p></a>
          <a className="card" href="#/tools/knots"><h3>Knots & lashings</h3><p>Real rope photos and step-by-step pictures.</p></a>
          <a className="card" href="#/guide/field-tools-blades"><h3>Field tools & sharpening</h3><p>Flint, scrap blades, hafting, and honing without a stone.</p></a>
          <a className="card" href="#/tools/wizard"><h3>Decision wizard</h3><p>What is your situation right now?</p></a>
          <a className="card" href="#/checklists"><h3>Checklists</h3><p>Bags, stockpile, first aid.</p></a>
          <a className="card" href="#/tools/ration"><h3>Ration calculator</h3><p>Plan supplies, or see how long your stock will last.</p></a>
          <a className="card" href="#/tools/sun"><h3>Sun, moon & tides</h3><p>Sunrise, solar noon, daylight, and spring or neap tendency.</p></a>
          <a className="card" href="#/tools/cpr"><h3>CPR & casualty timers</h3><p>100–120 BPM metronome, 30:2 or hands-only, tourniquet time, and vitals log.</p></a>
          <a className="card" href="#/tools/convert"><h3>Units & OS grid</h3><p>Metric conversions and 6- or 8-figure grid references.</p></a>
          <a className="card" href="#/family-card"><h3>Family emergency card</h3><p>Print a one-page paper backup.</p></a>
          <a className="card" href="#/vault"><h3>Field vault</h3><p>Notes, radio, backup.</p></a>
        </div>
      </div>
    );
  } else if (parts[0] === "checklists") page = <ChecklistTool listId={parts[1]} />;
  else if (parts[0] === "vault") page = <VaultPage />;
  else if (parts[0] === "settings") {
    page = (
      <SettingsPage
        theme={theme}
        region={region}
        onTheme={setTheme}
        onRegion={setRegion}
        onSaveToPhone={() => setInstallOpen(true)}
      />
    );
  }
  else page = <p>Page not found. <a href="#/">Return home</a>.</p>;

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#/">
          <img className="brand-mark" src={assetUrl("/images/logo.webp")} alt="" width="42" height="42" />
          <div>
            <strong className="brand-full">UK OFFLINE SURVIVAL GUIDE</strong>
            <strong className="brand-short">UK Survival</strong>
            <span>SURVIVAL-DB · BRITAIN & IRELAND</span>
          </div>
        </a>
        <button className="search-launch" onClick={() => setSearchOpen(true)} aria-label="Search">
          <NavIcon name="search" />
          <span className="search-full">Search the offline corpus</span>
          <span className="search-short">Search</span>
          <kbd>Ctrl K</kbd>
        </button>
        <div className="top-actions">
          <label className="region-select">
            <span>Region</span>
            <select value={region} onChange={(event) => setRegion(event.target.value as RegionId)} aria-label="Region">
              {REGIONS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
          <button className="mode-btn" onClick={() => setTheme(theme === "tactical" ? "daylight" : theme === "daylight" ? "night" : "tactical")} aria-label="Cycle display mode">
            {theme === "tactical" ? "Tactical" : theme === "daylight" ? "Daylight" : "Night"}
          </button>
          <button className="ghost-btn save-launch" type="button" aria-label="Save to Phone" onClick={() => setInstallOpen(true)}>Save</button>
          <button className="ghost-btn menu-launch" type="button" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            <NavIcon name="menu" />
            <span className="menu-label">Menu</span>
          </button>
          <a className="solid-btn act-launch" href="#/act">Act Now</a>
        </div>
      </header>
      <AppDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onSaveToPhone={() => setInstallOpen(true)}
        region={region}
        theme={theme}
        onRegion={setRegion}
        onTheme={setTheme}
        onSearch={() => setSearchOpen(true)}
      />
      {updateReady && (
        <div className="update-toast" role="status">
          <span>New version ready — Tap to update</span>
          <button className="solid-btn" type="button" onClick={() => { applyAppUpdate().catch(() => window.location.reload()); }}>Update</button>
        </div>
      )}
      <div className="act-strip">
        <span className="act-label">ACT NOW</span>
        {ACT_NOW.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
      </div>
      <div className="layout">
        <nav className="sidenav">
          <div className="nav-label">MANUAL</div>
          {nav.map(([href, label]) => (
            <a key={href} href={href} className={path === href.slice(1) || (href !== "#/" && path.startsWith(href.slice(1))) ? "active" : ""}>
              {label}
            </a>
          ))}
          <div className="nav-label">DISPLAY</div>
          <button className="ghost-btn" style={{ width: "100%", marginTop: "0.3rem" }} onClick={() => setTheme("tactical")}>Tactical Dark</button>
          <button className="ghost-btn" style={{ width: "100%", marginTop: "0.3rem" }} onClick={() => setTheme("daylight")}>Daylight Field</button>
          <button className="ghost-btn" style={{ width: "100%", marginTop: "0.3rem" }} onClick={() => setTheme("night")}>Red-Light Night</button>
        </nav>
        <main className="main">{page}</main>
      </div>
      <footer className="footer">
        UK Offline Survival Guide (Survival-DB) · bundled public-domain and open-license references · offline map and photographs stored locally · no runtime network required after first load.
        {" "}Corpus: {allArticles.length} articles, {library.length} library volumes.
      </footer>
      <nav className="bottom-nav">
        <a href="#/" className={parts.length === 0 ? "active" : ""}><NavIcon name="home" /><span>Home</span></a>
        <a href="#/act" className={parts[0] === "act" || parts[0] === "protocol" ? "active" : ""}><NavIcon name="act" /><span>Act Now</span></a>
        <a href="#/map" className={parts[0] === "map" ? "active" : ""}><NavIcon name="map" /><span>Map</span></a>
        <button type="button" className={menuOpen || parts[0] === "settings" ? "active" : ""} onClick={() => setMenuOpen(true)}><NavIcon name="guides" /><span>Guides</span></button>
        <a href="#/tools" className={parts[0] === "tools" || parts[0] === "checklists" || parts[0] === "vault" || parts[0] === "family-card" ? "active" : ""}><NavIcon name="tools" /><span>Tools</span></a>
      </nav>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} docs={docs} />
      <SaveToPhoneModal open={installOpen} onClose={() => setInstallOpen(false)} />
    </div>
  );
}
