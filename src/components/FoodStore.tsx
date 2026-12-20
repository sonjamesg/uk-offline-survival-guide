import { useMemo, useState } from "react";
import { storageCategoryLabel, storageFoods, type StorageCategory } from "../data/storage-foods";
import { storageGuides } from "../data/storage";
import { FieldDiagram } from "./Diagrams";

export function StorageHub() {
  return (
    <div>
      <p className="kicker">UK long-term food</p>
      <h1>Food Storage, Mylar & Canning</h1>
      <p className="lede">
        What to buy, how long it keeps, how to pack dry staples, how to bottle safely, and where to buy in bulk in Britain.
        {" "}<a href="#/tools/ration">Open the ration calculator</a> to see how long a store lasts.
      </p>
      <div className="card-grid hub-grid">
        <a className="card" href="#/storage/foods">
          <h3>Master food list</h3>
          <p>Search and filter shelf life, calories per kilogram, and storage notes.</p>
        </a>
        {storageGuides.map((article) => (
          <a key={article.id} className="card" href={`#/guide/${article.id}`}>
            <div className="meta"><span className={`badge ${article.severity}`}>{article.severity}</span></div>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
          </a>
        ))}
      </div>
      <div className="diagram-grid">
        <FieldDiagram id="mylar-seal" />
        <FieldDiagram id="canning-jars" />
      </div>
    </div>
  );
}

export function FoodStoreList() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<StorageCategory | "">("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return storageFoods.filter((food) => {
      if (category && food.category !== category) return false;
      if (!q) return true;
      return `${food.name} ${food.shelfLife} ${food.storage} ${food.notes}`.toLowerCase().includes(q);
    });
  }, [query, category]);

  return (
    <div>
      <p className="kicker">Master list</p>
      <h1>Long-Life Foods</h1>
      <p className="lede">
        Realistic household shelf lives for dry, cool storage. Packed figures assume sound food, not a damp shed.
        White rice can reach 25–30 years; brown rice cannot, because its oils go rancid.
      </p>
      <div className="plant-filters panel">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search rice, beans, honey, tins…"
        />
        <div className="filters">
          <select value={category} onChange={(event) => setCategory(event.target.value as StorageCategory | "")}>
            <option value="">Any category</option>
            {Object.entries(storageCategoryLabel).map(([id, label]) => (
              <option key={id} value={id}>{label}</option>
            ))}
          </select>
        </div>
        <p className="mono">{filtered.length} of {storageFoods.length} foods</p>
      </div>
      <div className="card-grid food-grid">
        {filtered.map((food) => (
          <article key={food.id} className="card storage-card">
            <div className="meta"><span>{storageCategoryLabel[food.category]}</span></div>
            <h3>{food.name}</h3>
            <p><strong>Shelf life:</strong> {food.shelfLife}</p>
            <p><strong>Calories/kg:</strong> {food.caloriesPerKg}</p>
            <p>{food.storage}</p>
            <p>{food.notes}</p>
          </article>
        ))}
      </div>
      {filtered.length === 0 && <p>No foods match that search.</p>}
    </div>
  );
}
