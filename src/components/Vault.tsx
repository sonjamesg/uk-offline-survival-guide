import { useEffect, useState } from "react";
import { allArticles, corpusStats, library } from "../data";
import { loadJson, saveJson } from "../lib/storage";
import { loadPins } from "../lib/pins";
import { ImporterPanel } from "./Importer";

export interface VaultData {
  notes: string;
  rallyPoints: string;
  radio: string;
  bookmarks: string[];
  familyContacts: string;
  medicalIds: string;
  pmrChannel: string;
  checkIn: string;
  gridRefs: string;
}

const emptyVault: VaultData = {
  notes: "",
  rallyPoints: "",
  radio: "",
  bookmarks: [],
  familyContacts: "",
  medicalIds: "",
  pmrChannel: "",
  checkIn: "",
  gridRefs: "",
};

export function safeBookmarkHref(href: string) {
  const value = href.trim();
  if (/^#\/[A-Za-z0-9/_?=&.%-]*$/.test(value)) return value;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    return null;
  }
  return null;
}

function safeBookmarks(bookmarks: string[] | undefined) {
  return (bookmarks ?? []).map((href) => safeBookmarkHref(href)).filter((href): href is string => Boolean(href));
}

export function VaultPage() {
  const [vault, setVault] = useState<VaultData>(() => {
    const stored = loadJson("vault", emptyVault);
    return { ...emptyVault, ...stored, bookmarks: safeBookmarks(stored.bookmarks) };
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    saveJson("vault", vault);
  }, [vault]);

  function download(filename: string, content: string, type: string) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function exportBackup() {
    const pins = await loadPins();
    download(
      "survival-db-vault.json",
      JSON.stringify({ exportedAt: new Date().toISOString(), vault, checklists: collectChecklists(), pins }, null, 2),
      "application/json",
    );
    setMessage("Vault backup downloaded, including tactical map pins.");
  }

  function exportArchive() {
    const archive = {
      name: "Survival-DB portable archive",
      exportedAt: new Date().toISOString(),
      stats: corpusStats,
      articles: allArticles,
      library: library.map((volume) => ({
        id: volume.id,
        title: volume.title,
        attribution: volume.attribution,
        license: volume.license,
        chapters: volume.chapters,
      })),
      vault,
    };
    download("survival-db-archive.json", JSON.stringify(archive), "application/json");
    setMessage("Portable knowledge archive downloaded.");
  }

  function importBackup(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as { vault?: VaultData };
        if (!parsed.vault) throw new Error("No vault data");
        setVault({ ...emptyVault, ...parsed.vault, bookmarks: safeBookmarks(parsed.vault.bookmarks) });
        setMessage("Backup imported.");
      } catch {
        setMessage("Import failed. Use a Survival-DB vault JSON file.");
      }
    };
    reader.readAsText(file);
  }

  return (
    <div>
      <p className="kicker">Personal</p>
      <h1>Field Notes & Offline Vault</h1>
      <p className="lede">Notes stay on this device. Export a backup before you change phones or clear storage.</p>
      <div className="toolbar">
        <a className="solid-btn" href="#/family-card">Print 1-page family emergency card</a>
      </div>
      <div className="grid-2">
        <section className="panel">
          <h2>Notes</h2>
          <textarea value={vault.notes} onChange={(e) => setVault({ ...vault, notes: e.target.value })} />
          <h2>Family contacts</h2>
          <textarea value={vault.familyContacts} onChange={(e) => setVault({ ...vault, familyContacts: e.target.value })} placeholder="Names, phone numbers, who collects the children" />
          <h2>Blood types, allergies, medicines</h2>
          <textarea value={vault.medicalIds} onChange={(e) => setVault({ ...vault, medicalIds: e.target.value })} placeholder="Blood group, allergies, regular medicines" />
          <h2>Rally points</h2>
          <textarea value={vault.rallyPoints} onChange={(e) => setVault({ ...vault, rallyPoints: e.target.value })} />
          <h2>Key grid references</h2>
          <textarea value={vault.gridRefs} onChange={(e) => setVault({ ...vault, gridRefs: e.target.value })} placeholder="Home, rally point, water source" />
        </section>
        <section className="panel">
          <h2>PMR446 channel</h2>
          <input type="text" value={vault.pmrChannel} onChange={(e) => setVault({ ...vault, pmrChannel: e.target.value })} placeholder="e.g. channel 8" />
          <h2>3-3-3 check-in schedule</h2>
          <textarea value={vault.checkIn} onChange={(e) => setVault({ ...vault, checkIn: e.target.value })} placeholder="Channel, minutes past the hour, number of tries" />
          <h2>Local radio frequencies</h2>
          <textarea value={vault.radio} onChange={(e) => setVault({ ...vault, radio: e.target.value })} />
          <h2>Bookmarks</h2>
          {vault.bookmarks.length === 0 && <p>No bookmarks yet. Open a guide and bookmark it.</p>}
          <ul>
            {vault.bookmarks.map((href) => {
              const safe = safeBookmarkHref(href);
              return <li key={href}>{safe ? <a href={safe}>{safe}</a> : <span>Blocked unsafe bookmark</span>}</li>;
            })}
          </ul>
          <div className="toolbar">
            <button className="solid-btn" onClick={exportBackup}>Export JSON backup</button>
            <button className="ghost-btn" onClick={exportArchive}>Download portable archive</button>
            <label className="ghost-btn">
              Import JSON
              <input
                type="file"
                accept="application/json"
                hidden
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) importBackup(file);
                }}
              />
            </label>
          </div>
          {message && <p>{message}</p>}
        </section>
      </div>
      <ImporterPanel />
    </div>
  );
}

function collectChecklists() {
  const out: Record<string, unknown> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith("survival-db:checklist:")) {
      out[key] = localStorage.getItem(key);
    }
  }
  return out;
}

export function toggleBookmark(href: string) {
  const safe = safeBookmarkHref(href);
  if (!safe) return false;
  const vault = loadJson<VaultData>("vault", emptyVault);
  vault.bookmarks = safeBookmarks(vault.bookmarks);
  const exists = vault.bookmarks.includes(safe);
  href = safe;
  vault.bookmarks = exists ? vault.bookmarks.filter((item) => item !== href) : [...vault.bookmarks, href];
  saveJson("vault", vault);
  return !exists;
}
