import { useEffect, useMemo, useRef, useState } from "react";
import { loadJson, saveJson } from "../lib/storage";
import {
  CONDITIONS,
  checkStock,
  clampAmount,
  clampCount,
  clampDays,
  formatNumber,
  isConditionId,
  planSupplies,
  type ConditionId,
} from "../lib/ration";
import { estimateSun, shadowSouthHint } from "../lib/sun";
import { formatCoord, gridLabel, gridToLatLon, osGridReference } from "../lib/geo";
import { regionProfile, type RegionId } from "../lib/region";
import {
  CPR_BPMS,
  beatIntervalMs,
  startDriftFreeMetronome,
  type CprBpm,
  type CprMode,
} from "../lib/cpr";
import {
  beaufortFromKmh,
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  feetToMetres,
  kgToLb,
  kmToMiles,
  kmhToKnots,
  kmhToMph,
  knotsToKmh,
  lbToKg,
  litresToUkGallons,
  litresToUkPints,
  metresToFeet,
  milesToKm,
  mphToKmh,
  mphToKnots,
  psiToBar,
  ukGallonsToLitres,
  ukPintsToLitres,
} from "../lib/units";

function readNumber(value: string, fallback = 0) {
  if (value.trim() === "") return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function Stepper({
  label,
  value,
  onChange,
  min = 0,
  max = 30,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div className="stepper">
      <span>{label}</span>
      <div className="stepper-controls">
        <button type="button" aria-label={`Fewer ${label}`} onClick={() => onChange(Math.max(min, value - 1))}>−</button>
        <input
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          onChange={(event) => onChange(clampCount(readNumber(event.target.value), max))}
        />
        <button type="button" aria-label={`More ${label}`} onClick={() => onChange(Math.min(max, value + 1))}>+</button>
      </div>
    </div>
  );
}

function ConditionPicker({ value, onChange }: { value: ConditionId; onChange: (value: ConditionId) => void }) {
  return (
    <div className="condition-picker" role="group" aria-label="Conditions">
      {(Object.keys(CONDITIONS) as ConditionId[]).map((id) => (
        <button
          key={id}
          type="button"
          className={value === id ? "solid-btn" : "ghost-btn"}
          onClick={() => onChange(id)}
        >
          {CONDITIONS[id].label}
        </button>
      ))}
    </div>
  );
}

export function RationTool() {
  const [tab, setTab] = useState<"plan" | "stock">("plan");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [days, setDays] = useState(14);
  const [condition, setCondition] = useState<ConditionId>("normal");
  const [waterLitres, setWaterLitres] = useState(40);
  const [stapleKg, setStapleKg] = useState(5);
  const [tins, setTins] = useState(12);
  const [oilLitres, setOilLitres] = useState(1);
  const [extraKcal, setExtraKcal] = useState(0);

  const plan = useMemo(
    () => planSupplies({ adults, children, days, condition }),
    [adults, children, days, condition],
  );
  const stock = useMemo(
    () => checkStock({ adults, children, condition, waterLitres, stapleKg, tins, oilLitres, extraKcal }),
    [adults, children, condition, waterLitres, stapleKg, tins, oilLitres, extraKcal],
  );

  const householdLine = `${plan.adults} adult${plan.adults === 1 ? "" : "s"}${plan.children ? ` + ${plan.children} child${plan.children === 1 ? "" : "ren"}` : ""}`;

  return (
    <div className="ration-tool">
      <p className="kicker">Field tool</p>
      <h1>Food & Water Ration Calculator</h1>
      <p className="lede">
        Planning figures for a UK or Irish household. Adults are counted at 2,200 kcal and children at 1,600 kcal on a normal day. This is a stock estimate, not a medical diet.
      </p>
      <div className="ration-tabs" role="tablist" aria-label="Ration calculator mode">
        <button type="button" role="tab" aria-selected={tab === "plan"} className={tab === "plan" ? "solid-btn" : "ghost-btn"} onClick={() => setTab("plan")}>
          What Do I Need?
        </button>
        <button type="button" role="tab" aria-selected={tab === "stock"} className={tab === "stock" ? "solid-btn" : "ghost-btn"} onClick={() => setTab("stock")}>
          How Long Will My Stock Last?
        </button>
      </div>

      <section className="panel ration-inputs">
        <h2>{tab === "plan" ? "Plan supplies" : "Check current supplies"}</h2>
        <div className="stepper-row">
          <Stepper label="Adults" value={adults} onChange={setAdults} />
          <Stepper label="Children" value={children} onChange={setChildren} />
          {tab === "plan" && <Stepper label="Days" value={days} min={1} max={365} onChange={(value) => setDays(clampDays(value))} />}
        </div>
        {tab === "plan" && (
          <div className="day-pills" role="group" aria-label="Day presets">
            {[3, 7, 14, 30, 90].map((preset) => (
              <button key={preset} type="button" className={days === preset ? "solid-btn" : "ghost-btn"} onClick={() => setDays(preset)}>
                {preset}d
              </button>
            ))}
          </div>
        )}
        <p className="field-label">Conditions / activity</p>
        <ConditionPicker value={condition} onChange={(value) => { if (isConditionId(value)) setCondition(value); }} />
        {tab === "stock" && (
          <div className="form-row stock-fields">
            <label>Stored water (litres)<input type="number" min={0} step={0.5} value={waterLitres} onChange={(event) => setWaterLitres(clampAmount(readNumber(event.target.value)))} /></label>
            <label>Dry staples (kg)<input type="number" min={0} step={0.1} value={stapleKg} onChange={(event) => setStapleKg(clampAmount(readNumber(event.target.value)))} /></label>
            <label>Standard 400g tins<input type="number" min={0} step={1} value={tins} onChange={(event) => setTins(clampAmount(readNumber(event.target.value)))} /></label>
            <label>Cooking oil / peanut butter (litres or jars)<input type="number" min={0} step={0.1} value={oilLitres} onChange={(event) => setOilLitres(clampAmount(readNumber(event.target.value)))} /></label>
            <label>Extra calories (kcal)<input type="number" min={0} step={50} value={extraKcal} onChange={(event) => setExtraKcal(clampAmount(readNumber(event.target.value)))} /></label>
          </div>
        )}
      </section>

      {plan.people === 0 ? (
        <section className="panel">
          <p>Add at least one adult or child to calculate supplies.</p>
        </section>
      ) : tab === "plan" ? (
        <>
          <div className="result-grid">
            <article className="panel result-card">
              <p className="kicker">Total water needed</p>
              <p className="result-figure">{formatNumber(plan.waterLitres, 1)} L</p>
              <p>Drinking: <strong>{formatNumber(plan.drinkingLitres, 1)} L</strong></p>
              <p>Cooking & hygiene: <strong>{formatNumber(plan.hygieneLitres, 1)} L</strong></p>
              <p>{plan.bottles5} × 5 L bottles, or {plan.jerrycans20} × 20 L jerrycans.</p>
            </article>
            <article className="panel result-card">
              <p className="kicker">Total food needed</p>
              <p className="result-figure">{formatNumber(plan.totalKcal, 0)} kcal</p>
              <p>{formatNumber(plan.stapleKg, 2)} kg dry staples (rice/oats/pasta)</p>
              <p>{formatNumber(plan.tins, 1)} standard 400g tins</p>
              <p>{formatNumber(plan.oilLitres, 2)} L cooking oil</p>
              <p>Per adult / day: <strong>{formatNumber(plan.adultKcal, 0)} kcal</strong> and <strong>{formatNumber(plan.adultDrink + plan.adultHygiene, 2)} L</strong> water.</p>
              <p>Per child / day: <strong>{formatNumber(plan.childKcal, 0)} kcal</strong> and <strong>{formatNumber(plan.childDrink + plan.childHygiene, 2)} L</strong> water.</p>
            </article>
          </div>
          <section className="panel calc-breakdown">
            <h2>How this is calculated</h2>
            <p>{householdLine}, {plan.conditionLabel}, {plan.days} days.</p>
            <p>
              Drinking: {plan.adults} adults × {formatNumber(plan.adultDrink, 3)} L/day
              {plan.children ? ` + ${plan.children} child${plan.children === 1 ? "" : "ren"} × ${formatNumber(plan.childDrink, 3)} L/day` : ""}
              {" = "}{formatNumber(plan.drinkingLitresPerDay, 3)} L/day × {plan.days} days = {formatNumber(plan.drinkingLitres, 1)} L
            </p>
            <p>
              Cooking & hygiene: {plan.adults} adults × {formatNumber(plan.adultHygiene, 3)} L/day
              {plan.children ? ` + ${plan.children} child${plan.children === 1 ? "" : "ren"} × ${formatNumber(plan.childHygiene, 3)} L/day` : ""}
              {" = "}{formatNumber(plan.hygieneLitresPerDay, 3)} L/day × {plan.days} days = {formatNumber(plan.hygieneLitres, 1)} L
            </p>
            <p>Total water: {formatNumber(plan.drinkingLitres, 1)} L + {formatNumber(plan.hygieneLitres, 1)} L = {formatNumber(plan.waterLitres, 1)} L</p>
            <p>
              Food: {plan.adults} adults × {formatNumber(plan.adultKcal, 0)} kcal
              {plan.children ? ` + ${plan.children} child${plan.children === 1 ? "" : "ren"} × ${formatNumber(plan.childKcal, 0)} kcal` : ""}
              {" = "}{formatNumber(plan.kcalPerDay, 0)} kcal/day × {plan.days} days = {formatNumber(plan.totalKcal, 0)} kcal
            </p>
            <p>
              Pantry split: 70% staples ({formatNumber(plan.stapleKcal, 0)} kcal ÷ 3,600 = {formatNumber(plan.stapleKg, 2)} kg),
              20% tins ({formatNumber(plan.tinKcal, 0)} kcal ÷ 350 = {formatNumber(plan.tins, 1)} tins),
              10% oil ({formatNumber(plan.oilKcal, 0)} kcal ÷ 8,000 = {formatNumber(plan.oilLitres, 2)} L).
            </p>
            <p>Base rates before the condition multiplier: adult 3.0 L drinking + 2.0 L cooking and hygiene; child 1.5 L drinking + 1.0 L cooking and hygiene.</p>
          </section>
        </>
      ) : (
        <>
          <div className="result-grid">
            <article className="panel result-card">
              <p className="kicker">Water lasts</p>
              <p className="result-figure">{formatNumber(stock.waterDays, 1)} days</p>
              <p>{formatNumber(stock.waterLitres, 1)} L ÷ {formatNumber(stock.plan.waterLitresPerDay, 2)} L/day</p>
            </article>
            <article className="panel result-card">
              <p className="kicker">Food lasts</p>
              <p className="result-figure">{formatNumber(stock.foodDays, 1)} days</p>
              <p>at normal rations</p>
              <p><strong>{formatNumber(stock.stretchDays, 1)} days</strong> on emergency stretch rations (75% of normal calories)</p>
            </article>
          </div>
          <section className={`panel bottleneck ${stock.bottleneck}`}>
            <h2>
              {stock.bottleneck === "empty" && "No stored water or food entered"}
              {stock.bottleneck === "water" && `Water is your limit — runs out after ${formatNumber(stock.waterDays, 1)} days`}
              {stock.bottleneck === "food" && `Food is your limit — runs out after ${formatNumber(stock.foodDays, 1)} days`}
              {stock.bottleneck === "both" && `Water and food run out together after ${formatNumber(stock.limitingDays, 1)} days`}
            </h2>
            <p>Daily allowance per person, if you stretch the food across the days the shorter supply lasts:</p>
            {stock.plan.adults > 0 && <p>Adult: <strong>{formatNumber(stock.spreadAdultKcal, 0)} kcal/day</strong> of food, and <strong>{formatNumber(stock.plan.adultDrink + stock.plan.adultHygiene, 2)} L</strong> of water.</p>}
            {stock.plan.children > 0 && <p>Child: <strong>{formatNumber(stock.spreadChildKcal, 0)} kcal/day</strong> of food, and <strong>{formatNumber(stock.plan.childDrink + stock.plan.childHygiene, 2)} L</strong> of water.</p>}
            <p>Stretch food ration if water lasts longer than food: adult {formatNumber(stock.stretchAdultKcal, 0)} kcal/day, child {formatNumber(stock.stretchChildKcal, 0)} kcal/day. Water is not cut below the planned daily need.</p>
          </section>
          <section className="panel calc-breakdown">
            <h2>How this is calculated</h2>
            <p>
              Daily water: {stock.plan.adults} adults × {formatNumber(stock.plan.adultDrink + stock.plan.adultHygiene, 3)} L
              {stock.plan.children ? ` + ${stock.plan.children} × ${formatNumber(stock.plan.childDrink + stock.plan.childHygiene, 3)} L` : ""}
              {" = "}{formatNumber(stock.plan.waterLitresPerDay, 3)} L/day
            </p>
            <p>Water lasts: {formatNumber(stock.waterLitres, 1)} L ÷ {formatNumber(stock.plan.waterLitresPerDay, 3)} L/day = {formatNumber(stock.waterDays, 1)} days</p>
            <p>
              Food on hand: {formatNumber(stock.stapleKg, 2)} kg × 3,600 + {formatNumber(stock.tins, 1)} tins × 350 + {formatNumber(stock.oilLitres, 2)} L × 8,000 + {formatNumber(stock.extraKcal, 0)} extra = {formatNumber(stock.foodKcal, 0)} kcal
            </p>
            <p>Food lasts: {formatNumber(stock.foodKcal, 0)} kcal ÷ {formatNumber(stock.plan.kcalPerDay, 0)} kcal/day = {formatNumber(stock.foodDays, 1)} days</p>
            <p>Stretch days: {formatNumber(stock.foodKcal, 0)} ÷ ({formatNumber(stock.plan.kcalPerDay, 0)} × 0.75) = {formatNumber(stock.stretchDays, 1)} days</p>
          </section>
        </>
      )}
    </div>
  );
}

const PLACES = [
  { id: "newquay", label: "Newquay", lat: 50.4155, lon: -5.0737 },
  { id: "london", label: "London", lat: 51.5074, lon: -0.1278 },
  { id: "edinburgh", label: "Edinburgh", lat: 55.9533, lon: -3.1883 },
  { id: "cardiff", label: "Cardiff", lat: 51.4816, lon: -3.1791 },
  { id: "belfast", label: "Belfast", lat: 54.5973, lon: -5.9301 },
  { id: "dublin", label: "Dublin", lat: 53.3498, lon: -6.2603 },
];

export function SunTool({ region }: { region: RegionId }) {
  const profile = regionProfile(region);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [lat, setLat] = useState(profile.mapFocus.lat);
  const [lon, setLon] = useState(profile.mapFocus.lon);
  const [place, setPlace] = useState("custom");

  useEffect(() => {
    setLat(profile.mapFocus.lat);
    setLon(profile.mapFocus.lon);
    setPlace("custom");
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
        Offline estimate for {profile.label}. Times use this device’s clock, so British Summer Time is included if the phone is set correctly. The tide line is a spring or neap tendency, not a harbour tide table.
      </p>
      <div className="day-pills" role="group" aria-label="Place presets">
        {PLACES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={place === item.id ? "solid-btn" : "ghost-btn"}
            onClick={() => {
              setPlace(item.id);
              setLat(item.lat);
              setLon(item.lon);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="form-row">
        <label>Date<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
        <label>Latitude<input type="number" step={0.01} value={lat} onChange={(event) => { setPlace("custom"); setLat(readNumber(event.target.value, lat)); }} /></label>
        <label>Longitude<input type="number" step={0.01} value={lon} onChange={(event) => { setPlace("custom"); setLon(readNumber(event.target.value, lon)); }} /></label>
      </div>
      <div className="result-grid">
        <article className="panel result-card"><p className="kicker">Sunrise</p><p className="result-figure">{estimate.sunrise}</p></article>
        <article className="panel result-card"><p className="kicker">Solar noon</p><p className="result-figure">{estimate.solarNoon}</p></article>
        <article className="panel result-card"><p className="kicker">Sunset</p><p className="result-figure">{estimate.sunset}</p></article>
        <article className="panel result-card"><p className="kicker">Daylight</p><p className="result-figure">{estimate.daylightHours} h</p></article>
      </div>
      <section className="panel">
        <p>Moon: <strong>{estimate.moonPhase}</strong>, about <strong>{estimate.moonIllumination}%</strong> lit.</p>
        <p>Tide tendency: <strong>{estimate.tide}</strong></p>
        <p>{estimate.tideNote}</p>
        <p>On UK and Irish coasts, spring tides near new and full moon bring the highest high water and the lowest low water. That uncovers more shore for foraging and can cut off beaches, causeways, and harbour steps sooner. Neap tides, near the quarter moons, have a smaller range. Always use a local tide table for the actual time of high and low water.</p>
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
  const [bpm, setBpm] = useState<CprBpm>(110);
  const [mode, setMode] = useState<CprMode>("hands");
  const [beat, setBeat] = useState(false);
  const [count, setCount] = useState(0);
  const [cycleBeat, setCycleBeat] = useState(0);
  const [breathCue, setBreathCue] = useState(false);
  const [sound, setSound] = useState(false);
  const [tourniquetAt, setTourniquetAt] = useState<number | null>(() => loadJson<number | null>("tourniquet-at", null));
  const [now, setNow] = useState(Date.now());
  const [vitals, setVitals] = useState<VitalEntry[]>(() => loadJson("vitals-log", []));
  const [draft, setDraft] = useState({ pulse: "", breathing: "", avpu: "A", notes: "" });
  const audioRef = useRef<AudioContext | null>(null);
  const stopMetronome = useRef<(() => void) | null>(null);
  const breathTimer = useRef<number | null>(null);
  const compressions = useRef(0);
  const modeRef = useRef(mode);
  const soundRef = useRef(sound);
  modeRef.current = mode;
  soundRef.current = sound;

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

  function clearBreathTimer() {
    if (breathTimer.current !== null) {
      window.clearTimeout(breathTimer.current);
      breathTimer.current = null;
    }
  }

  function stopCpr() {
    stopMetronome.current?.();
    stopMetronome.current = null;
    clearBreathTimer();
    setRunning(false);
    setBeat(false);
    setBreathCue(false);
  }

  function clickTone(frequency: number, length: number) {
    const audio = audioRef.current ?? new AudioContext();
    audioRef.current = audio;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.frequency.value = frequency;
    gain.gain.value = 0.05;
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start();
    osc.stop(audio.currentTime + length);
  }

  function startMetronome(nextBpm: CprBpm) {
    stopMetronome.current?.();
    stopMetronome.current = startDriftFreeMetronome(nextBpm, () => {
      compressions.current += 1;
      const total = compressions.current;
      const inCycle = ((total - 1) % 30) + 1;
      setCount(total);
      setCycleBeat(inCycle);
      setBeat(true);
      window.setTimeout(() => setBeat(false), 90);
      if (soundRef.current) clickTone(880, 0.04);
      if (modeRef.current === "cycle" && inCycle === 30) {
        stopMetronome.current?.();
        stopMetronome.current = null;
        setBreathCue(true);
        if (soundRef.current) {
          clickTone(520, 0.18);
          window.setTimeout(() => clickTone(520, 0.18), 280);
        }
        clearBreathTimer();
        breathTimer.current = window.setTimeout(() => {
          setBreathCue(false);
          startMetronome(nextBpm);
        }, 5000);
      }
    });
  }

  useEffect(() => () => {
    stopMetronome.current?.();
    clearBreathTimer();
  }, []);

  const elapsed = tourniquetAt ? Math.max(0, now - tourniquetAt) : 0;

  return (
    <div className="cpr-tool">
      <p className="kicker">Field tool</p>
      <h1>CPR Metronome & Casualty Timers</h1>
      <p className="lede">
        Resuscitation Council UK 2025 adult guidance, used on UK courses from January 2026. This timer helps you keep the beat. It is not a substitute for a first-aid course.
      </p>
      <section className="panel">
        <h2>What to do</h2>
        <ol className="steps">
          <li>Check it is safe, then check whether the person responds.</li>
          <li>If they are unresponsive, call 999 immediately. Assess breathing while the call connects. Do not wait to confirm abnormal breathing before calling.</li>
          <li>If they are unresponsive and not breathing normally, start chest compressions. Gasping or panting is not normal breathing.</li>
          <li>Push in the centre of the chest, 5–6 cm deep on an adult, and let the chest come fully back up.</li>
          <li>Keep the rate at 100–120 compressions a minute. That is about two pushes a second, the tempo of Stayin’ Alive. It feels brisk because that is the correct rate.</li>
          <li>If you are trained and able, give 30 compressions then 2 rescue breaths. If you are untrained or unable to give breaths, do continuous hands-only compressions.</li>
          <li>Send someone for an AED if one is nearby, and follow its prompts.</li>
        </ol>
        <p>The number of compressions in a cycle has not changed: trained rescuers still use 30 compressions and 2 breaths. The 2025 change is to call 999 for any unresponsive person before assessing breathing.</p>
      </section>
      <section className={`panel cpr-panel ${beat ? "beat" : ""} ${breathCue ? "breath" : ""}`}>
        <h2>CPR metronome</h2>
        <div className="day-pills" role="group" aria-label="Compression rate">
          {CPR_BPMS.map((value) => (
            <button
              key={value}
              type="button"
              className={bpm === value ? "solid-btn" : "ghost-btn"}
              onClick={() => {
                setBpm(value);
                if (running && !breathCue) startMetronome(value);
              }}
            >
              {value} BPM
            </button>
          ))}
        </div>
        <div className="ration-tabs" role="group" aria-label="CPR mode">
          <button type="button" className={mode === "hands" ? "solid-btn" : "ghost-btn"} onClick={() => { setMode("hands"); setBreathCue(false); }}>Hands-only</button>
          <button type="button" className={mode === "cycle" ? "solid-btn" : "ghost-btn"} onClick={() => setMode("cycle")}>30:2 trained</button>
        </div>
        <p className="cpr-count">{breathCue ? "2 rescue breaths" : mode === "cycle" ? `${cycleBeat || 0} / 30` : `${count}`}</p>
        <p>{formatNumber(beatIntervalMs(bpm), 2)} ms between beats at {bpm} BPM.</p>
        <p>{running ? (breathCue ? "Give 2 rescue breaths, just enough to make the chest rise, then compressions resume." : "Compress hard and fast in the centre of the chest.") : "Start only if the person is unresponsive and not breathing normally."}</p>
        <div className="toolbar cpr-actions">
          <button
            className="solid-btn"
            onClick={() => {
              compressions.current = 0;
              setCount(0);
              setCycleBeat(0);
              setBreathCue(false);
              setRunning(true);
              startMetronome(bpm);
            }}
          >
            {running ? "Restart" : "Start compressions"}
          </button>
          <button className="ghost-btn" onClick={stopCpr}>Stop</button>
          <button type="button" className={sound ? "solid-btn" : "ghost-btn"} onClick={() => setSound((value) => !value)}>
            {sound ? "Sound on" : "Sound off"}
          </button>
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
          <button className="solid-btn" onClick={() => { const stamp = Date.now(); setTourniquetAt(stamp); setNow(stamp); }}>Mark tourniquet applied</button>
          <button className="ghost-btn" onClick={() => setTourniquetAt(null)}>Clear time</button>
        </div>
        <p>Write the time on the casualty. Do not loosen a tourniquet once it is on. Get emergency help.</p>
      </section>
      <section className="panel">
        <h2>Casualty vitals log</h2>
        <div className="form-row">
          <label>Pulse<input type="text" value={draft.pulse} onChange={(event) => setDraft({ ...draft, pulse: event.target.value })} /></label>
          <label>Breathing rate<input type="text" value={draft.breathing} onChange={(event) => setDraft({ ...draft, breathing: event.target.value })} /></label>
          <label>AVPU
            <select value={draft.avpu} onChange={(event) => setDraft({ ...draft, avpu: event.target.value })}>
              <option value="A">Alert</option>
              <option value="V">Voice</option>
              <option value="P">Pain</option>
              <option value="U">Unresponsive</option>
            </select>
          </label>
        </div>
        <textarea value={draft.notes} onChange={(event) => setDraft({ ...draft, notes: event.target.value })} placeholder="Notes" />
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

function formatElapsed(ms: number) {
  const total = Math.floor(ms / 1000);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function ConvertTool() {
  const [celsius, setCelsius] = useState(0);
  const [fahrenheit, setFahrenheit] = useState(32);
  const [km, setKm] = useState(1);
  const [miles, setMiles] = useState(kmToMiles(1));
  const [litres, setLitres] = useState(1);
  const [pints, setPints] = useState(litresToUkPints(1));
  const [gallons, setGallons] = useState(litresToUkGallons(1));
  const [kg, setKg] = useState(1);
  const [lb, setLb] = useState(kgToLb(1));
  const [metres, setMetres] = useState(1);
  const [feet, setFeet] = useState(metresToFeet(1));
  const [mph, setMph] = useState(10);
  const [psi, setPsi] = useState(15);
  const [lat, setLat] = useState(50.4155);
  const [lon, setLon] = useState(-5.0737);
  const [grid, setGrid] = useState("SW 817 618");
  const converted = gridToLatLon(grid);
  const kmh = mphToKmh(mph);

  return (
    <div>
      <p className="kicker">Field tool</p>
      <h1>Field Units & OS Grid Converter</h1>
      <p className="lede">Every conversion updates as you type. Grid references use the Ordnance Survey or Irish Grid.</p>
      <div className="grid-2">
        <section className="panel">
          <h2>Units</h2>
          <label>°C<input type="number" value={celsius} onChange={(event) => { const next = readNumber(event.target.value); setCelsius(next); setFahrenheit(celsiusToFahrenheit(next)); }} /></label>
          <label>°F<input type="number" value={Number(fahrenheit.toFixed(2))} onChange={(event) => { const next = readNumber(event.target.value); setFahrenheit(next); setCelsius(fahrenheitToCelsius(next)); }} /></label>
          <p>{formatNumber(celsius, 2)}°C = {formatNumber(celsiusToFahrenheit(celsius), 2)}°F</p>
          <label>Kilometres<input type="number" value={km} onChange={(event) => { const next = readNumber(event.target.value); setKm(next); setMiles(kmToMiles(next)); }} /></label>
          <label>Miles<input type="number" value={Number(miles.toFixed(3))} onChange={(event) => { const next = readNumber(event.target.value); setMiles(next); setKm(milesToKm(next)); }} /></label>
          <label>Litres<input type="number" value={litres} onChange={(event) => { const next = readNumber(event.target.value); setLitres(next); setPints(litresToUkPints(next)); setGallons(litresToUkGallons(next)); }} /></label>
          <p>{formatNumber(litres, 3)} L = {formatNumber(pints, 3)} UK pints = {formatNumber(gallons, 3)} UK gallons</p>
          <label>UK pints<input type="number" value={Number(pints.toFixed(3))} onChange={(event) => { const next = readNumber(event.target.value); setPints(next); const nextLitres = ukPintsToLitres(next); setLitres(nextLitres); setGallons(litresToUkGallons(nextLitres)); }} /></label>
          <label>UK gallons<input type="number" value={Number(gallons.toFixed(3))} onChange={(event) => { const next = readNumber(event.target.value); setGallons(next); const nextLitres = ukGallonsToLitres(next); setLitres(nextLitres); setPints(litresToUkPints(nextLitres)); }} /></label>
          <label>Kilograms<input type="number" value={kg} onChange={(event) => { const next = readNumber(event.target.value); setKg(next); setLb(kgToLb(next)); }} /></label>
          <label>Pounds<input type="number" value={Number(lb.toFixed(3))} onChange={(event) => { const next = readNumber(event.target.value); setLb(next); setKg(lbToKg(next)); }} /></label>
          <label>Metres<input type="number" value={metres} onChange={(event) => { const next = readNumber(event.target.value); setMetres(next); setFeet(metresToFeet(next)); }} /></label>
          <label>Feet<input type="number" value={Number(feet.toFixed(3))} onChange={(event) => { const next = readNumber(event.target.value); setFeet(next); setMetres(feetToMetres(next)); }} /></label>
          <label>Wind (mph)<input type="number" value={mph} onChange={(event) => setMph(readNumber(event.target.value))} /></label>
          <p>{formatNumber(mph, 2)} mph = {formatNumber(kmh, 2)} km/h = {formatNumber(mphToKnots(mph), 2)} knots · Beaufort force {beaufortFromKmh(kmh)}</p>
          <p className="mono">Check: {formatNumber(kmhToMph(kmh), 2)} mph · {formatNumber(kmhToKnots(knotsToKmh(mphToKnots(mph))), 2)} knots</p>
          <label>PSI<input type="number" value={psi} onChange={(event) => setPsi(readNumber(event.target.value))} /></label>
          <p>{formatNumber(psi, 2)} PSI = {formatNumber(psiToBar(psi), 3)} bar</p>
        </section>
        <section className="panel">
          <h2>Grid</h2>
          <label>Latitude<input type="number" step={0.0001} value={lat} onChange={(event) => setLat(readNumber(event.target.value, lat))} /></label>
          <label>Longitude<input type="number" step={0.0001} value={lon} onChange={(event) => setLon(readNumber(event.target.value, lon))} /></label>
          <p>6-figure: <strong>{osGridReference(lat, lon, 3) ?? "Outside the OS grid"}</strong></p>
          <p>8-figure: <strong>{osGridReference(lat, lon, 4) ?? "Outside the OS grid"}</strong></p>
          <p>{gridLabel(lat, lon)}</p>
          <label>Grid reference<input type="text" value={grid} onChange={(event) => setGrid(event.target.value)} /></label>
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
