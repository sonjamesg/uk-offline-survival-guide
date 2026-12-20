import { useEffect, useMemo, useState } from "react";
import { plants } from "../data";
import { ailmentLabel, remedies, remedyMethods, type AilmentId } from "../data/remedies";

export function RemediesLibrary({ focusId }: { focusId?: string }) {
  const [query, setQuery] = useState("");
  const [ailment, setAilment] = useState<AilmentId | "">("");
  const [plantId, setPlantId] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return remedies.filter((item) => {
      if (ailment && !item.ailments.includes(ailment)) return false;
      if (plantId && !item.plantIds.includes(plantId)) return false;
      if (!q) return true;
      const plantNames = item.plantIds.map((id) => plants.find((plant) => plant.id === id)?.commonName ?? id).join(" ");
      return `${item.name} ${item.preparation} ${plantNames} ${item.ailments.map((id) => ailmentLabel[id]).join(" ")}`.toLowerCase().includes(q);
    });
  }, [query, ailment, plantId]);

  useEffect(() => {
    if (!focusId) return;
    document.getElementById(focusId)?.scrollIntoView({ block: "start" });
  }, [focusId]);

  const plantOptions = [...new Set(remedies.flatMap((item) => item.plantIds))]
    .map((id) => plants.find((plant) => plant.id === id))
    .filter((plant): plant is NonNullable<typeof plant> => Boolean(plant))
    .sort((a, b) => a.commonName.localeCompare(b.commonName));

  return (
    <div>
      <p className="kicker">UK herbs, with limits</p>
      <h1>Natural & Herbal Remedies</h1>
      <p className="lede lede-full">
        Preparation ratios and ailment lookups for common British and Irish plants. These are traditional self-help notes, not a substitute for medicine, a midwife, or emergency care.
      </p>
      <p className="lede lede-short">Traditional self-help notes. Not a substitute for medicine or emergency care.</p>
      <div className="callout critical">
        <strong>CRITICAL WARNING</strong>
        <span className="lede-full">Herbs do not replace insulin, antibiotics, inhalers, or emergency treatment. If someone is struggling to breathe, bleeding heavily, confused, or getting worse, call 999 or 112.</span>
        <span className="lede-short">Herbs do not replace emergency treatment. Call 999 or 112 if someone is getting worse.</span>
      </div>
      <h2>Ailment and plant lookup</h2>
      <div className="plant-filters panel">
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search remedies, plants, ailments…" />
        <div className="filters">
          <select value={ailment} onChange={(event) => setAilment(event.target.value as AilmentId | "")}>
            <option value="">Any ailment</option>
            {Object.entries(ailmentLabel).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
          <select value={plantId} onChange={(event) => setPlantId(event.target.value)}>
            <option value="">Any plant</option>
            {plantOptions.map((plant) => <option key={plant.id} value={plant.id}>{plant.commonName}</option>)}
          </select>
        </div>
        <p className="mono">{filtered.length} of {remedies.length} remedies</p>
      </div>
      <h2>Preparation methods</h2>
      <div className="card-grid method-grid">
        {remedyMethods.map((method) => (
          <article className="card" key={method.id}>
            <h3>{method.title}</h3>
            <p>{method.ratio}</p>
            <ul className="bullets">{method.steps.map((step) => <li key={step}>{step}</li>)}</ul>
          </article>
        ))}
      </div>
      <div className="card-grid remedy-results">
        {filtered.map((item) => (
          <article className="panel" key={item.id} id={item.id}>
            <h3>{item.name}</h3>
            <p>{item.ailments.map((id) => ailmentLabel[id]).join(" · ")}</p>
            <p>{item.preparation}</p>
            <p><strong>Dose:</strong> {item.dose}</p>
            <p><strong>Cautions:</strong> {item.cautions}</p>
            <p><strong>Do not use if:</strong> {item.contraindications}</p>
            <div className="callout warning">
              <strong>RED FLAGS</strong>
              {item.redFlags}
            </div>
            <p>
              {item.plantIds.map((id) => {
                const plant = plants.find((entry) => entry.id === id);
                return plant ? <a key={id} className="ghost-btn" href={`#/plants/${id}`}>{plant.commonName}</a> : null;
              })}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
