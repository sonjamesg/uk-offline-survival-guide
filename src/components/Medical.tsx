import { useEffect, useMemo, useState } from "react";
import { medicalImages } from "../data";
import {
  findMedicalEntry,
  medicalCategoryLabel,
  medicalImagePath,
  medicalLibrary,
} from "../data/medical";
import { findArticle } from "../data";
import type { MedicalCategory, MedicalEntry, Severity, SpeciesImageMeta } from "../data/types";
import { FilterBar } from "./FilterBar";
import { BleedingActions } from "./EmergencyActions";
import { assetUrl } from "../lib/assetUrl";
import { CprTool } from "./FieldTools";
import { GRID_DOWN, gridDownCare } from "../data/gridDown";
import { useGridDown } from "../lib/gridDownMode";
import { GridDownPanel, GridDownToggle, SignalHelp } from "./GridDownCare";

const photos = medicalImages as Record<string, SpeciesImageMeta>;

const emergencyShortcuts = [
  ["cpr", "Not breathing"],
  ["severe-bleeding", "Severe bleeding"],
  ["choking", "Choking"],
  ["heart-attack", "Chest pain"],
  ["stroke", "Stroke"],
  ["anaphylaxis", "Anaphylaxis"],
  ["unconscious-breathing", "Unconscious"],
  ["sepsis", "Sepsis"],
] as const;

function useLightbox() {
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    if (!zoom) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoom(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);
  return { zoom, setZoom };
}

function severityClass(severity: Severity): string {
  return severity;
}

