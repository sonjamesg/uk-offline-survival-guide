import { useEffect, useMemo, useState } from "react";
import { plantImages, plants } from "../data";
import {
  MONTHS,
  plantBenefitLabel,
  plantCategoryLabel,
  plantHabitatLabel,
  plantImagePath,
  plantStatusLabel,
} from "../data/plants";
import type { PlantBenefitTag, PlantCategory, PlantEntry, PlantHabitat, PlantImageMeta, PlantStatus } from "../data/types";

const images = plantImages as Record<string, PlantImageMeta>;

function statusClass(status: PlantStatus): string {
  if (status === "deadly" || status === "toxic") return "critical";
  if (status === "prepare" || status === "medicinal") return "high";
  return "ok";
}

function SeasonBar({ months, current }: { months: number[]; current: number }) {
  return (
    <div className="season-bar" aria-label="UK seasonality">
      {MONTHS.map((label, index) => {
        const month = index + 1;
        const on = months.includes(month);
        return (
          <span key={label} className={`season-cell ${on ? "on" : ""} ${month === current ? "now" : ""}`} title={label}>
            {label}
          </span>
        );
      })}
    </div>
  );
}

function PlantPhoto({ plant, className }: { plant: PlantEntry; className?: string }) {
  return (
    <img
      className={className}
      src={plantImagePath(plant.id)}
      alt={`${plant.commonName} (${plant.scientificName})`}
      loading="lazy"
    />
  );
}

export function PlantLibrary() {
  const nowMonth = new Date().getMonth() + 1;
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<PlantStatus | "">("");
  const [category, setCategory] = useState<PlantCategory | "">("");
  const [benefit, setBenefit] = useState<PlantBenefitTag | "">("");
  const [habitat, setHabitat] = useState<PlantHabitat | "">("");
  const [month, setMonth] = useState<number>(nowMonth);
  const [inSeason, setInSeason] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return plants.filter((plant) => {
      if (status && plant.status !== status) return false;
      if (category && plant.category !== category) return false;
      if (benefit && !plant.benefitTags.includes(benefit)) return false;
      if (habitat && !plant.habitats.includes(habitat)) return false;
      if (inSeason && !plant.months.includes(month)) return false;
      if (!q) return true;
      const hay = `${plant.commonName} ${plant.scientificName} ${plant.benefits.join(" ")} ${plant.habitats.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, status, category, benefit, habitat, month, inSeason]);

  return (
    <div>
      <p className="kicker">UK wild food and hazards</p>
      <h1>UK Wild Plant Library</h1>
      <p className="lede lede-full">
        Illustrated greens, herbs, berries, trees, coastal plants, seaweeds, and deadly lookalikes for Britain and Ireland.
        Identify the plant and the dangerous lookalike before eating anything. Photographs are bundled for offline use.
      </p>
      <p className="lede lede-short">Identify the plant and the deadly lookalike before eating anything.</p>
      <div className="plant-filters panel">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search plants, benefits, habitats…"
        />
        <div className="filters">
          <select value={status} onChange={(event) => setStatus(event.target.value as PlantStatus | "")}>
            <option value="">Any edibility</option>
            <option value="edible">Edible</option>
            <option value="prepare">Edible (Prepare/Cook)</option>
            <option value="medicinal">Medicinal / External Only</option>
            <option value="toxic">Toxic</option>
            <option value="deadly">Deadly</option>
          </select>
          <select value={category} onChange={(event) => setCategory(event.target.value as PlantCategory | "")}>
            <option value="">Any category</option>
            <option value="greens">Greens & Herbs</option>
            <option value="berries">Berries, Nuts & Trees</option>
            <option value="coastal">Coastal & Seaweed</option>
            <option value="deadly">Deadly Lookalikes</option>
          </select>
          <select value={benefit} onChange={(event) => setBenefit(event.target.value as PlantBenefitTag | "")}>
            <option value="">Any benefit</option>
            {Object.entries(plantBenefitLabel).map(([id, label]) => (
              <option key={id} value={id}>{label}</option>
            ))}
          </select>
          <select value={habitat} onChange={(event) => setHabitat(event.target.value as PlantHabitat | "")}>
            <option value="">Any habitat</option>
            {Object.entries(plantHabitatLabel).map(([id, label]) => (
              <option key={id} value={id}>{label}</option>
            ))}
          </select>
          <select value={month} onChange={(event) => setMonth(Number(event.target.value))}>
            {MONTHS.map((label, index) => (
              <option key={label} value={index + 1}>{label}</option>
            ))}
          </select>
          <label className="check-inline">
            <input type="checkbox" checked={inSeason} onChange={(event) => setInSeason(event.target.checked)} />
            In season now
          </label>
        </div>
        <p className="mono">
          {filtered.length} of {plants.length} species
          {inSeason ? ` · in season in ${MONTHS[month - 1]}` : " · all months"}
        </p>
        {inSeason && (
          <button className="ghost-btn" onClick={() => setInSeason(false)}>Show all species</button>
        )}
      </div>
      <div className="plant-grid">
        {filtered.map((plant) => (
          <a key={plant.id} className="plant-card" href={`#/plants/${plant.id}`}>
            <PlantPhoto plant={plant} className="plant-card-photo" />
            <div className="plant-card-body">
              <div className="meta">
                <span className={`badge ${statusClass(plant.status)}`}>{plantStatusLabel[plant.status]}</span>
                <span>{plantCategoryLabel[plant.category]}</span>
              </div>
              <h3>{plant.commonName}</h3>
              <p><em>{plant.scientificName}</em></p>
              <p>{plant.benefits.slice(0, 3).join(" · ")}</p>
            </div>
          </a>
        ))}
      </div>
      {filtered.length === 0 && <p>No plants match these filters. Turn off “In season now” or widen the month.</p>}
    </div>
  );
}

