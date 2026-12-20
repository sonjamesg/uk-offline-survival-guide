import { useEffect, useState } from "react";
import { gridLabel } from "../lib/geo";
import { markTourniquetNow, readTourniquetAt } from "../lib/tourniquet";
import { assetUrl } from "../lib/assetUrl";
import { useGridDown } from "../lib/gridDownMode";

export function CallButton({ href, label, detail }: { href: string; label: string; detail: string }) {
  return (
    <a className="call-btn" href={href}>
      <strong>{label}</strong>
      <span>{detail}</span>
    </a>
  );
}

export function TourniquetStartButton() {
  const [startedAt, setStartedAt] = useState<number | null>(() => readTourniquetAt());
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (!startedAt) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [startedAt]);

  const elapsed = startedAt ? Math.max(0, Math.floor((now - startedAt) / 1000)) : 0;
  const clock = `${String(Math.floor(elapsed / 3600)).padStart(2, "0")}:${String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`;

  return (
    <div className="tourniquet-start">
      <button
        type="button"
        className="solid-btn"
        onClick={() => {
          const stamp = markTourniquetNow();
          setStartedAt(stamp);
          setNow(stamp);
        }}
      >
        {startedAt ? "Restart tourniquet timer" : "Start tourniquet timer"}
      </button>
      {startedAt && (
        <p className="mono">
          Applied {new Date(startedAt).toLocaleTimeString("en-GB")} · {clock}
        </p>
      )}
    </div>
  );
}

export function BleedingActions({ photo = false }: { photo?: boolean }) {
  const [gridDown] = useGridDown();
  return (
    <section className="emergency-first">
      <div className="callout critical">
        <strong>{gridDown ? "HANDS-ON CARE" : "GET HELP"}</strong>
        {gridDown
          ? "No signal. Press hard on the wound now. Call 999 or 112 only if a signal returns."
          : "Call 999 or 112 now for life-threatening bleeding. Keep pressing while the call connects."}
      </div>
      <div className="emergency-actions">
        {!gridDown && <CallButton href="tel:999" label="Call 999" detail="Ambulance" />}
        {!gridDown && <CallButton href="tel:112" label="Call 112" detail="Emergency" />}
        <TourniquetStartButton />
      </div>
      {gridDown && (
        <details className="grid-down-secondary">
          <summary>If a signal returns: call 999 or 112</summary>
          <div className="emergency-actions">
            <CallButton href="tel:999" label="Call 999" detail="Ambulance" />
            <CallButton href="tel:112" label="Call 112" detail="Emergency" />
          </div>
        </details>
      )}
      {photo && (
        <figure className="pressure-photo">
          <img src={assetUrl("/images/medical/direct-pressure.webp")} alt="Firm direct pressure on a bleeding wound" />
          <figcaption>Put a dressing or clean cloth on the wound and press hard. Add more cloth on top if blood soaks through. Do not lift the first dressing to look.</figcaption>
        </figure>
      )}
    </section>
  );
}

export function LocationGridBox() {
  const [note, setNote] = useState("Tap to read this phone’s location and grid reference.");

  function locate() {
    if (!navigator.geolocation) {
      setNote("This browser cannot read location. Write the address or OS grid by hand.");
      return;
    }
    setNote("Reading location…");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setNote(`${latitude.toFixed(5)}, ${longitude.toFixed(5)} · ${gridLabel(latitude, longitude)}`);
      },
      () => setNote("Location was not shared. Give the operator the address, road, landmark, or OS grid."),
      { enableHighAccuracy: true, timeout: 12000 },
    );
  }

  return (
    <div className="location-box panel">
      <strong>Location for the operator</strong>
      <p>{note}</p>
      <button type="button" className="ghost-btn" onClick={locate}>Read location / grid</button>
    </div>
  );
}