export function MedicalLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<MedicalCategory | "">("");
  const [severity, setSeverity] = useState<Severity | "">("");
  const [gridDown] = useGridDown();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return medicalLibrary.filter((item) => {
      if (category && item.category !== category) return false;
      if (severity && item.severity !== severity) return false;
      if (!q) return true;
      const care = GRID_DOWN[item.id];
      const careText = care
        ? `${care.position.join(" ")} ${care.handsOn.join(" ")} ${care.monitor.join(" ")} ${care.doNot.join(" ")} ${care.move.join(" ")}`
        : "";
      return `${item.name} ${item.summary} ${item.lookFor.join(" ")} ${item.whatToDo.join(" ")} ${item.callHelp} ${careText}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, category, severity]);

  return (
    <div>
      <p className="kicker">UK first aid and illness</p>
      <h1>Medical Library</h1>
      <p className="lede lede-short">Call 999 or 112 if you have signal and life is at risk. If phones are dead, open a condition and use the grid-down care.</p>
      <GridDownToggle />
      <p><a className="ghost-btn" href="#/guide/prolonged-field-care">Prolonged field care and vital signs</a></p>
      <div className="toolbar medical-shortcuts compact-shortcuts">
        {emergencyShortcuts.slice(0, 4).map(([id, label]) => (
          <a key={id} className="ghost-btn" href={`#/medical/${id}`}>{label}</a>
        ))}
        {!gridDown && <a className="solid-btn" href="tel:999">Call 999</a>}
      </div>
      {gridDown && (
        <details className="grid-down-secondary">
          <summary>If a signal returns: call 999 or 112</summary>
          <div className="toolbar">
            <a className="solid-btn" href="tel:999">Call 999</a>
            <a className="ghost-btn" href="tel:112">Call 112</a>
          </div>
        </details>
      )}
      <FilterBar
        query={query}
        onQuery={setQuery}
        placeholder="Search injury, illness, symptoms…"
        countLabel={`${filtered.length} of ${medicalLibrary.length} conditions`}
        activeCount={(category ? 1 : 0) + (severity ? 1 : 0)}
      >
        <select value={category} onChange={(event) => setCategory(event.target.value as MedicalCategory | "")}>
          <option value="">Any situation</option>
          <option value="injury">Injury</option>
          <option value="emergency">Emergency</option>
          <option value="illness">Illness</option>
          <option value="environment">Cold, heat & exposure</option>
          <option value="bite">Bites & stings</option>
        </select>
        <select value={severity} onChange={(event) => setSeverity(event.target.value as Severity | "")}>
          <option value="">Any severity</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="routine">Routine</option>
        </select>
        <a className="ghost-btn" href="#/guide/uk-emergency-help">999 / 111 guide</a>
        <a className="ghost-btn" href="#/medicines">Medicines when supply stops</a>
      </FilterBar>
      <div className="plant-grid">
        {filtered.map((item) => (
          <a key={item.id} className="plant-card" href={`#/medical/${item.id}`}>
            <img className="plant-card-photo" src={medicalImagePath(item.id)} alt={item.name} loading="lazy" />
            <div className="plant-card-body">
              <div className="meta">
                <span className={`badge ${severityClass(item.severity)}`}>{item.severity}</span>
                <span>{medicalCategoryLabel[item.category]}</span>
              </div>
              <h3>{item.name}</h3>
              <p>{item.summary}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export function MedicalDetail({ id }: { id: string }) {
  const item = findMedicalEntry(id);
  const { zoom, setZoom } = useLightbox();
  const [gridDown] = useGridDown();
  if (!item) return <p>Medical entry not found. <a href="#/medical">Return to the medical library</a>.</p>;
  const meta = photos[item.id];
  const related = item.relatedGuide ? findArticle(item.relatedGuide) : undefined;
  const relatedHref = related
    ? related.kind === "protocol"
      ? `#/protocol/${related.id}`
      : related.kind === "playbook"
        ? `#/playbook/${related.id}`
        : `#/guide/${related.id}`
    : undefined;
  const nearby = medicalLibrary
    .filter((entry) => entry.category === item.category && entry.id !== item.id)
    .slice(0, 4);
  const care = gridDownCare(item.id);
  const help = item.id === "severe-bleeding" ? <BleedingActions photo /> : (
    <div className="callout critical">
      <strong>GET HELP</strong>
      {item.callHelp} If you have any signal, call 999 or 112.
      <div className="toolbar">
        <a className="solid-btn" href="tel:999">Call 999</a>
        <a className="ghost-btn" href="tel:112">Call 112</a>
      </div>
    </div>
  );

  return (
    <article className="article plant-detail">
      <p className="kicker"><a href="#/medical">Medical library</a></p>
      <GridDownToggle />
      {gridDown && care && <GridDownPanel care={care} name={item.name} />}
      <SignalHelp>{help}</SignalHelp>
      {item.id === "cpr" && <CprTool compact />}
      <div className="meta">
        <span className={`badge ${severityClass(item.severity)}`}>{item.severity}</span>
        <span>{medicalCategoryLabel[item.category]}</span>
      </div>
      <h1>{item.name}</h1>
      <p className="lede">{item.summary}</p>
      {!gridDown && care && <GridDownPanel care={care} name={item.name} />}
      <button className="plant-hero" onClick={() => setZoom(true)} aria-label={`Enlarge photograph for ${item.name}`}>
        <img className="plant-hero-photo" src={item.id === "severe-bleeding" ? assetUrl("/images/medical/direct-pressure.webp") : medicalImagePath(item.id)} alt={item.id === "severe-bleeding" ? "Direct pressure on a bleeding wound" : item.name} />
        <span>Tap to enlarge</span>
      </button>
      <h2>What to look for</h2>
      <ul className="bullets">{item.lookFor.map((point) => <li key={point}>{point}</li>)}</ul>
      <h2>What you can do</h2>
      <ol className="steps">{item.whatToDo.map((step) => <li key={step}>{step}</li>)}</ol>
      <h2>What not to do</h2>
      <ul className="bullets">{item.doNot.map((point) => <li key={point}>{point}</li>)}</ul>
      <div className={`callout ${item.severity === "critical" ? "critical" : "warning"}`}>
        <strong>{item.severity === "critical" ? "CRITICAL WARNING" : "WARNING"}</strong>
        {item.warning}
      </div>
      {related && relatedHref && (
        <section className="section">
          <h2>Fuller field guide</h2>
          <a className="ghost-btn" href={relatedHref}>{related.title}</a>
        </section>
      )}
      {nearby.length > 0 && (
        <section className="section">
          <h2>Related situations</h2>
          <div className="lookalike-grid">
            {nearby.map((other: MedicalEntry) => (
              <a key={other.id} className="lookalike-card" href={`#/medical/${other.id}`}>
                <img className="lookalike-photo" src={medicalImagePath(other.id)} alt={other.name} />
                <div>
                  <div className="meta"><span className={`badge ${severityClass(other.severity)}`}>{other.severity}</span></div>
                  <strong>{other.name}</strong>
                  <p>{other.summary}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
      {meta && (
        <p className="disclaimer">
          Photograph: {meta.artist}. Licence: {meta.license}. Source: {meta.sourceTitle}. Bundled for offline use.
        </p>
      )}
      <p className="disclaimer">
        Field first aid for preparedness and emergency self-help. It is not a substitute for professional medical care.
        When help exists, use 999, 112, or NHS 111.
      </p>
      {zoom && (
        <div className="lightbox" onClick={() => setZoom(false)} role="dialog" aria-modal="true">
          <img className="lightbox-photo" src={item.id === "severe-bleeding" ? assetUrl("/images/medical/direct-pressure.webp") : medicalImagePath(item.id)} alt={item.id === "severe-bleeding" ? "Direct pressure on a bleeding wound" : item.name} />
          <button className="ghost-btn" onClick={() => setZoom(false)}>Close</button>
        </div>
      )}
    </article>
  );
}