export function PlantDetail({ id, compareId }: { id: string; compareId?: string }) {
  const plant = plants.find((item) => item.id === id);
  const compare = compareId ? plants.find((item) => item.id === compareId) : undefined;
  const [zoom, setZoom] = useState(false);
  const currentMonth = new Date().getMonth() + 1;

  useEffect(() => {
    if (!zoom) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoom(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  if (!plant) return <p>Plant not found.</p>;
  const meta = images[plant.id];
  const lookalikes = plant.lookalikeIds
    .map((lookId) => plants.find((item) => item.id === lookId))
    .filter((item): item is PlantEntry => Boolean(item));

  return (
    <article className="article plant-detail">
      <button className="plant-hero" onClick={() => setZoom(true)} aria-label={`Enlarge photograph of ${plant.commonName}`}>
        <PlantPhoto plant={plant} className="plant-hero-photo" />
        <span>Tap to enlarge</span>
      </button>
      <div className="meta">
        <span className={`badge ${statusClass(plant.status)}`}>{plantStatusLabel[plant.status]}</span>
        <span>{plantCategoryLabel[plant.category]}</span>
      </div>
      <h1>{plant.commonName}</h1>
      <p className="lede"><em>{plant.scientificName}</em></p>
      <p>{plant.habitats.map((habitat) => plantHabitatLabel[habitat]).join(" · ")}</p>

      <h2>UK season</h2>
      <SeasonBar months={plant.months} current={currentMonth} />
      <p>{plant.seasonNote}</p>

      <h2>Benefits</h2>
      <div className="tag-row">
        {plant.benefits.map((benefit) => <span key={benefit} className="badge">{benefit}</span>)}
      </div>

      <h2>Key identification</h2>
      <ul className="bullets">{plant.identification.map((item) => <li key={item}>{item}</li>)}</ul>

      <h2>Parts used and preparation</h2>
      <p><strong>Parts used:</strong> {plant.partsUsed}</p>
      <p>{plant.preparation}</p>

      {compare && (
        <section className="compare-panel panel">
          <h2>Side-by-side comparison</h2>
          <div className="compare-grid">
            {[compare, plant].map((item) => (
              <div key={item.id}>
                <PlantPhoto plant={item} className="compare-photo" />
                <div className="meta"><span className={`badge ${statusClass(item.status)}`}>{plantStatusLabel[item.status]}</span></div>
                <h3>{item.commonName}</h3>
                <p><em>{item.scientificName}</em></p>
                <ul className="bullets">{item.identification.map((point) => <li key={point}>{point}</li>)}</ul>
                <p>{item.warning}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <h2>Lookalikes and comparisons</h2>
      {plant.lookalikeNotes.length > 0 && (
        <ul className="bullets">{plant.lookalikeNotes.map((item) => <li key={item}>{item}</li>)}</ul>
      )}
      {lookalikes.length > 0 && (
        <div className="lookalike-grid">
          {lookalikes.map((other) => (
            <a key={other.id} className="lookalike-card" href={`#/plants/${other.id}/vs/${plant.id}`}>
              <PlantPhoto plant={other} className="lookalike-photo" />
              <div>
                <div className="meta"><span className={`badge ${statusClass(other.status)}`}>{plantStatusLabel[other.status]}</span></div>
                <strong>{other.commonName}</strong>
                <p><em>This plant:</em> {plant.identification[0]}</p>
                <p><em>{other.commonName}:</em> {other.identification[0]}</p>
              </div>
            </a>
          ))}
        </div>
      )}

      <div className={`callout ${plant.status === "deadly" || plant.status === "toxic" ? "critical" : "warning"}`}>
        <strong>{plant.status === "deadly" ? "CRITICAL WARNING" : "WARNING"}</strong>
        {plant.warning}
      </div>

      {meta && (
        <p className="disclaimer">
          Photograph: {meta.artist}. Licence: {meta.license}. Source: {meta.sourceTitle}. Bundled for offline use.
        </p>
      )}

      {zoom && (
        <div className="lightbox" onClick={() => setZoom(false)} role="dialog" aria-modal="true">
          <PlantPhoto plant={plant} className="lightbox-photo" />
          <button className="ghost-btn" onClick={() => setZoom(false)}>Close</button>
        </div>
      )}
    </article>
  );
}
