import type { ReactNode } from "react";
import type { Article } from "../data/types";
import { CallButton, LocationGridBox } from "./EmergencyActions";

export function EmergencyHelpBanner() {
  return (
    <div className="emergency-help">
      <p className="lede">Tap a number to call. Give location first.</p>
      <div className="call-grid">
        <CallButton href="tel:999" label="999" detail="Police, fire, ambulance, Coastguard" />
        <CallButton href="tel:112" label="112" detail="Same emergency service" />
        <CallButton href="tel:111" label="111" detail="NHS 111 urgent advice" />
        <CallButton href="tel:111" label="NHS 24" detail="Scotland, also 111" />
        <CallButton href="tel:999" label="Coastguard" detail="Call 999 and ask" />
        <CallButton href="tel:03459881188" label="Floodline" detail="0345 988 1188" />
      </div>
      <LocationGridBox />
      <div className="radio-first panel">
        <p><strong>BBC Radio 4</strong> · 198 kHz long wave, plus local FM</p>
        <p><strong>Marine VHF Channel 16</strong> · 156.8 MHz distress and calling</p>
      </div>
    </div>
  );
}

export function EmergencyHelp({ article, body }: { article: Article; body: ReactNode }) {
  return (
    <article className="article emergency-help">
      <EmergencyHelpBanner />
      <div className="meta">
        <span className={`badge ${article.severity}`}>{article.severity}</span>
        <span>{article.domain}</span>
      </div>
      <h1>{article.title}</h1>
      {body}
    </article>
  );
}
