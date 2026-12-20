import { useEffect, useMemo, useState } from "react";
import { findArticle, medicineImages } from "../data";
import {
  findMedicineEntry,
  medicineCategoryLabel,
  medicineImagePath,
  medicineLibrary,
} from "../data/medicines";
import type { MedicineCategory, MedicineEntry, Severity, SpeciesImageMeta } from "../data/types";
import { FilterBar } from "./FilterBar";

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
      <p className="lede lede-short">Nothing replaces insulin. Missing it can cause ketoacidosis within hours.</p>
      <FilterBar
        query={query}
        onQuery={setQuery}
        placeholder="Search insulin, steroids, inhalers…"
        countLabel={`${filtered.length} of ${medicineLibrary.length} medicine groups`}
        activeCount={(category ? 1 : 0) + (severity ? 1 : 0)}
      >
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
        <a className="ghost-btn" href="#/guide/insulin-no-supply">Insulin when there is no supply</a>
        <a className="ghost-btn" href="#/medical">Medical library</a>
      </FilterBar>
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
      <div className="callout critical">
        <strong>GET HELP</strong>
        {item.callHelp}
        <div className="toolbar">
          <a className="solid-btn" href="tel:999">Call 999</a>
          <a className="ghost-btn" href="tel:111">NHS 111</a>
          {item.id === "insulin" && <a className="ghost-btn" href="tel:03451232399">Diabetes UK 0345 123 2399</a>}
        </div>
      </div>
      {item.id === "insulin" && (
        <section className="panel">
          <h2>Fridge failure and sick days</h2>
          <ul className="bullets">
            <li>Unopened insulin belongs at 2–8°C and must never freeze. In-use insulin is usually kept below about 25–28°C for up to 28 days.</li>
            <li>If the fridge fails, keep the door shut. A closed fridge often holds cold for several hours. Move insulin to the coolest shaded place, away from sun, a car, or a heater.</li>
            <li>A Frio-style evaporative wallet can keep insulin cool if you have one and water to reactivate it. Do not put insulin directly on ice or in a freezer.</li>
            <li>Illness raises blood sugar. Do not stop basal insulin because food is short or the person is unwell. Follow the written sick-day plan and keep drinking if fully alert.</li>
            <li>Vomiting, deep sighing breaths, fruity breath, abdominal pain, or confusion can be ketoacidosis. Call 999.</li>
          </ul>
          <p><a className="solid-btn" href="tel:03451232399">Call Diabetes UK 0345 123 2399</a></p>
        </section>
      )}
      <div className="meta">
        <span className={`badge ${item.severity}`}>{item.severity}</span>
        <span>{medicineCategoryLabel[item.category]}</span>
      </div>
      <h1>{item.name}</h1>
      <p className="lede">{item.summary}</p>
      <button className="plant-hero" onClick={() => setZoom(true)} aria-label={`Enlarge photograph for ${item.name}`}>
        <img className="plant-hero-photo" src={medicineImagePath(item.id)} alt={item.name} />
        <span>Tap to enlarge</span>
      </button>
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
