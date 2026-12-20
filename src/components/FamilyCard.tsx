import { useEffect, useState } from "react";
import { loadJson, saveJson } from "../lib/storage";
import { loadPins } from "../lib/pins";
import { gridLabel } from "../lib/geo";
import type { VaultData } from "./Vault";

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

export function FamilyCardPage() {
  const [vault, setVault] = useState<VaultData>(() => ({ ...emptyVault, ...loadJson("vault", emptyVault) }));
  const [pinLines, setPinLines] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadPins()
      .then((pins) => {
        setPinLines(
          pins.slice(0, 8).map((pin) => `${pin.title || "Pin"}: ${pin.grid || gridLabel(pin.lat, pin.lon)}`),
        );
      })
      .catch(() => setPinLines([]));
  }, []);

  function update<K extends keyof VaultData>(key: K, value: VaultData[K]) {
    setVault((current) => {
      const next = { ...current, [key]: value };
      saveJson("vault", next);
      return next;
    });
    setSaved(true);
  }

  return (
    <div className="family-card-page">
      <div className="no-print">
        <p className="kicker">Paper backup</p>
        <h1>Family Emergency Plan & Wallet Card</h1>
        <p className="lede">
          Fill this in once. It saves on this device as you type, and the same details appear in the Field Vault. Print a one-page card and keep it where a dead battery cannot hide it.
        </p>
        <section className="panel family-form">
          <label>Family contacts<textarea value={vault.familyContacts} onChange={(event) => update("familyContacts", event.target.value)} /></label>
          <label>Blood types, allergies, medicines<textarea value={vault.medicalIds} onChange={(event) => update("medicalIds", event.target.value)} /></label>
          <label>Rally points<textarea value={vault.rallyPoints} onChange={(event) => update("rallyPoints", event.target.value)} /></label>
          <label>PMR446 channel<input type="text" value={vault.pmrChannel} onChange={(event) => update("pmrChannel", event.target.value)} /></label>
          <label>3-3-3 check-in<input type="text" value={vault.checkIn} onChange={(event) => update("checkIn", event.target.value)} /></label>
          <label>Other radio notes<textarea value={vault.radio} onChange={(event) => update("radio", event.target.value)} /></label>
          <label>Key grid references<textarea value={vault.gridRefs} onChange={(event) => update("gridRefs", event.target.value)} /></label>
          <label>Household notes<textarea value={vault.notes} onChange={(event) => update("notes", event.target.value)} /></label>
          <p>{saved ? "Saved on this device." : "Changes save as you type."}</p>
        </section>
        <div className="toolbar">
          <button className="solid-btn" onClick={() => window.print()}>Print 1-page family card</button>
          <a className="ghost-btn" href="#/vault">Open Field Vault</a>
        </div>
      </div>
      <article className="family-card">
        <header>
          <h1>UK Offline Survival Guide — Family Emergency Card</h1>
          <p>Printed {new Date().toLocaleDateString("en-GB")}. Keep with the household. Emergency: 999 or 112.</p>
        </header>
        <section>
          <h2>Family contacts</h2>
          <p>{vault.familyContacts || "Add names, phone numbers, and meeting contacts above."}</p>
        </section>
        <section>
          <h2>Blood types, allergies, medicines</h2>
          <p>{vault.medicalIds || "Add blood types, allergies, and regular medicines above."}</p>
        </section>
        <section>
          <h2>Rally points</h2>
          <p>{vault.rallyPoints || "Add a home rally point and a fallback rally point above."}</p>
        </section>
        <section>
          <h2>Radio check-in</h2>
          <p><strong>PMR446 channel:</strong> {vault.pmrChannel || "Not set"}</p>
          <p><strong>3-3-3 schedule:</strong> {vault.checkIn || "Not set. Example: channel 3, 3 minutes past each hour, 3 tries."}</p>
          <p><strong>Other radio notes:</strong> {vault.radio || "None saved."}</p>
        </section>
        <section>
          <h2>Key grid references</h2>
          <p>{vault.gridRefs || "Add home, rally, and water grid references above."}</p>
          {pinLines.length > 0 && (
            <ul>
              {pinLines.map((line) => <li key={line}>{line}</li>)}
            </ul>
          )}
        </section>
        <section>
          <h2>Household notes</h2>
          <p>{vault.notes || "No extra notes saved."}</p>
        </section>
      </article>
    </div>
  );
}
