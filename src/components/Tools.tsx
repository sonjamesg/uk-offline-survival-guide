import { useEffect, useMemo, useRef, useState } from "react";
import { bleachDose, boilMinutes, hydrationLitres, sodisHours, tabletPlan, type BleachStrength } from "../lib/water";
import { MORSE, morseTimeline, morseToText, textToMorse } from "../lib/morse";
import { checklists } from "../data/checklists";
import { wizardNodes, wizardResults } from "../data/wizard";
import { loadJson, saveJson } from "../lib/storage";

function readNumber(value: string, fallback = 0) {
  if (value.trim() === "") return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function WaterTool() {
  const [litres, setLitres] = useState(4);
  const [strength, setStrength] = useState<BleachStrength>(5);
  const [cloudy, setCloudy] = useState(false);
  const [veryCold, setVeryCold] = useState(false);
  const [altitude, setAltitude] = useState(200);
  const [temp, setTemp] = useState(15);
  const [exertion, setExertion] = useState<"rest" | "moderate" | "hard">("moderate");
  const [sunny, setSunny] = useState(true);
  const dose = bleachDose(litres, strength, cloudy, veryCold);
  const tablets = tabletPlan(litres, cloudy);

  return (
    <div>
      <p className="kicker">Field tool</p>
      <h1>Water Purification & Hydration</h1>
      <p className="lede">Clear figures for bleach, tablets, boiling, and SODIS. Clarify cloudy water first. None of these methods remove fuel, salt, or chemical contamination.</p>
      <section className="panel result-card">
        <p className="kicker">Bleach to add</p>
        <p className="result-figure">{dose.drops} drops</p>
        <p>{dose.working}</p>
        <p>{dose.millilitres} mL · wait {dose.waitMinutes} minutes · then check for a faint chlorine smell.</p>
      </section>
      <div className="grid-2">
        <section className="panel">
          <h2>Bleach dose</h2>
          <div className="form-row">
            <label>
              Litres
              <input type="number" min={0} step={0.25} value={litres} onChange={(event) => setLitres(Math.max(0, readNumber(event.target.value)))} />
            </label>
            <label>
              Bleach strength
              <select value={strength} onChange={(event) => setStrength(Number(event.target.value) as BleachStrength)}>
                <option value={4.5}>4.5% UK thin bleach</option>
                <option value={5}>5% household bleach</option>
                <option value={6}>6%</option>
                <option value={8.25}>8.25%</option>
                <option value={1}>1% sterilising fluid</option>
              </select>
            </label>
            <label>
              Clarity
              <select value={cloudy ? "cloudy" : "clear"} onChange={(event) => setCloudy(event.target.value === "cloudy")}>
                <option value="clear">Clear</option>
                <option value="cloudy">Cloudy</option>
              </select>
            </label>
          </div>
          <label className="check-inline">
            <input type="checkbox" checked={veryCold} onChange={(event) => setVeryCold(event.target.checked)} />
            Very cold water
          </label>
          <p>{dose.note}</p>
          <div className="calc-breakdown">
            <h3>How this is calculated</h3>
            <p>Clear water at 5–9% bleach: 2 drops per litre. Cloudy or very cold water doubles that. 1% fluid: 10 drops per litre. Weaker UK bleach is scaled up from the 6% figure and rounded up.</p>
            <p>20 drops = 1 mL, so {dose.drops} drops = {dose.millilitres} mL.</p>
          </div>
          <div className="callout warning">
            <strong>WARNING</strong>
            Use regular unscented sodium hypochlorite only. Never use scented, colour-safe, or thickened gel bleach. If there is no faint chlorine smell after 30 minutes, repeat the dose and wait another 15 minutes.
          </div>
        </section>
        <section className="panel">
          <h2>Tablets, boiling, SODIS</h2>
          <p>Purification tablets: <strong>{tablets.tablets}</strong> for {tablets.litres} litre{tablets.litres === 1 ? "" : "s"} if the packet treats 1 litre each.</p>
          <p>{tablets.note}</p>
          <div className="form-row">
            <label>
              Altitude (m)
              <input type="number" value={altitude} onChange={(event) => setAltitude(readNumber(event.target.value))} />
            </label>
            <label>
              Air temp (°C)
              <input type="number" value={temp} onChange={(event) => setTemp(readNumber(event.target.value, 15))} />
            </label>
            <label>
              Exertion
              <select value={exertion} onChange={(event) => setExertion(event.target.value as typeof exertion)}>
                <option value="rest">Rest</option>
                <option value="moderate">Moderate work</option>
                <option value="hard">Hard work</option>
              </select>
            </label>
          </div>
          <p>
            Rolling boil: <strong>{boilMinutes(altitude)} minute{boilMinutes(altitude) > 1 ? "s" : ""}</strong>
          </p>
          <p>Britain and Ireland are below 2,000 m, including Ben Nevis at 1,345 m, so a 1-minute rolling boil is the local rule. Above 2,000 m, boil for 3 minutes.</p>
          <p>
            SODIS: clear PET bottle, clear water, <strong>{sodisHours(sunny)} hours</strong> {sunny ? "in bright sun" : "if the sky stays cloudy"}.
          </p>
          <button type="button" className={sunny ? "solid-btn" : "ghost-btn"} onClick={() => setSunny((value) => !value)}>
            {sunny ? "Bright sun" : "Cloudy sky"}
          </button>
          <p>SODIS does not work for cloudy water. Boiling is the more reliable UK method when you have fuel.</p>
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
  const [sound, setSound] = useState(true);
  const [sending, setSending] = useState(false);
  const stopRef = useRef(false);

  useEffect(() => {
    setMorse(textToMorse(text));
  }, [text]);

  async function play(visual: boolean, loop: boolean, signal = morse) {
    stopRef.current = false;
    setSending(true);
    const timeline = morseTimeline(signal || textToMorse("SOS"), 90);
    let audio: AudioContext | null = null;
    if (sound) audio = new AudioContext();
    if (visual) setFlashing(true);
    do {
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
          await new Promise((resolve) => setTimeout(resolve, event.ms));
          osc.stop();
        } else {
          await new Promise((resolve) => setTimeout(resolve, event.ms));
        }
      }
      if (loop && !stopRef.current) await new Promise((resolve) => setTimeout(resolve, 630));
    } while (loop && !stopRef.current);
    setLit(false);
    setFlashing(false);
    setSending(false);
    await audio?.close();
  }

  function stopSignal() {
    stopRef.current = true;
    setFlashing(false);
    setLit(false);
    setSending(false);
  }

  return (
    <div>
      <p className="kicker">Field tool</p>
      <h1>Morse Code Translator & Signaler</h1>
      <p className="lede">SOS is three dots, three dashes, three dots, sent as one continuous signal. Repeat it until someone answers.</p>
      <button
        type="button"
        className={`sos-btn ${sending ? "live" : ""}`}
        onClick={() => {
          if (sending) stopSignal();
          else {
            setText("SOS");
            void play(true, true, textToMorse("SOS"));
          }
        }}
      >
        {sending ? "Stop SOS" : "Start SOS"}
      </button>
      <div className="toolbar">
        <button type="button" className={sound ? "solid-btn" : "ghost-btn"} onClick={() => setSound((value) => !value)}>
          {sound ? "Sound on" : "Sound off"}
        </button>
        <button type="button" className="ghost-btn" onClick={() => void play(false, false)} disabled={sending}>Play tone</button>
        <button type="button" className="ghost-btn" onClick={() => void play(true, false)} disabled={sending}>Flash once</button>
      </div>
      <div className="grid-2">
        <section className="panel">
          <h2>Text</h2>
          <textarea value={text} onChange={(event) => setText(event.target.value)} />
          <h2>Morse</h2>
          <textarea
            value={morse}
            onChange={(event) => {
              setMorse(event.target.value);
              setText(morseToText(event.target.value));
            }}
          />
        </section>
        <section className="panel">
          <h2>Morse chart</h2>
          <div className="morse-chart">
            {Object.entries(MORSE).map(([letter, code]) => (
              <span key={letter}><strong>{letter}</strong> {code}</span>
            ))}
          </div>
          <p>A dash is three dots long. Leave a short gap between letters and a longer gap between words.</p>
        </section>
      </div>
      {flashing && (
        <button className={`flash-screen ${lit ? "on" : ""}`} onClick={stopSignal}>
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
