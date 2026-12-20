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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return medicalLibrary.filter((item) => {
      if (category && item.category !== category) return false;
      if (severity && item.severity !== severity) return false;
      if (!q) return true;
      return `${item.name} ${item.summary} ${item.lookFor.join(" ")} ${item.whatToDo.join(" ")} ${item.callHelp}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, category, severity]);

  return (
    <div>
      <p className="kicker">UK first aid and illness</p>
      <h1>Medical Library</h1>
      <p className="lede lede-full">
        Photographed help for injury and illness: what to look for, what you can do, what not to do, and when to call 999 or NHS 111.
        Photographs are bundled for offline use. This is first-aid self-help, not a substitute for professional care.
      </p>
      <p className="lede lede-short">First-aid self-help. Call 999 or 112 if life is at risk. Not a substitute for professional care.</p>
      <div className="callout critical">
        <strong>LIFE-THREATENING EMERGENCY</strong>
        <span className="lede-full">Call 999 or 112 for severe bleeding, not breathing, choking, chest pain, stroke signs, anaphylaxis, or a person who is collapsing. Use NHS 111 for urgent advice that is not immediately life-threatening.</span>
        <span className="lede-short">Call 999 or 112 now. Use NHS 111 if it is not immediately life-threatening.</span>
      </div>
      <div className="toolbar medical-shortcuts">
        {emergencyShortcuts.map(([id, label]) => (
          <a key={id} className="ghost-btn" href={`#/medical/${id}`}>{label}</a>
        ))}
        <a className="ghost-btn" href="#/guide/uk-emergency-help">999 / 111 guide</a>
        <a className="ghost-btn" href="#/encyclopedia/medicine">Medicine guides</a>
        <a className="ghost-btn" href="#/medicines">Medicines when supply stops</a>
      </div>
      <div className="plant-filters panel">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search injury, illness, symptoms…"
        />
        <div className="filters">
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
        </div>
        <p className="mono">{filtered.length} of {medicalLibrary.length} conditions</p>
      </div>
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

  return (
    <article className="article plant-detail">
      <p className="kicker"><a href="#/medical">Medical library</a></p>
      <button className="plant-hero" onClick={() => setZoom(true)} aria-label={`Enlarge photograph for ${item.name}`}>
        <img className="plant-hero-photo" src={medicalImagePath(item.id)} alt={item.name} />
        <span>Tap to enlarge</span>
      </button>
      <div className="meta">
        <span className={`badge ${severityClass(item.severity)}`}>{item.severity}</span>
        <span>{medicalCategoryLabel[item.category]}</span>
      </div>
      <h1>{item.name}</h1>
      <p className="lede">{item.summary}</p>
      <div className="callout critical">
        <strong>GET HELP</strong>
        {item.callHelp}
      </div>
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
          <img className="lightbox-photo" src={medicalImagePath(item.id)} alt={item.name} />
          <button className="ghost-btn" onClick={() => setZoom(false)}>Close</button>
        </div>
      )}
    </article>
  );
}
