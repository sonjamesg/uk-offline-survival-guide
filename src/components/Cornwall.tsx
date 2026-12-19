import { coastSpecies, cookingGuides, cornwallGuides, fungi, growingGuides } from "../data";
import { coastImagePath } from "../data/coast";
import { fungusImagePath } from "../data/fungi";
import { FieldDiagram } from "./Diagrams";

export function CornwallHub() {
  return (
    <div>
      <p className="kicker">Newquay and the north coast</p>
      <h1>Cornwall & Coastal Survival</h1>
      <p className="lede">
        Practical shorecraft for Newquay: fishing, free baits, Atlantic tide and swell, fish preservation,
        and the photographed fish and shellfish that actually turn up on this coast.
      </p>
      <div className="callout critical">
        <strong>CRITICAL WARNING</strong>
        Check tide, swell, and an exit before you step onto a ledge or estuary flat. If someone is cut off or in the water, call 999 and ask for the Coastguard.
      </div>
      <div className="card-grid">
        {cornwallGuides.map((article) => (
          <a key={article.id} className="card" href={`#/guide/${article.id}`}>
            <div className="meta"><span className={`badge ${article.severity}`}>{article.severity}</span></div>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
          </a>
        ))}
        <a className="card" href="#/coast">
          <h3>Fish & shellfish library</h3>
          <p>{coastSpecies.length} photographed Cornish species with marks, bait, and season.</p>
        </a>
        <a className="card" href="#/guide/uk-coastal-foraging">
          <h3>Coastal plants & seaweed</h3>
          <p>Shore greens and the tide rules that keep a forage from becoming a rescue.</p>
        </a>
        <a className="card" href="#/guide/seawater-still-salt">
          <h3>Seawater stills & sea salt</h3>
          <p>Distil drinking water and harvest Cornish sea salt. Do not drink seawater.</p>
        </a>
      </div>
      <h2>Species on this coast</h2>
      <div className="plant-grid">
        {coastSpecies.slice(0, 6).map((item) => (
          <a key={item.id} className="plant-card" href={`#/coast/${item.id}`}>
            <img className="plant-card-photo" src={coastImagePath(item.id)} alt={item.commonName} loading="lazy" />
            <div className="plant-card-body">
              <h3>{item.commonName}</h3>
              <p>{item.seasonNote}</p>
            </div>
          </a>
        ))}
      </div>
      <p><a className="ghost-btn" href="#/coast">Open the full fish and shellfish library</a></p>
      <h2>Fishing rigs</h2>
      <div className="diagram-grid">
        <FieldDiagram id="bottle-handline" />
        <FieldDiagram id="feather-rig" />
        <FieldDiagram id="sliding-float" />
        <FieldDiagram id="running-ledger" />
      </div>
    </div>
  );
}

export function CookingHub() {
  return (
    <div>
      <p className="kicker">Zero-power cooking</p>
      <h1>Cooking & Fuel Progression</h1>
      <p className="lede">
        Stockpile fuel while you can, then cook with Cornwall’s real low-wood fuels, hayboxes, and cold food when fire is impossible.
      </p>
      <div className="card-grid">
        {cookingGuides.map((article) => (
          <a key={article.id} className="card" href={`#/guide/${article.id}`}>
            <div className="meta"><span className={`badge ${article.severity}`}>{article.severity}</span></div>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
          </a>
        ))}
      </div>
      <div className="diagram-grid">
        <FieldDiagram id="rocket-stove" />
        <FieldDiagram id="haybox" />
        <FieldDiagram id="solar-oven" />
      </div>
    </div>
  );
}

export function GrowingHub() {
  return (
    <div>
      <p className="kicker">Mild, windy, maritime Cornwall</p>
      <h1>Fast Survival Crops</h1>
      <p className="lede">
        Food that arrives in days, calories that last the winter, and growing tactics for salt wind, small gardens, and no power.
      </p>
      <div className="card-grid">
        {growingGuides.filter((article) => article.domain === "growing").map((article) => (
          <a key={article.id} className="card" href={`#/guide/${article.id}`}>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

export function FungiHubPreview() {
  return (
    <div className="plant-grid">
      {fungi.slice(0, 3).map((item) => (
        <a key={item.id} className="plant-card" href={`#/fungi/${item.id}`}>
          <img className="plant-card-photo" src={fungusImagePath(item.id)} alt={item.commonName} loading="lazy" />
          <div className="plant-card-body"><h3>{item.commonName}</h3></div>
        </a>
      ))}
    </div>
  );
}
