import { useEffect, useMemo, useRef, useState } from "react";
import { bleachDose, boilMinutes, hydrationLitres, type BleachStrength } from "../lib/water";
import { morseTimeline, morseToText, textToMorse } from "../lib/morse";
import { checklists } from "../data/checklists";
import { wizardNodes, wizardResults } from "../data/wizard";
import { loadJson, saveJson } from "../lib/storage";

export function WaterTool() {
  const [litres, setLitres] = useState(4);
  const [strength, setStrength] = useState<BleachStrength>(6);
  const [cloudy, setCloudy] = useState(false);
  const [altitude, setAltitude] = useState(200);
  const [temp, setTemp] = useState(22);
  const [exertion, setExertion] = useState<"rest" | "moderate" | "hard">("moderate");
  const dose = bleachDose(litres, strength, cloudy);

  return (
    <div>
      <p className="kicker">Field tool</p>
      <h1>Water Purification & Hydration</h1>
      <p className="lede">Exact bleach dosing, altitude boiling time, and a daily water estimate. Clarify cloudy water first.</p>
      <div className="grid-2">
        <section className="panel">
          <h2>Bleach dose</h2>
          <div className="form-row">
            <label>
              Litres
              <input type="number" min={0.25} step={0.25} value={litres} onChange={(e) => setLitres(Number(e.target.value))} />
            </label>
            <label>
              Bleach strength
              <select value={strength} onChange={(e) => setStrength(Number(e.target.value) as BleachStrength)}>
                <option value={5.25}>5.25%</option>
                <option value={6}>6%</option>
                <option value={8.25}>8.25%</option>
              </select>
            </label>
            <label>
              Clarity
              <select value={cloudy ? "cloudy" : "clear"} onChange={(e) => setCloudy(e.target.value === "cloudy")}>
                <option value="clear">Clear</option>
                <option value="cloudy">Cloudy</option>
              </select>
            </label>
          </div>
          <p className="mono">
            {dose.drops} drops · {dose.millilitres} mL · {dose.teaspoons} tsp
          </p>
          <p>{dose.note}</p>
          <div className="callout warning">
            <strong>WARNING</strong>
            Use regular unscented sodium hypochlorite only. Bleach does not remove fuel, salt, or fallout chemicals.
          </div>
        </section>
        <section className="panel">
          <h2>Boiling & hydration</h2>
          <div className="form-row">
            <label>
              Altitude (m)
              <input type="number" value={altitude} onChange={(e) => setAltitude(Number(e.target.value))} />
            </label>
            <label>
              Air temp (°C)
              <input type="number" value={temp} onChange={(e) => setTemp(Number(e.target.value))} />
            </label>
            <label>
              Exertion
              <select value={exertion} onChange={(e) => setExertion(e.target.value as typeof exertion)}>
                <option value="rest">Rest</option>
                <option value="moderate">Moderate work</option>
                <option value="hard">Hard work</option>
              </select>
            </label>
          </div>
          <p>
            Rolling boil: <strong>{boilMinutes(altitude)} minute{boilMinutes(altitude) > 1 ? "s" : ""}</strong>
          </p>
          <p>
            Estimated daily water: <strong>{hydrationLitres(temp, exertion)} litres</strong> per adult. This is a planning estimate, not a medical prescription.
          </p>
        </section>
      </div>
    </div>
  );
}

export function MorseTool() {
  const [text, setText] = useState("SOS");
  const [morse, setMorse] = useState(textToMorse("SOS"));
  const [flashing, setFlashing] = useState(false);
  const [lit, setLit] = useState(false);
  const stopRef = useRef(false);

  useEffect(() => {
    setMorse(textToMorse(text));
  }, [text]);

  async function play(visual: boolean) {
    stopRef.current = false;
    const timeline = morseTimeline(morse, 90);
    let audio: AudioContext | null = null;
    if (!visual) audio = new AudioContext();
    if (visual) setFlashing(true);
    for (const event of timeline) {
      if (stopRef.current) break;
      setLit(event.on);
      if (audio && event.on) {
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.frequency.value = 700;
        gain.gain.value = 0.05;
        osc.connect(gain);
        gain.connect(audio.destination);
        osc.start();
        await new Promise((r) => setTimeout(r, event.ms));
        osc.stop();
      } else {
        await new Promise((r) => setTimeout(r, event.ms));
      }
    }
    setLit(false);
    setFlashing(false);
    await audio?.close();
  }

  return (
    <div>
      <p className="kicker">Field tool</p>
      <h1>Morse Code Translator & Signaler</h1>
      <div className="grid-2">
        <section className="panel">
          <h2>Text</h2>
          <textarea value={text} onChange={(e) => setText(e.target.value)} />
          <h2>Morse</h2>
          <textarea
            value={morse}
            onChange={(e) => {
              setMorse(e.target.value);
              setText(morseToText(e.target.value));
            }}
          />
          <div className="toolbar">
            <button className="solid-btn" onClick={() => play(false)}>Play tone</button>
            <button className="ghost-btn" onClick={() => play(true)}>Flash signal</button>
            <button className="ghost-btn" onClick={() => { setText("SOS WE ARE HERE"); }}>SOS message</button>
          </div>
        </section>
        <section className="panel">
          <h2>Timing</h2>
          <p>A dash is three dots long. SOS is sent as one continuous signal: ··· ——— ···</p>
          <p>Use the full-screen flasher in darkness. Point the screen or a torch toward the searcher and repeat.</p>
        </section>
      </div>
      {flashing && (
        <button className={`flash-screen ${lit ? "on" : ""}`} onClick={() => { stopRef.current = true; setFlashing(false); }}>
          {lit ? "SIGNAL" : "DARK"} · tap to stop
        </button>
      )}
    </div>
  );
}

