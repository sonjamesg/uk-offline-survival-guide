import { v6Sections, v6Guides } from "../data/v6";
import { regionProfile, type RegionId } from "../lib/region";

export function EssentialsHub({ region, sectionId }: { region: RegionId; sectionId?: string }) {
  const profile = regionProfile(region);
  const section = v6Sections.find((item) => item.id === sectionId);
  const list = section ? v6Guides.filter((article) => section.ids.includes(article.id)) : [];

  if (sectionId && !section) {
    return <p>Section not found.</p>;
  }

  return (
    <div>
      <p className="kicker">Fifty essential topics</p>
      <h1>{section ? section.title : "UK & Ireland Survival Encyclopedia"}</h1>
      <p className="lede lede-full">
        {section
          ? section.blurb
          : "Craft, food, fieldcraft, medical care, and reference tables. These pages add depth beside the earlier guides. They do not replace them."}
      </p>
      <p className="lede lede-short">{section ? section.blurb : "Craft, food, fieldcraft, and reference tables for Britain and Ireland."}</p>
      <section className="panel region-panel">
        <h2>{profile.label}</h2>
        <p>{profile.climate}</p>
        <p><strong>Emergency:</strong> {profile.emergency}. {profile.urgent}.</p>
        <p><strong>Rescue:</strong> {profile.rescue}</p>
      </section>
      <div className="filters">
        <a className="ghost-btn" href="#/essentials"><span className="chip-full">All sections</span><span className="chip-short">All</span></a>
        {v6Sections.map((item) => (
          <a key={item.id} className="ghost-btn" href={`#/essentials/${item.id}`}>
            <span className="chip-full">{item.title}</span>
            <span className="chip-short">{item.id === "craft" ? "Craft" : item.id === "food" ? "Food" : item.id === "field" ? "Wildlife" : item.id === "medical" ? "Medical" : "Reference"}</span>
          </a>
        ))}
      </div>
      {!section && (
        <div className="card-grid">
          {v6Sections.map((item) => (
            <a key={item.id} className="card" href={`#/essentials/${item.id}`}>
              <div className="meta"><span>{item.ids.length} guides</span></div>
              <h3>{item.title}</h3>
              <p>{item.blurb}</p>
            </a>
          ))}
        </div>
      )}
      {section && (
        <div className="card-grid">
          {list.map((article) => (
            <a key={article.id} className="card" href={`#/guide/${article.id}`}>
              <div className="meta"><span className={`badge ${article.severity}`}>{article.severity}</span><span>{article.domain}</span></div>
              <h3>{article.title}</h3>
              <p>{article.summary}</p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
