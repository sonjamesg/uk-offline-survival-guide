import type { ReactNode } from "react";

export const v6DiagramTitles: Record<string, string> = {
  "reverse-wrap": "Reverse-wrap: twist one way, wrap the other",
  "fish-trap": "Basket base, conical trap, and a woven hurdle",
  "cob-wall": "Rubble trench, cob lifts, and a wide roof overhang",
  "timber-joint": "Mortise, tenon, and a wooden peg",
  "brake-forge": "Brake-drum forge with a clay firepot and air pipe",
  "oil-lamp": "Stable oil lamp with a small wick flame",
  "charcoal-kiln": "Drum retort and an earth-mound charcoal kiln",
  "solar-dryer": "Passive solar dryer with inlet, trays, and outlet",
  "mammal-tracks": "Deer slot, fox print, and badger print",
  "willow-coracle": "Willow coracle with a tarp skin and a low load",
  "bog-escape": "Spread your weight and crawl off soft bog",
  "pitcher-pump": "Pitcher pump with cup valve and foot valve",
  "zeer-pot": "Pot-in-pot cooler with wet sand between the pots",
  "bow-drill": "Bow drill: spindle, hearth, notch, and ember",
  "pole-stretcher": "Two poles through jacket sleeves make a stretcher",
  "rule-of-nines": "Adult rule of nines for estimating burn area",
  sickroom: "One sickroom, one carer, and a wash point at the door",
  "bsl-chart": "Face the person, spell slowly, and write if needed",
  "star-chart": "The Plough pointing to Polaris, with Cassiopeia opposite",
  "home-shutoffs": "Gas lever, stopcock, and consumer unit",
  "three-layer": "Base layer, mid layer, and a windproof shell",
  "rucksack-fit": "Hip belt on the hips, load close to the back",
};

function Frame({ id, children }: { id: string; children: ReactNode }) {
  return (
    <figure className="field-diagram-wrap">
      <svg className="field-diagram" viewBox="0 0 640 360" role="img" aria-label={v6DiagramTitles[id] ?? id}>
        <rect x="0" y="0" width="640" height="360" className="diagram-bg" />
        {children}
      </svg>
      <figcaption>{v6DiagramTitles[id] ?? id}</figcaption>
    </figure>
  );
}

function Label({ x, y, children, anchor = "start" }: { x: number; y: number; children: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className="diagram-label">
      {children}
    </text>
  );
}

