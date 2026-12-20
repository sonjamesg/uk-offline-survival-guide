import { radioGuides } from "../data/radio-guides";
import { v5Guides } from "../data/v5-guides";
import { regionProfile, type RegionId } from "../lib/region";

export function SurvivalPackHub({ region }: { region: RegionId }) {
  const profile = regionProfile(region);
  return (
    <div>
      <p className="kicker">Deep field guides</p>
      <h1>All-Scenarios Survival Pack</h1>
      <p className="lede">
        Illustrated guides for childbirth, dental care, animals, vehicles, water, food, seed, weather, navigation, electrics, and morale. Written for Britain and Ireland, with metric units.
      </p>
      <section className="panel region-panel">
        <h2>{profile.label}</h2>
        <p>{profile.climate}</p>
        <p><strong>Weather:</strong> {profile.weather}</p>
        <p><strong>Growing:</strong> {profile.growing}</p>
        <p><strong>Emergency:</strong> {profile.emergency}. {profile.urgent}.</p>
      </section>
      <div className="card-grid">
        {v5Guides.map((article) => (
          <a key={article.id} className="card" href={`#/guide/${article.id}`}>
            <div className="meta"><span className={`badge ${article.severity}`}>{article.severity}</span><span>{article.domain}</span></div>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

export function RadioHub({ region }: { region: RegionId }) {
  const profile = regionProfile(region);
  return (
    <div>
      <p className="kicker">Receive the news</p>
      <h1>FM, AM & Long-Wave Radio</h1>
      <p className="lede">
        Repair a crackly set, build a zero-power crystal radio, and boost FM or AM reception. These pages are for listening. They do not cover transmitting.
      </p>
      <section className="panel region-panel">
        <h2>{profile.label}</h2>
        <p>{profile.weather}</p>
        <p>BBC Radio 4 long wave on 198 kHz is the usual UK target where coverage remains. In Ireland, try RTÉ and local FM as well as any BBC signal you can still hear.</p>
      </section>
      <div className="toolbar">
        <a className="solid-btn" href="#/guide/offgrid-comms">Off-grid comms</a>
        <a className="ghost-btn" href="#/guide/emergency-radio">Emergency radio</a>
      </div>
      <div className="card-grid">
        {radioGuides.map((article) => (
          <a key={article.id} className="card" href={`#/guide/${article.id}`}>
            <div className="meta"><span className={`badge ${article.severity}`}>{article.severity}</span></div>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
