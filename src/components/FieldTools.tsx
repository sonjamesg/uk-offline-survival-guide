import { useEffect, useMemo, useRef, useState } from "react";
import { loadJson, saveJson } from "../lib/storage";
import { daysFromStock, planRation } from "../lib/ration";
import { estimateSun, shadowSouthHint } from "../lib/sun";
import { formatCoord, gridLabel, gridToLatLon, osGridReference } from "../lib/geo";
import { regionProfile, type RegionId } from "../lib/region";

export function RationTool() {
  const [mode, setMode] = useState<"plan" | "last">("plan");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(1);
  const [days, setDays] = useState(14);
  const [stock, setStock] = useState({
    riceKg: 10,
    oatsKg: 2,
    beansKg: 2,
    oilKg: 1,
    saltKg: 0.5,
    sugarKg: 1,
    waterLitres: 40,
  });
  const plan = useMemo(() => planRation({ adults, children, days }), [adults, children, days]);
  const lasting = useMemo(
    () => daysFromStock({ ...stock, adults, children }),
    [stock, adults, children],
  );

  return (
    <div>
      <p className="kicker">Field tool</p>
      <h1>Food & Water Ration Calculator</h1>
      <p className="lede">
        Planning figures for a UK or Irish household: 2,200 kcal per adult and 1,600 kcal per child, plus drinking and sanitation water. This is a stock estimate, not a medical diet.
      </p>
      <div className="toolbar">
        <button className={mode === "plan" ? "solid-btn" : "ghost-btn"} onClick={() => setMode("plan")}>How much to store</button>
        <button className={mode === "last" ? "solid-btn" : "ghost-btn"} onClick={() => setMode("last")}>How long will my stock last?</button>
      </div>
      <div className="form-row">
        <label>Adults<input type="number" min={0} value={adults} onChange={(e) => setAdults(Number(e.target.value))} /></label>
        <label>Children<input type="number" min={0} value={children} onChange={(e) => setChildren(Number(e.target.value))} /></label>
        {mode === "plan" && (
          <label>Days (7–365)<input type="number" min={7} max={365} value={days} onChange={(e) => setDays(Number(e.target.value))} /></label>
        )}
      </div>
      {mode === "plan" ? (
        <section className="panel">
          <h2>Store for {Math.min(365, Math.max(7, Math.round(days) || 7))} days</h2>
          <p>Daily target: <strong>{plan.dailyKcal.toLocaleString("en-GB")} kcal</strong>. Total: <strong>{plan.totalKcal.toLocaleString("en-GB")} kcal</strong>.</p>
          <p>Drinking water: <strong>{plan.drinkingLitres} litres</strong>. Sanitation and washing water: <strong>{plan.sanitationLitres} litres</strong>.</p>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Staple</th><th>Kilograms</th><th>Note</th></tr></thead>
              <tbody>
                {plan.staples.map((line) => (
                  <tr key={line.name}><td>{line.name}</td><td>{line.kg}</td><td>{line.note}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="table-cards">
            {plan.staples.map((line) => (
              <article className="table-card" key={line.name}>
                <p><strong>{line.name}:</strong> {line.kg} kg</p>
                <p>{line.note}</p>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <section className="panel">
          <h2>Current stock</h2>
          <div className="form-row">
            <label>Rice or pasta (kg)<input type="number" min={0} step={0.1} value={stock.riceKg} onChange={(e) => setStock({ ...stock, riceKg: Number(e.target.value) })} /></label>
            <label>Oats (kg)<input type="number" min={0} step={0.1} value={stock.oatsKg} onChange={(e) => setStock({ ...stock, oatsKg: Number(e.target.value) })} /></label>
            <label>Beans or lentils (kg)<input type="number" min={0} step={0.1} value={stock.beansKg} onChange={(e) => setStock({ ...stock, beansKg: Number(e.target.value) })} /></label>
            <label>Oil (kg)<input type="number" min={0} step={0.1} value={stock.oilKg} onChange={(e) => setStock({ ...stock, oilKg: Number(e.target.value) })} /></label>
            <label>Salt (kg)<input type="number" min={0} step={0.1} value={stock.saltKg} onChange={(e) => setStock({ ...stock, saltKg: Number(e.target.value) })} /></label>
            <label>Sugar (kg)<input type="number" min={0} step={0.1} value={stock.sugarKg} onChange={(e) => setStock({ ...stock, sugarKg: Number(e.target.value) })} /></label>
            <label>Water (litres)<input type="number" min={0} step={1} value={stock.waterLitres} onChange={(e) => setStock({ ...stock, waterLitres: Number(e.target.value) })} /></label>
          </div>
          <p>At the same daily ration, this stock lasts about <strong>{lasting.days} days</strong>.</p>
          <p>The first item to run out is <strong>{lasting.limiting}</strong>. Daily calorie target remains {lasting.dailyKcal.toLocaleString("en-GB")} kcal.</p>
        </section>
      )}
    </div>
  );
}

export function SunTool({ region }: { region: RegionId }) {
  const profile = regionProfile(region);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [lat, setLat] = useState(profile.mapFocus.lat);
  const [lon, setLon] = useState(profile.mapFocus.lon);

  useEffect(() => {
    setLat(profile.mapFocus.lat);
    setLon(profile.mapFocus.lon);
  }, [profile.mapFocus.lat, profile.mapFocus.lon]);

  const estimate = useMemo(() => {
    const when = new Date(`${date}T12:00:00`);
    const offset = -when.getTimezoneOffset();
    return estimateSun(when, lat, lon, offset);
  }, [date, lat, lon]);

  return (
    <div>
      <p className="kicker">Field tool</p>
      <h1>Sun, Daylight, Moon & Tide Tendency</h1>
      <p className="lede">
        Offline estimate for {profile.label}. Times use this device’s clock offset, so British Summer Time is included if the phone is set correctly. The tide line is a spring or neap tendency, not a harbour tide table.
      </p>
      <div className="form-row">
        <label>Date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <label>Latitude<input type="number" step={0.01} value={lat} onChange={(e) => setLat(Number(e.target.value))} /></label>
        <label>Longitude<input type="number" step={0.01} value={lon} onChange={(e) => setLon(Number(e.target.value))} /></label>
      </div>
      <section className="panel">
        <p>Sunrise: <strong>{estimate.sunrise}</strong></p>
        <p>Solar noon: <strong>{estimate.solarNoon}</strong></p>
        <p>Sunset: <strong>{estimate.sunset}</strong></p>
        <p>Daylight: <strong>{estimate.daylightHours} hours</strong></p>
        <p>Moon: <strong>{estimate.moonPhase}</strong>, about <strong>{estimate.moonIllumination}%</strong> lit.</p>
        <p>Tide tendency: <strong>{estimate.tide}</strong></p>
        <p>{estimate.tideNote}</p>
        <p>{shadowSouthHint(estimate.solarNoon)}</p>
        <p className="mono">{formatCoord(lat, lon)} · {gridLabel(lat, lon)}</p>
      </section>
    </div>
  );
}

interface VitalEntry {
  id: string;
  at: string;
  pulse: string;
  breathing: string;
  avpu: string;
  notes: string;
}

export function CprTool() {
  const [running, setRunning] = useState(false);
  const [beat, setBeat] = useState(false);
  const [count, setCount] = useState(0);
  const [breathCue, setBreathCue] = useState(false);
  const [sound, setSound] = useState(false);
  const [tourniquetAt, setTourniquetAt] = useState<number | null>(() => loadJson<number | null>("tourniquet-at", null));
  const [now, setNow] = useState(Date.now());
  const [vitals, setVitals] = useState<VitalEntry[]>(() => loadJson("vitals-log", []));
  const [draft, setDraft] = useState({ pulse: "", breathing: "", avpu: "A", notes: "" });
  const audioRef = useRef<AudioContext | null>(null);
  const countRef = useRef(0);

  useEffect(() => {
    saveJson("vitals-log", vitals);
  }, [vitals]);

  useEffect(() => {
    if (tourniquetAt) saveJson("tourniquet-at", tourniquetAt);
    else localStorage.removeItem("survival-db:tourniquet-at");
  }, [tourniquetAt]);

  useEffect(() => {
    if (!tourniquetAt) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [tourniquetAt]);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      countRef.current += 1;
      const next = countRef.current;
      setCount(next);
      setBeat(true);
      window.setTimeout(() => setBeat(false), 90);
      if (sound) click(audioRef);
      if (next % 30 === 0) {
        setBreathCue(true);
        window.setTimeout(() => setBreathCue(false), 1600);
      }
    }, 60000 / 110);
    return () => window.clearInterval(interval);
  }, [running, sound]);

  const elapsed = tourniquetAt ? Math.max(0, now - tourniquetAt) : 0;

  return (
    <div>
      <p className="kicker">Field tool</p>
      <h1>CPR Metronome & Casualty Timers</h1>
      <p className="lede">
        A 110 beat-per-minute compression cue, inside the UK range of 100–120. After 30 compressions the screen calls for 2 rescue breaths if you are trained and willing to give them. This is a timer, not a substitute for a first-aid course.
      </p>
      <section className={`panel cpr-panel ${beat ? "beat" : ""} ${breathCue ? "breath" : ""}`}>
        <h2>CPR 110 BPM</h2>
        <p className="cpr-count">{breathCue ? "2 rescue breaths" : `${count % 30 || (count ? 30 : 0)} / 30`}</p>
        <p>{running ? "Compress hard and fast in the centre of the chest." : "Start only if the person is unresponsive and not breathing normally. Call 999."}</p>
        <div className="toolbar">
          <button className="solid-btn" onClick={() => { countRef.current = 0; setCount(0); setRunning(true); }}>{running ? "Restart" : "Start compressions"}</button>
          <button className="ghost-btn" onClick={() => setRunning(false)}>Stop</button>
          <label className="check-inline">
            <input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} />
            Sound on
          </label>
        </div>
      </section>
      <section className="panel">
        <h2>Tourniquet timer</h2>
        {tourniquetAt ? (
          <>
            <p>Applied at <strong>{new Date(tourniquetAt).toLocaleTimeString("en-GB")}</strong></p>
            <p className="cpr-count">{formatElapsed(elapsed)}</p>
          </>
        ) : (
          <p>No tourniquet time recorded.</p>
        )}
        <div className="toolbar">
          <button className="solid-btn" onClick={() => { const stamp = Date.now(); setTourniquetAt(stamp); setNow(stamp); }}>Tourniquet applied</button>
          <button className="ghost-btn" onClick={() => setTourniquetAt(null)}>Clear time</button>
        </div>
        <p>Write the time on the casualty. Do not loosen a tourniquet once it is on. Get emergency help.</p>
      </section>
      <section className="panel">
        <h2>Casualty vitals log</h2>
        <div className="form-row">
          <label>Pulse<input type="text" value={draft.pulse} onChange={(e) => setDraft({ ...draft, pulse: e.target.value })} /></label>
          <label>Breathing rate<input type="text" value={draft.breathing} onChange={(e) => setDraft({ ...draft, breathing: e.target.value })} /></label>
          <label>AVPU
            <select value={draft.avpu} onChange={(e) => setDraft({ ...draft, avpu: e.target.value })}>
              <option value="A">Alert</option>
              <option value="V">Voice</option>
              <option value="P">Pain</option>
              <option value="U">Unresponsive</option>
            </select>
          </label>
        </div>
        <textarea value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} placeholder="Notes" />
        <button
          className="solid-btn"
          onClick={() => {
            setVitals((prev) => [
              { id: String(Date.now()), at: new Date().toLocaleString("en-GB"), ...draft },
              ...prev,
            ]);
            setDraft({ pulse: "", breathing: "", avpu: "A", notes: "" });
          }}
        >
          Save observation
        </button>
        <ul className="bullets">
          {vitals.map((entry) => (
            <li key={entry.id}>
              {entry.at}: pulse {entry.pulse || "—"}, breathing {entry.breathing || "—"}, AVPU {entry.avpu}. {entry.notes}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function click(audioRef: { current: AudioContext | null }) {
  const audio = audioRef.current ?? new AudioContext();
  audioRef.current = audio;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.frequency.value = 880;
  gain.gain.value = 0.04;
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start();
  osc.stop(audio.currentTime + 0.04);
}

function formatElapsed(ms: number) {
  const total = Math.floor(ms / 1000);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function ConvertTool() {
  const [celsius, setCelsius] = useState(0);
  const [km, setKm] = useState(1);
  const [litres, setLitres] = useState(1);
  const [psi, setPsi] = useState(15);
  const [kg, setKg] = useState(1);
  const [lat, setLat] = useState(50.4155);
  const [lon, setLon] = useState(-5.0737);
  const [grid, setGrid] = useState("SW 817 618");
  const converted = gridToLatLon(grid);

  return (
    <div>
      <p className="kicker">Field tool</p>
      <h1>Field Units & OS Grid Converter</h1>
      <p className="lede">Offline conversions for weather, distance, water, pressure canning, weight, and British or Irish grid references.</p>
      <div className="grid-2">
        <section className="panel">
          <h2>Units</h2>
          <label>°C<input type="number" value={celsius} onChange={(e) => setCelsius(Number(e.target.value))} /></label>
          <p>{celsius}°C = {(celsius * 9) / 5 + 32}°F</p>
          <label>Kilometres<input type="number" value={km} onChange={(e) => setKm(Number(e.target.value))} /></label>
          <p>{km} km = {(km * 0.621371).toFixed(3)} miles</p>
          <label>Litres<input type="number" value={litres} onChange={(e) => setLitres(Number(e.target.value))} /></label>
          <p>{litres} L = {(litres / 4.54609).toFixed(3)} UK gallons</p>
          <label>PSI<input type="number" value={psi} onChange={(e) => setPsi(Number(e.target.value))} /></label>
          <p>{psi} PSI = {(psi * 0.0689476).toFixed(3)} bar</p>
          <label>Kilograms<input type="number" value={kg} onChange={(e) => setKg(Number(e.target.value))} /></label>
          <p>{kg} kg = {(kg * 2.20462).toFixed(3)} lb</p>
        </section>
        <section className="panel">
          <h2>Grid</h2>
          <label>Latitude<input type="number" step={0.0001} value={lat} onChange={(e) => setLat(Number(e.target.value))} /></label>
          <label>Longitude<input type="number" step={0.0001} value={lon} onChange={(e) => setLon(Number(e.target.value))} /></label>
          <p>6-figure: <strong>{osGridReference(lat, lon, 3) ?? "Outside the OS grid"}</strong></p>
          <p>8-figure: <strong>{osGridReference(lat, lon, 4) ?? "Outside the OS grid"}</strong></p>
          <p>{gridLabel(lat, lon)}</p>
          <label>Grid reference<input type="text" value={grid} onChange={(e) => setGrid(e.target.value)} /></label>
          {converted ? (
            <p>
              {converted.system} {converted.figures}-figure centre: <strong>{formatCoord(converted.lat, converted.lon)}</strong>
            </p>
          ) : (
            <p>Enter an OS reference such as SW 817 618, or an Irish reference such as O 123 456.</p>
          )}
        </section>
      </div>
    </div>
  );
}
