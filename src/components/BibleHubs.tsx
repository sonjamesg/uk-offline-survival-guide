import { catastropheGuides } from "../data/catastrophe";
import { freshwaterSpecies } from "../data/freshwater";
import { freshwaterImagePath } from "../data/freshwater";
import { homesteadGuides } from "../data/homestead";
import { sanitationGuides } from "../data/sanitation";
import { securityGuides } from "../data/security";
import { winterGuides } from "../data/winter";
import { regionProfile, type RegionId } from "../lib/region";
import { FieldDiagram } from "./Diagrams";

function GuideCards({ articles }: { articles: Array<{ id: string; title: string; summary: string; severity: string }> }) {
  return (
    <div className="card-grid">
      {articles.map((article) => (
        <a key={article.id} className="card" href={`#/guide/${article.id}`}>
          <div className="meta"><span className={`badge ${article.severity}`}>{article.severity}</span></div>
          <h3>{article.title}</h3>
          <p>{article.summary}</p>
        </a>
      ))}
    </div>
  );
}

export function HygieneHub() {
  return (
    <div>
      <p className="kicker">When the drains stop</p>
      <h1>Sanitation, Hygiene & Pests</h1>
      <p className="lede">Toilets, soap, laundry, care hygiene, and a food store that rats and weevils cannot open.</p>
      <GuideCards articles={sanitationGuides} />
      <div className="diagram-grid">
        <FieldDiagram id="twin-bucket" />
        <FieldDiagram id="pit-latrine" />
        <FieldDiagram id="tippy-tap" />
      </div>
    </div>
  );
}

export function WinterHub({ region }: { region: RegionId }) {
  const profile = regionProfile(region);
  return (
    <div>
      <p className="kicker">No power, no gas</p>
      <h1>Winter Survival</h1>
      <p className="lede">Heat one room, refuse deadly indoor fires, and stop pipes bursting in a hard freeze.</p>
      <section className="panel region-panel">
        <h2>{profile.label}</h2>
        <p>{profile.climate}</p>
        <p><strong>Weather:</strong> {profile.weather}</p>
      </section>
      <GuideCards articles={winterGuides} />
      <div className="diagram-grid">
        <FieldDiagram id="room-tent" />
        <FieldDiagram id="house-water" />
        <FieldDiagram id="three-layer" />
      </div>
    </div>
  );
}

export function SecurityHub() {
  return (
    <div>
      <p className="kicker">House, street, and trade</p>
      <h1>Security, Barter & Community</h1>
      <p className="lede">Harden the doors, keep light and smell down, and trade without showing the store.</p>
      <GuideCards articles={securityGuides} />
      <div className="diagram-grid">
        <FieldDiagram id="door-bar" />
        <FieldDiagram id="fallout-room" />
      </div>
    </div>
  );
}

export function HomesteadHub() {
  return (
    <div>
      <p className="kicker">Food, animals, and repairs</p>
      <h1>Freshwater, Livestock & Field Repairs</h1>
      <p className="lede">Inland fish, garden animals, pets, a bicycle, and the repairs that keep a household moving.</p>
      <GuideCards articles={homesteadGuides} />
      <h2>Freshwater library</h2>
      <div className="plant-grid">
        {freshwaterSpecies.slice(0, 6).map((item) => (
          <a key={item.id} className="plant-card" href={`#/freshwater/${item.id}`}>
            <img className="plant-card-photo" src={freshwaterImagePath(item.id)} alt={item.commonName} loading="lazy" />
            <div className="plant-card-body">
              <h3>{item.commonName}</h3>
              <p>{item.seasonNote}</p>
            </div>
          </a>
        ))}
      </div>
      <p><a className="ghost-btn" href="#/freshwater">Open the full inland library</a></p>
    </div>
  );
}

export function ScenariosHub({ region }: { region: RegionId }) {
  const profile = regionProfile(region);
  return (
    <div>
      <p className="kicker">When the emergency is bigger than the house</p>
      <h1>Extreme Scenarios</h1>
      <p className="lede">Fallout, chemical smoke, floods, storm surge, heatwave, and the decision to stay or leave.</p>
      <section className="panel region-panel">
        <h2>{profile.label}</h2>
        <p><strong>Emergency:</strong> {profile.emergency}</p>
        <p><strong>Floods:</strong> {profile.flood}</p>
        <p><strong>Weather:</strong> {profile.weather}</p>
        <p><strong>Rescue:</strong> {profile.rescue}</p>
      </section>
      <GuideCards articles={catastropheGuides} />
      <FieldDiagram id="fallout-room" />
    </div>
  );
}
