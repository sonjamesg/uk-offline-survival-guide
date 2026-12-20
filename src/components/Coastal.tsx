import { coastSpecies, cookingGuides, coastalGuides, fungi, growingGuides } from "../data";
import { coastImagePath } from "../data/coast";
import { fungusImagePath } from "../data/fungi";
import { regionProfile, type RegionId } from "../lib/region";
import { FieldDiagram } from "./Diagrams";

export function CoastalHub({ region }: { region: RegionId }) {
  const profile = regionProfile(region);
  return (
    <div>
      <p className="kicker">Coasts, tides, and regional ground</p>
      <h1>Coastal & Regional Survival</h1>
      <p className="lede">
        Shorecraft for the Atlantic, North Sea, Irish Sea, and Channel: fishing, baits, tide and swell, and fish preservation.
        Cornwall and Newquay stay as a worked example. The same cut-off and swell rules apply from Kent to Donegal and the Scottish islands.
      </p>
      <section className="panel region-panel">
        <h2>{profile.label}</h2>
        <p>{profile.climate}</p>
        <ul className="bullets">{profile.hazards.map((item) => <li key={item}>{item}</li>)}</ul>
        <p><strong>Rescue:</strong> {profile.rescue}</p>
        <p><strong>Floods:</strong> {profile.flood}</p>
      </section>
      <div className="callout critical">
        <strong>CRITICAL WARNING</strong>
        Check tide, swell, and an exit before you step onto a ledge or estuary flat. If someone is cut off or in the water, call 999 and ask for the Coastguard.
      </div>
      <div className="card-grid">
        {coastalGuides.map((article) => (
          <a key={article.id} className="card" href={`#/guide/${article.id}`}>
            <div className="meta"><span className={`badge ${article.severity}`}>{article.severity}</span></div>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
          </a>
        ))}
        <a className="card" href="#/coast">
          <h3>Fish & shellfish library</h3>
          <p>{coastSpecies.length} photographed coastal species with marks, bait, and season.</p>
        </a>
        <a className="card" href="#/guide/uk-coastal-foraging">
          <h3>Coastal plants & seaweed</h3>
          <p>Shore greens and the tide rules that keep a forage from becoming a rescue.</p>
        </a>
        <a className="card" href="#/guide/seawater-still-salt">
          <h3>Seawater stills & sea salt</h3>
          <p>Distil drinking water and harvest sea salt. Do not drink seawater.</p>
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
        Stockpile fuel while you can, then cook with low-wood fuels, clay and pit ovens, hayboxes, and cold food when fire is impossible.
      </p>
      <div className="toolbar">
        <a className="solid-btn" href="#/guide/clay-pit-bbq">Clay ovens, pit ovens & BBQs</a>
        <a className="ghost-btn" href="#/guide/field-tools-blades">Field tools, blades & sharpening</a>
      </div>
      <div className="card-grid hub-grid">
        {cookingGuides.map((article) => (
          <a key={article.id} className="card" href={`#/guide/${article.id}`}>
            <div className="meta"><span className={`badge ${article.severity}`}>{article.severity}</span></div>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
          </a>
        ))}
        <a className="card" href="#/guide/field-tools-blades">
          <div className="meta"><span className="badge high">high</span></div>
          <h3>DIY Field Tools, Blades & Sharpening</h3>
          <p>Flint flakes, scrap-metal blades, a hafted axe, and sharpening without a shop stone.</p>
        </a>
      </div>
      <div className="diagram-grid">
        <FieldDiagram id="rocket-stove" />
        <FieldDiagram id="haybox" />
        <FieldDiagram id="solar-oven" />
        <FieldDiagram id="clay-oven" />
        <FieldDiagram id="pit-oven" />
        <FieldDiagram id="keyhole-grill" />
      </div>
    </div>
  );
}

export function GrowingHub({ region }: { region: RegionId }) {
  const profile = regionProfile(region);
  return (
    <div>
      <p className="kicker">Growing across Britain and Ireland</p>
      <h1>Fast Survival Crops</h1>
      <p className="lede">
        Food that arrives in days, calories that last the winter, and growing tactics for salt wind, small gardens, and no power.
      </p>
      <section className="panel region-panel">
        <h2>{profile.label} growing note</h2>
        <p>{profile.growing}</p>
      </section>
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

export function CornwallHub({ region }: { region: RegionId }) {
  return <CoastalHub region={region} />;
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
