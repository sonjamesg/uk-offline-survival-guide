import type { ReactNode } from "react";
import { useGridDown } from "../lib/gridDownMode";
import type { GridDownCare as GridDownCareData } from "../data/gridDown";

export function GridDownToggle() {
  const [on, setOn] = useGridDown();
  return (
    <section className={`panel grid-down-toggle ${on ? "on" : ""}`}>
      <p className="kicker">Grid-down / no signal mode</p>
      <p>
        {on
          ? "No phone signal. Hands-on care is shown first. Call 999 or 112 only if a signal returns."
          : "If phones are dead and no ambulance is coming, switch to hands-on survival care."}
      </p>
      <button
        type="button"
        className={on ? "solid-btn" : "ghost-btn"}
        aria-pressed={on}
        onClick={() => setOn(!on)}
      >
        {on ? "No Phone Signal — Hands-On Care First" : "No Phone Signal — Show Hands-On Care First"}
      </button>
    </section>
  );
}

export function GridDownPanel({ care, name }: { care: GridDownCareData; name: string }) {
  return (
    <section className="grid-down-care" aria-label={`No signal care for ${name}`}>
      <p className="kicker">When phones are dead</p>
      <h2>No Signal / No Ambulance Coming (Grid-Down Survival Care)</h2>
      <p className="lede-short">
        If you have any signal, call 999 or 112. If you cannot, do the hands-on care below and keep watching.
      </p>
      <h3>Position, airway, and warmth</h3>
      <ol className="steps">{care.position.map((step) => <li key={step}>{step}</li>)}</ol>
      <h3>Hands-on care without a hospital</h3>
      <ol className="steps">{care.handsOn.map((step) => <li key={step}>{step}</li>)}</ol>
      <h3>Hours 1–72: what to log</h3>
      <ul className="bullets">{care.monitor.map((step) => <li key={step}>{step}</li>)}</ul>
      <h3>Do not</h3>
      <ul className="bullets">{care.doNot.map((step) => <li key={step}>{step}</li>)}</ul>
      <h3>If you must move them</h3>
      <ul className="bullets">{care.move.map((step) => <li key={step}>{step}</li>)}</ul>
      <p className="disclaimer">
        <a href="#/guide/prolonged-field-care">Prolonged field care and vital signs checklist</a>
        {" · "}
        Oral rehydration: 1 litre clean water, 6 level teaspoons sugar, ½ level teaspoon salt.
      </p>
    </section>
  );
}

export function SignalHelp({ children }: { children: ReactNode }) {
  const [on] = useGridDown();
  if (!on) return <>{children}</>;
  return (
    <details className="grid-down-secondary">
      <summary>If a signal returns: call 999 or 112</summary>
      {children}
    </details>
  );
}
