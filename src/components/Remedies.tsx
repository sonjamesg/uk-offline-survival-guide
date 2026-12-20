import { useEffect, useMemo, useState } from "react";
import { plants } from "../data";
import { plantImagePath } from "../data/plants";
import { ailmentLabel, remedies, remedyMethods, type AilmentId } from "../data/remedies";
import { FilterBar } from "./FilterBar";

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
      <p className="lede lede-short">Traditional self-help notes. Herbs do not replace emergency treatment. Call 999 or 112 if someone is getting worse.</p>
      <FilterBar
        query={query}
        onQuery={setQuery}
        placeholder="Search remedies, plants, ailments…"
        countLabel={`${filtered.length} of ${remedies.length} remedies`}
        activeCount={(ailment ? 1 : 0) + (plantId ? 1 : 0)}
      >
        <select value={ailment} onChange={(event) => setAilment(event.target.value as AilmentId | "")}>
          <option value="">Any ailment</option>
          {Object.entries(ailmentLabel).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
        <select value={plantId} onChange={(event) => setPlantId(event.target.value)}>
          <option value="">Any plant</option>
          {plantOptions.map((plant) => <option key={plant.id} value={plant.id}>{plant.commonName}</option>)}
        </select>
      </FilterBar>
      <div className="plant-grid remedy-results">
        {filtered.map((item) => {
          const plant = plants.find((entry) => entry.id === item.plantIds[0]);
          return (
            <article className="plant-card remedy-card" key={item.id} id={item.id}>
              {plant && <img className="plant-card-photo" src={plantImagePath(plant.id)} alt={plant.commonName} loading="lazy" />}
              <div className="plant-card-body">
                <h3>{item.name}</h3>
                <p>{item.ailments.map((id) => ailmentLabel[id]).join(" · ")}</p>
                <p>{item.preparation}</p>
                <dl className="remedy-facts">
                  <div><dt>Dose</dt><dd>{item.dose}</dd></div>
                  <div><dt>Cautions</dt><dd>{item.cautions}</dd></div>
                  <div><dt>Do not use if</dt><dd>{item.contraindications}</dd></div>
                  <div className="remedy-flags"><dt>RED FLAGS</dt><dd>{item.redFlags}</dd></div>
                </dl>
                <p className="remedy-links">
                  {item.plantIds.map((id) => {
                    const linked = plants.find((entry) => entry.id === id);
                    return linked ? <a key={id} className="ghost-btn" href={`#/plants/${id}`}>{linked.commonName}</a> : null;
                  })}
                </p>
              </div>
            </article>
          );
        })}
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
    </div>
  );
}
