import { useEffect, useMemo, useState } from "react";
import { findArticle, medicineImages } from "../data";
import {
  findMedicineEntry,
  medicineCategoryLabel,
  medicineImagePath,
  medicineLibrary,
} from "../data/medicines";
import type { MedicineCategory, MedicineEntry, Severity, SpeciesImageMeta } from "../data/types";

const photos = medicineImages as Record<string, SpeciesImageMeta>;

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

export function MedicinesLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<MedicineCategory | "">("");
  const [severity, setSeverity] = useState<Severity | "">("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return medicineLibrary.filter((item) => {
      if (category && item.category !== category) return false;
      if (severity && item.severity !== severity) return false;
      if (!q) return true;
      return `${item.name} ${item.summary} ${item.whatItDoes} ${item.ifSupplyStops.join(" ")} ${item.cannotReplace.join(" ")}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, category, severity]);

  return (
    <div>
      <p className="kicker">No-supply pharmaceuticals</p>
      <h1>Medicines When Supply Stops</h1>
      <p className="lede lede-full">
        What people who depend on insulin, steroids, inhalers, heart medicines, and other pharmaceuticals can actually do if the pharmacy is gone.
        Photographs are bundled for offline use. This is preparedness guidance, not a substitute for a prescriber or pharmacist.
      </p>
      <p className="lede lede-short">Preparedness guidance if the pharmacy is gone. Not a substitute for a prescriber.</p>
      <div className="callout critical">
        <strong>NO HOMEMADE INSULIN</strong>
        <span className="lede-full">There is no food, herb, or kitchen process that replaces insulin in type 1 diabetes. Missing insulin can cause ketoacidosis within hours.</span>
        <span className="lede-short">Nothing replaces insulin. Missing it can cause ketoacidosis within hours.</span>
      </div>
      <div className="toolbar chip-strip">
        <a className="ghost-btn" href="#/guide/medicines-no-supply">When medicines run out</a>
        <a className="ghost-btn" href="#/guide/insulin-no-supply">Insulin when there is no supply</a>
        <a className="ghost-btn" href="#/guide/critical-medicines">Medicines you must not stop</a>
        <a className="ghost-btn" href="#/guide/uk-emergency-medicine-supply">UK emergency supply</a>
        <a className="ghost-btn" href="#/medical">Medical library</a>
      </div>
      <div className="plant-filters panel">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search insulin, steroids, inhalers…"
        />
        <div className="filters">
          <select value={category} onChange={(event) => setCategory(event.target.value as MedicineCategory | "")}>
            <option value="">Any group</option>
            <option value="critical">Cannot miss</option>
            <option value="chronic">Long-term condition</option>
            <option value="infection">Infection</option>
            <option value="device">Device or storage</option>
          </select>
          <select value={severity} onChange={(event) => setSeverity(event.target.value as Severity | "")}>
            <option value="">Any severity</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="routine">Routine</option>
          </select>
        </div>
        <p className="mono">{filtered.length} of {medicineLibrary.length} medicine groups</p>
      </div>
      <div className="plant-grid">
        {filtered.map((item) => (
          <a key={item.id} className="plant-card" href={`#/medicines/${item.id}`}>
            <img className="plant-card-photo" src={medicineImagePath(item.id)} alt={item.name} loading="lazy" />
            <div className="plant-card-body">
              <div className="meta">
                <span className={`badge ${item.severity}`}>{item.severity}</span>
                <span>{medicineCategoryLabel[item.category]}</span>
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

export function MedicineDetail({ id }: { id: string }) {
  const item = findMedicineEntry(id);
  const { zoom, setZoom } = useLightbox();
  if (!item) return <p>Medicine entry not found. <a href="#/medicines">Return to the medicines library</a>.</p>;
  const meta = photos[item.id];
  const related = item.relatedGuide ? findArticle(item.relatedGuide) : undefined;
  const relatedHref = related ? `#/guide/${related.id}` : undefined;
  const nearby = medicineLibrary.filter((entry) => entry.category === item.category && entry.id !== item.id).slice(0, 4);

  return (
    <article className="article plant-detail">
      <p className="kicker"><a href="#/medicines">Medicines library</a></p>
      <button className="plant-hero" onClick={() => setZoom(true)} aria-label={`Enlarge photograph for ${item.name}`}>
        <img className="plant-hero-photo" src={medicineImagePath(item.id)} alt={item.name} />
        <span>Tap to enlarge</span>
      </button>
      <div className="meta">
        <span className={`badge ${item.severity}`}>{item.severity}</span>
        <span>{medicineCategoryLabel[item.category]}</span>
      </div>
      <h1>{item.name}</h1>
      <p className="lede">{item.summary}</p>
      <div className="callout critical">
        <strong>GET HELP</strong>
        {item.callHelp}
      </div>
      <h2>What it does</h2>
      <p>{item.whatItDoes}</p>
      <h2>If the supply stops</h2>
      <ul className="bullets">{item.ifSupplyStops.map((point) => <li key={point}>{point}</li>)}</ul>
      <h2>What you can do</h2>
      <ol className="steps">{item.whatYouCanDo.map((step) => <li key={step}>{step}</li>)}</ol>
      <h2>What cannot replace it</h2>
      <ul className="bullets">{item.cannotReplace.map((point) => <li key={point}>{point}</li>)}</ul>
      <h2>Danger signs</h2>
      <ul className="bullets">{item.dangerSigns.map((point) => <li key={point}>{point}</li>)}</ul>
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
          <h2>Related medicine groups</h2>
          <div className="lookalike-grid">
            {nearby.map((other: MedicineEntry) => (
              <a key={other.id} className="lookalike-card" href={`#/medicines/${other.id}`}>
                <img className="lookalike-photo" src={medicineImagePath(other.id)} alt={other.name} />
                <div>
                  <div className="meta"><span className={`badge ${other.severity}`}>{other.severity}</span></div>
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
        Field guidance for preparedness. It is not a substitute for a prescriber, pharmacist, or emergency care.
        When help exists, use 999, 112, or NHS 111.
      </p>
      {zoom && (
        <div className="lightbox" onClick={() => setZoom(false)} role="dialog" aria-modal="true">
          <img className="lightbox-photo" src={medicineImagePath(item.id)} alt={item.name} />
          <button className="ghost-btn" onClick={() => setZoom(false)}>Close</button>
        </div>
      )}
    </article>
  );
}