interface StoredChecklist {
  checked: Record<string, boolean>;
  custom: Array<{ id: string; label: string; category: string }>;
}

export function ChecklistTool({ listId }: { listId?: string }) {
  const list = checklists.find((item) => item.id === listId) ?? checklists[0];
  const storageKey = `checklist:${list.id}`;
  const [state, setState] = useState<StoredChecklist>(() =>
    loadJson(storageKey, { checked: {}, custom: [] }),
  );
  const [filter, setFilter] = useState("all");
  const [draft, setDraft] = useState("");

  useEffect(() => {
    setState(loadJson(storageKey, { checked: {}, custom: [] }));
  }, [storageKey]);

  useEffect(() => {
    saveJson(storageKey, state);
  }, [state, storageKey]);

  const allItems = useMemo(
    () => [
      ...list.items,
      ...state.custom.map((item) => ({ ...item, essential: false })),
    ],
    [list.items, state.custom],
  );
  const categories = ["all", ...new Set(allItems.map((item) => item.category))];
  const visible = allItems.filter((item) => filter === "all" || item.category === filter);
  const done = allItems.filter((item) => state.checked[item.id]).length;
  const pct = allItems.length ? Math.round((done / allItems.length) * 100) : 0;

  return (
    <div>
      <p className="kicker">Preparedness</p>
      <h1>{list.title}</h1>
      <p className="lede">{list.summary}</p>
      <div className="filters">
        {checklists.map((item) => (
          <a key={item.id} className={item.id === list.id ? "solid-btn" : "ghost-btn"} href={`#/checklists/${item.id}`}>
            {item.title}
          </a>
        ))}
      </div>
      <div className="panel">
        <div className="meta">
          <span>{pct}% ready</span>
          <span>{done}/{allItems.length} packed</span>
        </div>
        <div className="progress"><span style={{ width: `${pct}%` }} /></div>
        <div className="filters">
          {categories.map((category) => (
            <button key={category} className={filter === category ? "solid-btn" : "ghost-btn"} onClick={() => setFilter(category)}>
              {category}
            </button>
          ))}
        </div>
        <ul className="checklist">
          {visible.map((item) => (
            <li key={item.id}>
              <label>
                <input
                  type="checkbox"
                  checked={Boolean(state.checked[item.id])}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      checked: { ...prev.checked, [item.id]: e.target.checked },
                    }))
                  }
                />{" "}
                {item.label} <span className="badge">{item.category}</span>
              </label>
            </li>
          ))}
        </ul>
        <div className="form-row">
          <input type="text" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Add custom item" />
          <button
            className="solid-btn"
            onClick={() => {
              if (!draft.trim()) return;
              const id = `custom-${Date.now()}`;
              setState((prev) => ({
                ...prev,
                custom: [...prev.custom, { id, label: draft.trim(), category: "Custom" }],
              }));
              setDraft("");
            }}
          >
            Add item
          </button>
        </div>
      </div>
    </div>
  );
}

export function WizardTool() {
  const [nodeId, setNodeId] = useState("start");
  const [resultId, setResultId] = useState<string | null>(null);
  const node = wizardNodes.find((item) => item.id === nodeId) ?? wizardNodes[0];
  const result = wizardResults.find((item) => item.id === resultId);

  return (
    <div>
      <p className="kicker">Triage</p>
      <h1>Emergency Scenario Wizard</h1>
      {!result && (
        <section className="panel">
          <h2>{node.prompt}</h2>
          {node.help && <p>{node.help}</p>}
          <div className="grid-2">
            {node.options.map((option) => (
              <button
                key={option.id}
                className="card"
                onClick={() => {
                  if (option.result) setResultId(option.result);
                  else if (option.next) setNodeId(option.next);
                }}
              >
                <h3>{option.label}</h3>
              </button>
            ))}
          </div>
        </section>
      )}
      {result && (
        <section className="panel">
          <span className={`badge ${result.urgency}`}>{result.urgency}</span>
          <h2>{result.title}</h2>
          <ol className="steps">
            {result.actions.map((action) => (
              <li key={action}>{action}</li>
            ))}
          </ol>
          <div className="toolbar">
            {result.links.map((link) => (
              <a key={link.href} className="solid-btn" href={link.href}>{link.label}</a>
            ))}
            <button className="ghost-btn" onClick={() => { setResultId(null); setNodeId("start"); }}>
              Start over
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
