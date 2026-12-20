import { useEffect, useMemo, useState } from "react";
import { coastImages, coastSpecies, freshwaterImages, freshwaterSpecies, fungi, fungiImages } from "../data";
import { coastImagePath, coastKindLabel, findCoastSpecies, MONTHS as COAST_MONTHS } from "../data/coast";
import { findFreshwaterSpecies, freshwaterImagePath } from "../data/freshwater";
import { findFungus, fungusImagePath, fungusStatusLabel, MONTHS } from "../data/fungi";
import type { CoastEntry, CoastKind, FungusEntry, FungusStatus, SpeciesImageMeta } from "../data/types";

const fungusPhotos = fungiImages as Record<string, SpeciesImageMeta>;
const coastPhotos = coastImages as Record<string, SpeciesImageMeta>;
const freshwaterPhotos = freshwaterImages as Record<string, SpeciesImageMeta>;

function fungusClass(status: FungusStatus): string {
  if (status === "deadly" || status === "toxic") return "critical";
  if (status === "caution") return "high";
  return "ok";
}

function SeasonBar({ months, current }: { months: number[]; current: number }) {
  return (
    <div className="season-bar" aria-label="Seasonality">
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

export function FungiLibrary() {
  const nowMonth = new Date().getMonth() + 1;
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<FungusStatus | "">("");
  const [inSeason, setInSeason] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return fungi.filter((item) => {
      if (status && item.status !== status) return false;
      if (inSeason && !item.months.includes(nowMonth)) return false;
      if (!q) return true;
      return `${item.commonName} ${item.scientificName} ${item.habitat}`.toLowerCase().includes(q);
    });
  }, [query, status, inSeason, nowMonth]);

  return (
    <div>
      <p className="kicker">UK fungi and deadly lookalikes</p>
      <h1>UK Mushroom & Fungi Library</h1>
      <p className="lede">
        Photographed edible classics and the poisonous lookalikes that matter in Britain.
        Identify the mushroom and the dangerous lookalike before eating anything. Photographs are bundled for offline use.
      </p>
      <div className="callout critical">
        <strong>CRITICAL WARNING</strong>
        Never use the plant edibility test on mushrooms. Cooking does not make a death cap safe.
      </div>
      <div className="plant-filters panel">
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search fungi, habitats…" />
        <div className="filters">
          <select value={status} onChange={(event) => setStatus(event.target.value as FungusStatus | "")}>
            <option value="">Any status</option>
            <option value="edible">Edible when cooked</option>
            <option value="caution">Edible with caution</option>
            <option value="toxic">Toxic</option>
            <option value="deadly">Deadly</option>
          </select>
          <label className="check-inline">
            <input type="checkbox" checked={inSeason} onChange={(event) => setInSeason(event.target.checked)} />
            In season now
          </label>
        </div>
        <p className="mono">{filtered.length} of {fungi.length} species</p>
      </div>
      <div className="plant-grid">
        {filtered.map((item) => (
          <a key={item.id} className="plant-card" href={`#/fungi/${item.id}`}>
            <img className="plant-card-photo" src={fungusImagePath(item.id)} alt={`${item.commonName} (${item.scientificName})`} loading="lazy" />
            <div className="plant-card-body">
              <div className="meta">
                <span className={`badge ${fungusClass(item.status)}`}>{fungusStatusLabel[item.status]}</span>
              </div>
              <h3>{item.commonName}</h3>
              <p><em>{item.scientificName}</em></p>
              <p>{item.habitat}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export function FungusDetail({ id, compareId }: { id: string; compareId?: string }) {
  const item = findFungus(id);
  const compare = compareId ? findFungus(compareId) : undefined;
  const { zoom, setZoom } = useLightbox();
  const currentMonth = new Date().getMonth() + 1;
  if (!item) return <p>Fungus not found.</p>;
  const meta = fungusPhotos[item.id];
  const lookalikes = item.lookalikeIds.map((lookId) => findFungus(lookId)).filter((entry): entry is FungusEntry => Boolean(entry));

  return (
    <article className="article plant-detail">
      <button className="plant-hero" onClick={() => setZoom(true)} aria-label={`Enlarge photograph of ${item.commonName}`}>
        <img className="plant-hero-photo" src={fungusImagePath(item.id)} alt={`${item.commonName} (${item.scientificName})`} />
        <span>Tap to enlarge</span>
      </button>
      <div className="meta"><span className={`badge ${fungusClass(item.status)}`}>{fungusStatusLabel[item.status]}</span></div>
      <h1>{item.commonName}</h1>
      <p className="lede"><em>{item.scientificName}</em></p>
      <p>{item.habitat}</p>
      <h2>UK season</h2>
      <SeasonBar months={item.months} current={currentMonth} />
      <p>{item.seasonNote}</p>
      <h2>Key identification</h2>
      <ul className="bullets">{item.identification.map((point) => <li key={point}>{point}</li>)}</ul>
      <h2>Preparation</h2>
      <p>{item.preparation}</p>
      {compare && (
        <section className="compare-panel panel">
          <h2>Side-by-side comparison</h2>
          <div className="compare-grid">
            {[compare, item].map((entry) => (
              <div key={entry.id}>
                <img className="compare-photo" src={fungusImagePath(entry.id)} alt={entry.commonName} />
                <div className="meta"><span className={`badge ${fungusClass(entry.status)}`}>{fungusStatusLabel[entry.status]}</span></div>
                <h3>{entry.commonName}</h3>
                <p><em>{entry.scientificName}</em></p>
                <ul className="bullets">{entry.identification.map((point) => <li key={point}>{point}</li>)}</ul>
                <p>{entry.warning}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      <h2>Lookalikes and comparisons</h2>
      {item.lookalikeNotes.length > 0 && <ul className="bullets">{item.lookalikeNotes.map((note) => <li key={note}>{note}</li>)}</ul>}
      {lookalikes.length > 0 && (
        <div className="lookalike-grid">
          {lookalikes.map((other) => (
            <a key={other.id} className="lookalike-card" href={`#/fungi/${other.id}/vs/${item.id}`}>
              <img className="lookalike-photo" src={fungusImagePath(other.id)} alt={other.commonName} />
              <div>
                <div className="meta"><span className={`badge ${fungusClass(other.status)}`}>{fungusStatusLabel[other.status]}</span></div>
                <strong>{other.commonName}</strong>
                <p><em>This fungus:</em> {item.identification[0]}</p>
                <p><em>{other.commonName}:</em> {other.identification[0]}</p>
              </div>
            </a>
          ))}
        </div>
      )}
      <div className={`callout ${item.status === "deadly" || item.status === "toxic" ? "critical" : "warning"}`}>
        <strong>{item.status === "deadly" ? "CRITICAL WARNING" : "WARNING"}</strong>
        {item.warning}
      </div>
      {meta && <p className="disclaimer">Photograph: {meta.artist}. Licence: {meta.license}. Source: {meta.sourceTitle}. Bundled for offline use.</p>}
      {zoom && (
        <div className="lightbox" onClick={() => setZoom(false)} role="dialog" aria-modal="true">
          <img className="lightbox-photo" src={fungusImagePath(item.id)} alt={item.commonName} />
          <button className="ghost-btn" onClick={() => setZoom(false)}>Close</button>
        </div>
      )}
    </article>
  );
}

export function CoastLibrary() {
  const nowMonth = new Date().getMonth() + 1;
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<CoastKind | "">("");
  const [inSeason, setInSeason] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return coastSpecies.filter((item) => {
      if (kind && item.kind !== kind) return false;
      if (inSeason && !item.months.includes(nowMonth)) return false;
      if (!q) return true;
      return `${item.commonName} ${item.scientificName} ${item.habitat} ${item.marks} ${item.bait}`.toLowerCase().includes(q);
    });
  }, [query, kind, inSeason, nowMonth]);

  return (
    <div>
      <p className="kicker">UK and Ireland shores</p>
      <h1>Coastal Fish & Shellfish</h1>
      <p className="lede">
        Fifteen shore and inshore species photographed for this library, with habitat, marks, bait, season, and safety notes.
        Some seasons and marks use Newquay and north Cornwall as a worked example. Check local rules and seasons on other British and Irish coasts.
        Photographs are bundled for offline use.
      </p>
      <div className="plant-filters panel">
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search fish, bait, marks…" />
        <div className="filters">
          <select value={kind} onChange={(event) => setKind(event.target.value as CoastKind | "")}>
            <option value="">Fish and shellfish</option>
            <option value="fish">Fish</option>
            <option value="shellfish">Shellfish</option>
          </select>
          <label className="check-inline">
            <input type="checkbox" checked={inSeason} onChange={(event) => setInSeason(event.target.checked)} />
            In season now
          </label>
        </div>
        <p className="mono">{filtered.length} of {coastSpecies.length} species · {COAST_MONTHS[nowMonth - 1]}</p>
      </div>
      <div className="plant-grid">
        {filtered.map((item) => (
          <a key={item.id} className="plant-card" href={`#/coast/${item.id}`}>
            <img className="plant-card-photo" src={coastImagePath(item.id)} alt={`${item.commonName} (${item.scientificName})`} loading="lazy" />
            <div className="plant-card-body">
              <div className="meta"><span className="badge ok">{coastKindLabel[item.kind]}</span></div>
              <h3>{item.commonName}</h3>
              <p><em>{item.scientificName}</em></p>
              <p>{item.marks}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export function CoastDetail({ id, compareId }: { id: string; compareId?: string }) {
  const item = findCoastSpecies(id);
  const compare = compareId ? findCoastSpecies(compareId) : undefined;
  const { zoom, setZoom } = useLightbox();
  const currentMonth = new Date().getMonth() + 1;
  if (!item) return <p>Species not found.</p>;
  const meta = coastPhotos[item.id];
  const lookalikes = item.lookalikeIds.map((lookId) => findCoastSpecies(lookId)).filter((entry): entry is CoastEntry => Boolean(entry));

  return (
    <article className="article plant-detail">
      <button className="plant-hero" onClick={() => setZoom(true)} aria-label={`Enlarge photograph of ${item.commonName}`}>
        <img className="plant-hero-photo" src={coastImagePath(item.id)} alt={`${item.commonName} (${item.scientificName})`} />
        <span>Tap to enlarge</span>
      </button>
      <div className="meta"><span className="badge ok">{coastKindLabel[item.kind]}</span></div>
      <h1>{item.commonName}</h1>
      <p className="lede"><em>{item.scientificName}</em></p>
      <p>{item.habitat}</p>
      <h2>Season</h2>
      <SeasonBar months={item.months} current={currentMonth} />
      <p>{item.seasonNote}</p>
      <h2>Marks and bait</h2>
      <p><strong>Marks:</strong> {item.marks}</p>
      <p><strong>Bait or gathering:</strong> {item.bait}</p>
      <h2>Key identification</h2>
      <ul className="bullets">{item.identification.map((point) => <li key={point}>{point}</li>)}</ul>
      <h2>Legal and safety notes</h2>
      <p>{item.legalSafety}</p>
      <h2>Preparation</h2>
      <p>{item.preparation}</p>
      {compare && (
        <section className="compare-panel panel">
          <h2>Side-by-side comparison</h2>
          <div className="compare-grid">
            {[compare, item].map((entry) => (
              <div key={entry.id}>
                <img className="compare-photo" src={coastImagePath(entry.id)} alt={entry.commonName} />
                <h3>{entry.commonName}</h3>
                <p><em>{entry.scientificName}</em></p>
                <ul className="bullets">{entry.identification.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      )}
      <h2>Lookalikes and comparisons</h2>
      {item.lookalikeNotes.length > 0 && <ul className="bullets">{item.lookalikeNotes.map((note) => <li key={note}>{note}</li>)}</ul>}
      {lookalikes.length > 0 && (
        <div className="lookalike-grid">
          {lookalikes.map((other) => (
            <a key={other.id} className="lookalike-card" href={`#/coast/${other.id}/vs/${item.id}`}>
              <img className="lookalike-photo" src={coastImagePath(other.id)} alt={other.commonName} />
              <div>
                <strong>{other.commonName}</strong>
                <p><em>This species:</em> {item.identification[0]}</p>
                <p><em>{other.commonName}:</em> {other.identification[0]}</p>
              </div>
            </a>
          ))}
        </div>
      )}
      <div className="callout warning">
        <strong>WARNING</strong>
        {item.warning}
      </div>
      {meta && <p className="disclaimer">Photograph: {meta.artist}. Licence: {meta.license}. Source: {meta.sourceTitle}. Bundled for offline use.</p>}
      {zoom && (
        <div className="lightbox" onClick={() => setZoom(false)} role="dialog" aria-modal="true">
          <img className="lightbox-photo" src={coastImagePath(item.id)} alt={item.commonName} />
          <button className="ghost-btn" onClick={() => setZoom(false)}>Close</button>
        </div>
      )}
    </article>
  );
}

export function FreshwaterLibrary() {
  const nowMonth = new Date().getMonth() + 1;
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<CoastKind | "">("");
  const [inSeason, setInSeason] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return freshwaterSpecies.filter((item) => {
      if (kind && item.kind !== kind) return false;
      if (inSeason && !item.months.includes(nowMonth)) return false;
      if (!q) return true;
      return `${item.commonName} ${item.scientificName} ${item.habitat} ${item.marks} ${item.bait}`.toLowerCase().includes(q);
    });
  }, [query, kind, inSeason, nowMonth]);

  return (
    <div>
      <p className="kicker">Rivers, canals, lakes and loughs</p>
      <h1>Inland Fish & Crayfish</h1>
      <p className="lede">
        Brown trout, perch, pike, carp, roach, the protected European eel, and invasive signal crayfish.
        Photographs are bundled for offline use. Follow the licence and close-season notes before you keep a catch.
      </p>
      <div className="callout warning">
        <strong>WARNING</strong>
        Do not keep eels. Do not move live signal crayfish. A rod licence and the fishery owner’s permission still apply in England and Wales.
      </div>
      <div className="plant-filters panel">
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search freshwater species…" />
        <div className="filters">
          <select value={kind} onChange={(event) => setKind(event.target.value as CoastKind | "")}>
            <option value="">Fish and crayfish</option>
            <option value="fish">Fish</option>
            <option value="shellfish">Crayfish</option>
          </select>
          <label className="check-inline">
            <input type="checkbox" checked={inSeason} onChange={(event) => setInSeason(event.target.checked)} />
            In season now
          </label>
        </div>
        <p className="mono">{filtered.length} of {freshwaterSpecies.length} species · {COAST_MONTHS[nowMonth - 1]}</p>
      </div>
      <div className="plant-grid">
        {filtered.map((item) => (
          <a key={item.id} className="plant-card" href={`#/freshwater/${item.id}`}>
            <img className="plant-card-photo" src={freshwaterImagePath(item.id)} alt={`${item.commonName} (${item.scientificName})`} loading="lazy" />
            <div className="plant-card-body">
              <div className="meta"><span className="badge ok">{item.kind === "shellfish" ? "Crayfish" : "Fish"}</span></div>
              <h3>{item.commonName}</h3>
              <p><em>{item.scientificName}</em></p>
              <p>{item.marks}</p>
            </div>
          </a>
        ))}
      </div>
      <p><a className="ghost-btn" href="#/guide/uk-freshwater-fishing">Open the inland fishing guide</a></p>
    </div>
  );
}

export function FreshwaterDetail({ id }: { id: string }) {
  const item = findFreshwaterSpecies(id);
  const { zoom, setZoom } = useLightbox();
  const currentMonth = new Date().getMonth() + 1;
  if (!item) return <p>Species not found.</p>;
  const meta = freshwaterPhotos[item.id];
  const lookalikes = item.lookalikeIds.map((lookId) => findFreshwaterSpecies(lookId)).filter((entry): entry is CoastEntry => Boolean(entry));

  return (
    <article className="article plant-detail">
      <button className="plant-hero" onClick={() => setZoom(true)} aria-label={`Enlarge photograph of ${item.commonName}`}>
        <img className="plant-hero-photo" src={freshwaterImagePath(item.id)} alt={`${item.commonName} (${item.scientificName})`} />
        <span>Tap to enlarge</span>
      </button>
      <div className="meta"><span className="badge ok">{item.kind === "shellfish" ? "Crayfish" : "Fish"}</span></div>
      <h1>{item.commonName}</h1>
      <p className="lede"><em>{item.scientificName}</em></p>
      <p>{item.habitat}</p>
      <h2>Season</h2>
      <SeasonBar months={item.months} current={currentMonth} />
      <p>{item.seasonNote}</p>
      <h2>Marks and bait</h2>
      <p><strong>Marks:</strong> {item.marks}</p>
      <p><strong>Bait or method:</strong> {item.bait}</p>
      <h2>Key identification</h2>
      <ul className="bullets">{item.identification.map((point) => <li key={point}>{point}</li>)}</ul>
      <h2>Legal and safety notes</h2>
      <p>{item.legalSafety}</p>
      <h2>Preparation</h2>
      <p>{item.preparation}</p>
      {item.lookalikeNotes.length > 0 && (
        <>
          <h2>Lookalikes</h2>
          <ul className="bullets">{item.lookalikeNotes.map((note) => <li key={note}>{note}</li>)}</ul>
        </>
      )}
      {lookalikes.length > 0 && (
        <div className="lookalike-grid">
          {lookalikes.map((other) => (
            <a key={other.id} className="lookalike-card" href={`#/freshwater/${other.id}`}>
              <img className="lookalike-photo" src={freshwaterImagePath(other.id)} alt={other.commonName} />
              <div>
                <strong>{other.commonName}</strong>
                <p>{other.identification[0]}</p>
              </div>
            </a>
          ))}
        </div>
      )}
      <div className="callout warning">
        <strong>WARNING</strong>
        {item.warning}
      </div>
      {meta && <p className="disclaimer">Photograph: {meta.artist}. Licence: {meta.license}. Source: {meta.sourceTitle}. Bundled for offline use.</p>}
      {zoom && (
        <div className="lightbox" onClick={() => setZoom(false)} role="dialog" aria-modal="true">
          <img className="lightbox-photo" src={freshwaterImagePath(item.id)} alt={item.commonName} />
          <button className="ghost-btn" onClick={() => setZoom(false)}>Close</button>
        </div>
      )}
    </article>
  );
}