export function V6Diagram({ id }: { id: string }) {
  if (id === "reverse-wrap") {
    return (
      <Frame id={id}>
        <path d="M80 180 C140 80, 200 280, 260 180" className="diagram-accent" />
        <path d="M260 180 C320 80, 380 280, 440 180" className="diagram-stroke" />
        <path d="M440 180 C500 120, 540 240, 590 180" className="diagram-stroke" />
        <Label x={70} y={60}>Twist towards you</Label>
        <Label x={400} y={300}>Wrap the other way</Label>
        <Label x={48} y={340}>Two legs lock when the twists oppose.</Label>
      </Frame>
    );
  }
  if (id === "fish-trap") {
    return (
      <Frame id={id}>
        <circle cx="120" cy="150" r="70" className="diagram-stroke" />
        <path d="M70 150 H170 M120 100 V200" className="diagram-muted" />
        <Label x={70} y={250}>Basket base</Label>
        <path d="M250 90 L400 150 L250 210 Z" className="diagram-accent" />
        <Label x={270} y={250}>Funnel trap</Label>
        <path d="M460 80 V230 M500 80 V230 M540 80 V230 M580 80 V230" className="diagram-stroke" />
        <path d="M450 110 H590 M450 150 H590 M450 190 H590" className="diagram-accent" />
        <Label x={470} y={260}>Hurdle</Label>
        <Label x={48} y={330}>Traps need permission in ordinary times.</Label>
      </Frame>
    );
  }
  if (id === "cob-wall") {
    return (
      <Frame id={id}>
        <path d="M80 250 H560" className="diagram-muted" />
        <rect x="180" y="210" width="280" height="50" className="diagram-fill" />
        <rect x="210" y="120" width="220" height="90" className="diagram-accent-fill" />
        <path d="M150 120 L320 50 L490 120" className="diagram-stroke" />
        <Label x={250} y={200}>Cob lifts</Label>
        <Label x={230} y={242}>Rubble trench</Label>
        <Label x={250} y={90}>Wide overhang</Label>
        <Label x={48} y={320}>Keep earth walls off wet ground.</Label>
      </Frame>
    );
  }
  if (id === "timber-joint") {
    return (
      <Frame id={id}>
        <rect x="80" y="140" width="220" height="70" className="diagram-fill" />
        <rect x="300" y="155" width="90" height="40" className="diagram-accent-fill" />
        <rect x="390" y="110" width="70" height="130" className="diagram-stroke" />
        <circle cx="350" cy="175" r="8" className="diagram-fill" />
        <Label x={120} y={130}>Tenon</Label>
        <Label x={400} y={100}>Mortise post</Label>
        <Label x={330} y={230}>Peg</Label>
        <Label x={48} y={320}>The peg pulls the joint tight.</Label>
      </Frame>
    );
  }
  if (id === "brake-forge") {
    return (
      <Frame id={id}>
        <ellipse cx="280" cy="170" rx="120" ry="70" className="diagram-fill" />
        <ellipse cx="280" cy="160" rx="50" ry="28" className="diagram-accent-fill" />
        <path d="M160 190 H70 V250" className="diagram-stroke" />
        <rect x="40" y="250" width="70" height="40" className="diagram-stroke" />
        <Label x={250} y={150}>Firepot</Label>
        <Label x={48} y={240}>Air</Label>
        <Label x={430} y={160}>Brake drum</Label>
        <Label x={48} y={330}>Outdoors only. No galvanised steel.</Label>
      </Frame>
    );
  }
  if (id === "oil-lamp") {
    return (
      <Frame id={id}>
        <ellipse cx="280" cy="230" rx="110" ry="28" className="diagram-fill" />
        <path d="M200 230 Q280 150 360 230" className="diagram-stroke" />
        <path d="M280 200 V150" className="diagram-accent" />
        <path d="M280 150 Q292 120 280 100 Q268 120 280 150" className="diagram-danger" />
        <Label x={320} y={120}>Small flame</Label>
        <Label x={250} y={280}>Tip-proof dish</Label>
        <Label x={48} y={330}>Never refill a lit lamp.</Label>
      </Frame>
    );
  }
  if (id === "charcoal-kiln") {
    return (
      <Frame id={id}>
        <rect x="70" y="90" width="180" height="180" className="diagram-fill" />
        <path d="M90 90 H230" className="diagram-stroke" />
        <circle cx="120" cy="80" r="4" className="diagram-accent-fill" />
        <circle cx="160" cy="80" r="4" className="diagram-accent-fill" />
        <circle cx="200" cy="80" r="4" className="diagram-accent-fill" />
        <Label x={100} y={300}>Drum retort</Label>
        <path d="M360 250 L470 90 L580 250 Z" className="diagram-accent" />
        <path d="M470 90 V50" className="diagram-stroke" />
        <Label x={400} y={300}>Earth mound</Label>
        <Label x={48} y={340}>Cool fully before opening.</Label>
      </Frame>
    );
  }
  if (id === "solar-dryer") {
    return (
      <Frame id={id}>
        <path d="M120 250 L220 80 H500 L420 250 Z" className="diagram-stroke" />
        <path d="M180 200 H460 M170 160 H470" className="diagram-muted" />
        <path d="M140 250 H200" className="diagram-accent" />
        <path d="M470 90 H530" className="diagram-accent" />
        <Label x={80} y={280}>Inlet</Label>
        <Label x={500} y={80}>Outlet</Label>
        <Label x={250} y={150}>Mesh trays</Label>
        <Label x={48} y={330}>Face south. Bring it in if rain comes.</Label>
      </Frame>
    );
  }
  if (id === "mammal-tracks") {
    return (
      <Frame id={id}>
        <ellipse cx="120" cy="140" rx="28" ry="48" className="diagram-stroke" />
        <path d="M120 100 V180" className="diagram-muted" />
        <Label x={70} y={230}>Deer slot</Label>
        <ellipse cx="300" cy="150" rx="36" ry="46" className="diagram-fill" />
        <circle cx="278" cy="100" r="8" className="diagram-fill" />
        <circle cx="300" cy="92" r="8" className="diagram-fill" />
        <circle cx="322" cy="100" r="8" className="diagram-fill" />
        <circle cx="300" cy="118" r="7" className="diagram-fill" />
        <Label x={260} y={230}>Fox</Label>
        <ellipse cx="480" cy="160" rx="50" ry="40" className="diagram-accent-fill" />
        <Label x={430} y={230}>Badger, claws</Label>
        <Label x={48} y={320}>Read the trail, not one print.</Label>
      </Frame>
    );
  }
  if (id === "willow-coracle") {
    return (
      <Frame id={id}>
        <ellipse cx="320" cy="180" rx="180" ry="80" className="diagram-stroke" />
        <ellipse cx="320" cy="180" rx="140" ry="55" className="diagram-accent" />
        <path d="M180 180 H460 M320 110 V250" className="diagram-muted" />
        <Label x={250} y={175}>Low load</Label>
        <Label x={48} y={320}>Kneel. Standing flips a coracle.</Label>
      </Frame>
    );
  }
  if (id === "bog-escape") {
    return (
      <Frame id={id}>
        <path d="M40 220 H600" className="diagram-muted" />
        <ellipse cx="320" cy="200" rx="160" ry="30" className="diagram-fill" />
        <circle cx="250" cy="150" r="16" className="diagram-stroke" />
        <path d="M266 160 H400" className="diagram-accent" />
        <Label x={220} y={120}>Lie flat</Label>
        <Label x={400} y={160}>Crawl to firm ground</Label>
        <Label x={48} y={320}>Do not thrash upright.</Label>
      </Frame>
    );
  }
  if (id === "pitcher-pump") {
    return (
      <Frame id={id}>
        <rect x="250" y="80" width="70" height="160" className="diagram-fill" />
        <path d="M285 80 V40 H360" className="diagram-stroke" />
        <path d="M285 240 V320" className="diagram-accent" />
        <rect x="255" y="150" width="60" height="24" className="diagram-accent-fill" />
        <Label x={340} y={160}>Cup valve</Label>
        <Label x={310} y={310}>Foot valve</Label>
        <Label x={48} y={330}>Prime with clean water.</Label>
      </Frame>
    );
  }
  if (id === "zeer-pot") {
    return (
      <Frame id={id}>
        <path d="M160 120 H480 L450 280 H190 Z" className="diagram-stroke" />
        <path d="M220 140 H420 L400 250 H240 Z" className="diagram-accent" />
        <Label x={250} y={200}>Inner pot</Label>
        <Label x={170} y={310}>Wet sand between</Label>
        <Label x={48} y={340}>Shade and a breeze. Rewet the sand.</Label>
      </Frame>
    );
  }
  if (id === "bow-drill") {
    return (
      <Frame id={id}>
        <path d="M180 60 Q320 20 460 60" className="diagram-stroke" />
        <path d="M200 70 L320 200 L440 70" className="diagram-muted" />
        <rect x="300" y="70" width="40" height="140" className="diagram-accent-fill" />
        <rect x="220" y="210" width="200" height="36" className="diagram-fill" />
        <path d="M320 210 L350 246" className="diagram-danger" />
        <Label x={360} y={140}>Spindle</Label>
        <Label x={430} y={240}>Notch</Label>
        <Label x={48} y={320}>Dry hazel or willow. Catch the ember.</Label>
      </Frame>
    );
  }
  if (id === "pole-stretcher") {
    return (
      <Frame id={id}>
        <path d="M60 140 H580 M60 220 H580" className="diagram-accent" />
        <rect x="140" y="130" width="90" height="100" className="diagram-fill" />
        <rect x="280" y="130" width="90" height="100" className="diagram-fill" />
        <rect x="420" y="130" width="90" height="100" className="diagram-fill" />
        <Label x={150} y={270}>Jackets, sleeves on poles</Label>
        <Label x={48} y={330}>Test the stretcher before the lift.</Label>
      </Frame>
    );
  }
  if (id === "rule-of-nines") {
    return (
      <Frame id={id}>
        <circle cx="200" cy="70" r="22" className="diagram-stroke" />
        <rect x="170" y="100" width="60" height="90" className="diagram-fill" />
        <path d="M170 120 H120 V200 M230 120 H280 V200" className="diagram-stroke" />
        <path d="M185 190 V290 M215 190 V290" className="diagram-stroke" />
        <Label x={230} y={70}>Head 9%</Label>
        <Label x={250} y={140}>Arm 9%</Label>
        <Label x={250} y={180}>Trunk front 18%</Label>
        <Label x={250} y={250}>Leg 18%</Label>
        <Label x={48} y={330}>Adult estimate. A child differs.</Label>
      </Frame>
    );
  }
  if (id === "sickroom") {
    return (
      <Frame id={id}>
        <rect x="80" y="60" width="480" height="220" className="diagram-stroke" />
        <rect x="110" y="140" width="160" height="70" className="diagram-fill" />
        <rect x="400" y="90" width="70" height="50" className="diagram-accent-fill" />
        <rect x="300" y="230" width="50" height="50" className="diagram-stroke" />
        <Label x={130} y={180}>Bed</Label>
        <Label x={400} y={80}>Window</Label>
        <Label x={250} y={250}>Door wash</Label>
        <Label x={48} y={330}>One carer. Separate cups and towels.</Label>
      </Frame>
    );
  }
  if (id === "bsl-chart") {
    return (
      <Frame id={id}>
        <circle cx="180" cy="120" r="28" className="diagram-stroke" />
        <circle cx="420" cy="120" r="28" className="diagram-stroke" />
        <path d="M180 150 V230 M420 150 V230" className="diagram-stroke" />
        <path d="M220 180 H380" className="diagram-accent" />
        <Label x={140} y={270}>Face the light</Label>
        <Label x={360} y={270}>Spell slowly</Label>
        <Label x={48} y={330}>Write names if signing is unclear.</Label>
      </Frame>
    );
  }
  if (id === "star-chart") {
    return (
      <Frame id={id}>
        <circle cx="320" cy="150" r="6" className="diagram-accent-fill" />
        <Label x={334} y={146}>Polaris</Label>
        <circle cx="140" cy="220" r="5" className="diagram-fill" />
        <circle cx="180" cy="200" r="5" className="diagram-fill" />
        <circle cx="170" cy="250" r="5" className="diagram-fill" />
        <circle cx="130" cy="260" r="5" className="diagram-fill" />
        <circle cx="210" cy="180" r="5" className="diagram-fill" />
        <circle cx="250" cy="150" r="5" className="diagram-fill" />
        <circle cx="290" cy="120" r="5" className="diagram-fill" />
        <path d="M180 200 L320 150" className="diagram-accent" />
        <Label x={90} y={300}>Plough</Label>
        <path d="M430 80 L470 110 L510 80 L550 120 L500 150" className="diagram-stroke" />
        <Label x={450} y={180}>Cassiopeia</Label>
        <Label x={48} y={340}>Polaris is almost due north.</Label>
      </Frame>
    );
  }
  if (id === "home-shutoffs") {
    return (
      <Frame id={id}>
        <rect x="60" y="80" width="140" height="180" className="diagram-fill" />
        <path d="M90 140 H170" className="diagram-accent" />
        <Label x={80} y={290}>Gas lever across</Label>
        <circle cx="320" cy="160" r="36" className="diagram-stroke" />
        <path d="M320 160 H360" className="diagram-accent" />
        <Label x={270} y={290}>Stopcock</Label>
        <rect x="450" y="90" width="120" height="140" className="diagram-stroke" />
        <Label x={460} y={160}>Consumer</Label>
        <Label x={470} y={185}>unit</Label>
        <Label x={48} y={340}>Find them before a leak or a flood.</Label>
      </Frame>
    );
  }
  if (id === "three-layer") {
    return (
      <Frame id={id}>
        <rect x="180" y="70" width="280" height="50" className="diagram-accent-fill" />
        <rect x="180" y="140" width="280" height="50" className="diagram-fill" />
        <rect x="180" y="210" width="280" height="50" className="diagram-stroke" />
        <Label x={250} y={102}>Shell</Label>
        <Label x={250} y={172}>Mid layer</Label>
        <Label x={240} y={242}>Base layer</Label>
        <Label x={48} y={320}>Wet cotton next to skin chills you.</Label>
      </Frame>
    );
  }
  if (id === "rucksack-fit") {
    return (
      <Frame id={id}>
        <circle cx="220" cy="70" r="20" className="diagram-stroke" />
        <path d="M220 90 V200" className="diagram-stroke" />
        <rect x="250" y="100" width="90" height="120" className="diagram-fill" />
        <path d="M200 170 H250" className="diagram-accent" />
        <Label x={360} y={140}>Load close</Label>
        <Label x={140} y={190}>Hip belt</Label>
        <Label x={48} y={320}>Most weight on the hips, not the shoulders.</Label>
      </Frame>
    );
  }
  return null;
}
