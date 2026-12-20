import type { ReactNode } from "react";

const titles: Record<string, string> = {
  "rocket-stove": "Brick and tin-can rocket stove cross-section",
  haybox: "Haybox thermal fireless cooker",
  "solar-oven": "DIY cardboard solar box oven",
  "feather-rig": "Mackerel feather spinning rig",
  "sliding-float": "Sliding float rig for Cornish rock marks",
  "running-ledger": "Running ledger rig for beaches and estuaries",
  "bottle-handline": "Improvised bottle and spool handline",
  "water-filter": "Multi-stage sand, charcoal, and cloth water filter",
  "debris-hut": "Debris hut shelter build",
  "tarp-aframe": "Tarp A-frame pitch",
  "ridge-line": "Ridgeline for a tarp shelter",
  tourniquet: "Tourniquet placement on a limb",
  splint: "Improvised limb splint",
  "recovery-position": "Recovery position",
  "house-water": "UK loft cold-water tank and mains stopcock",
  "solar-12v": "Basic 12V solar and battery wiring",
  "mylar-seal": "Mylar bag sealed with a household iron",
  "canning-jars": "Water-bath and pressure canning jars",
  "pot-still": "Pot-in-pot inverted-lid seawater still",
  "coil-still": "Kettle and coil condenser still",
  "solar-seawater-still": "Coastal solar seawater still",
  "sea-salt-pan": "Solar pan for harvesting sea salt",
  "radio-los": "Radio line of sight and a hilltop relay",
  "mesh-hop": "Meshtastic mesh hopping across high ground",
  "clay-oven": "Cob dome oven cross-section with door height",
  "pit-oven": "Earth pit oven with hot stones and a wrapped food parcel",
  "keyhole-grill": "Keyhole fire pit feeding coals into a cooking slot",
  "flint-flake": "Hammerstone striking a flint flake from a core",
  "axe-haft": "Hafted axe head with lashing and a locking wedge",
  "bevel-angle": "Knife bevel at 15–20 degrees and axe bevel at 25–30 degrees",
  "mug-hone": "Honing a blade on the unglazed ring of a mug",
  "solar-chain": "Solar panel charging a power bank before the phone or laptop",
  "twin-bucket": "Twin-bucket toilet: urine apart from covered solids",
  "pit-latrine": "Slit-trench latrine sited downhill from water",
  "tippy-tap": "Foot-operated tippy-tap handwashing station",
  "room-tent": "Tent pitched inside one sealed room",
  "door-bar": "Internal door bar and window track wedge",
  "fallout-room": "Inner-room fallout shelter with mass on the outside walls",
  "bike-puncture": "Bicycle puncture: find the hole, patch the tube, seat the tyre",
  "birth-support": "Supporting the head at crowning, then skin-to-skin warmth",
  "car-12v": "Fused 12V feed from a car battery to a radio or USB adapter",
  "first-flush": "Roof gutter, first-flush diverter, and covered storage tank",
  "slow-sand": "Slow-sand filter with gravel, sand, and a living surface layer",
  "earth-clamp": "Earth clamp for potatoes and roots, with straw and a vent",
  "cloud-types": "UK cloud types from high cirrus to a storm cumulonimbus",
  "shadow-stick": "Shadow-stick method: first mark west, later mark east",
  polaris: "The Plough pointing to Polaris, almost due north",
  "contour-shapes": "Contours on a ridge, a valley, and a steep slope",
  "series-parallel": "12V batteries wired in parallel and in series",
  "pulley-advantage": "Fixed pulley and moving pulley for lifting a load",
  "radio-aerial-repair": "Replacing a snapped telescopic aerial with wire",
  "crystal-radio": "Crystal radio: aerial, coil, diode, earpiece, and earth",
  "fm-regen": "Minimal FM regenerative receiver with a short aerial",
  "fm-dipole": "Half-wave FM dipole, about 75 cm per leg at 98 MHz",
  "ferrite-rod": "Rotating an AM radio so the ferrite rod peaks the station",
};

function Frame({ id, children }: { id: string; children: ReactNode }) {
  return (
    <figure className="field-diagram-wrap">
      <svg className="field-diagram" viewBox="0 0 640 360" role="img" aria-label={titles[id] ?? id}>
        <rect x="0" y="0" width="640" height="360" className="diagram-bg" />
        {children}
      </svg>
      <figcaption>{titles[id] ?? id}</figcaption>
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

export function FieldDiagram({ id }: { id: string }) {
  if (id === "rocket-stove") {
    return (
      <Frame id={id}>
        <rect x="70" y="70" width="150" height="230" className="diagram-fill" />
        <rect x="70" y="250" width="150" height="50" className="diagram-accent-fill" />
        <rect x="220" y="150" width="150" height="150" className="diagram-fill" />
        <rect x="250" y="40" width="90" height="220" className="diagram-stroke" />
        <path d="M295 250 V70" className="diagram-accent" />
        <path d="M120 275 H200" className="diagram-danger" />
        <path d="M295 70 L280 40 L310 40 Z" className="diagram-tip-fill" />
        <ellipse cx="295" cy="36" rx="48" ry="12" className="diagram-stroke" />
        <Label x={78} y={62}>Feed tube</Label>
        <Label x={250} y={28}>Chimney / pot</Label>
        <Label x={78} y={292}>Air in</Label>
        <Label x={390} y={120}>Insulated riser</Label>
        <Label x={390} y={150}>Hot gases rise</Label>
        <Label x={390} y={200}>Cook on a handful</Label>
        <Label x={390} y={222}>of twigs or gorse</Label>
        <Label x={70} y={340}>Keep the chimney taller than the feed opening. Cook outdoors.</Label>
      </Frame>
    );
  }

  if (id === "haybox") {
    return (
      <Frame id={id}>
        <rect x="80" y="70" width="300" height="230" rx="8" className="diagram-stroke" />
        <rect x="110" y="100" width="240" height="170" className="diagram-fill" />
        <rect x="160" y="130" width="140" height="110" rx="8" className="diagram-accent-fill" />
        <path d="M175 120 H285" className="diagram-stroke" />
        <Label x={175} y={190} anchor="middle">Hot pot</Label>
        <Label x={400} y={110}>1. Boil 5 minutes</Label>
        <Label x={400} y={140}>2. Lid on tight</Label>
        <Label x={400} y={170}>3. Wrap in duvet,</Label>
        <Label x={400} y={192}>wool, or hay</Label>
        <Label x={400} y={222}>4. Leave for hours</Label>
        <Label x={400} y={252}>No more fuel</Label>
        <Label x={80} y={340}>Rice, lentils, potatoes, and stews finish in the retained heat.</Label>
      </Frame>
    );
  }

  if (id === "solar-oven") {
    return (
      <Frame id={id}>
        <path d="M90 250 L180 90 L460 90 L540 250 Z" className="diagram-stroke" />
        <path d="M180 90 L250 40 L530 40 L460 90" className="diagram-accent" />
        <rect x="230" y="150" width="180" height="80" className="diagram-fill" />
        <circle cx="560" cy="70" r="22" className="diagram-accent-fill" />
        <path d="M520 90 L470 140" className="diagram-accent" />
        <Label x={250} y={195}>Black pot</Label>
        <Label x={250} y={70}>Foil reflector</Label>
        <Label x={250} y={250}>Glass or clear film</Label>
        <Label x={90} y={300}>Cardboard box, foil lining, south-facing on a clear Cornish day.</Label>
        <Label x={90} y={328}>Check meat and fish reach a safe temperature throughout.</Label>
      </Frame>
    );
  }

  if (id === "feather-rig") {
    return (
      <Frame id={id}>
        <path d="M40 80 H280" className="diagram-stroke" />
        <path d="M280 80 V150" className="diagram-stroke" />
        <path d="M280 150 V250" className="diagram-accent" />
        <path d="M280 175 H360" className="diagram-stroke" />
        <path d="M280 205 H360" className="diagram-stroke" />
        <path d="M280 235 H360" className="diagram-stroke" />
        <path d="M360 175 l28 8 l-28 8" className="diagram-tip-fill" />
        <path d="M360 205 l28 8 l-28 8" className="diagram-tip-fill" />
        <path d="M360 235 l28 8 l-28 8" className="diagram-tip-fill" />
        <circle cx="280" cy="270" r="14" className="diagram-fill" />
        <Label x={40} y={68}>Main line from rod or handline</Label>
        <Label x={300} y={145}>Swivel</Label>
        <Label x={400} y={185}>Feathers or small metals</Label>
        <Label x={310} y={278}>Weight 30–80 g</Label>
        <Label x={40} y={330}>Cast beyond the shoal, let it sink, then retrieve with lifts and pauses.</Label>
      </Frame>
    );
  }

  if (id === "sliding-float") {
    return (
      <Frame id={id}>
        <path d="M80 40 V300" className="diagram-stroke" />
        <ellipse cx="80" cy="120" rx="16" ry="28" className="diagram-accent-fill" />
        <circle cx="80" cy="168" r="6" className="diagram-fill" />
        <circle cx="80" cy="250" r="8" className="diagram-fill" />
        <path d="M80 258 V300" className="diagram-stroke" />
        <path d="M80 300 l-10 16 h20 z" className="diagram-danger-fill" />
        <path d="M200 300 H560" className="diagram-muted" />
        <Label x={110} y={70}>Main line</Label>
        <Label x={110} y={120}>Sliding float</Label>
        <Label x={110} y={172}>Stop knot and bead</Label>
        <Label x={110} y={252}>Shot or olivette</Label>
        <Label x={110} y={312}>Hook and bait</Label>
        <Label x={250} y={290}>Rock mark / tide</Label>
        <Label x={250} y={340}>Set the stop so the bait hangs just off the kelp or sand.</Label>
      </Frame>
    );
  }

  if (id === "running-ledger") {
    return (
      <Frame id={id}>
        <path d="M40 90 H420" className="diagram-stroke" />
        <circle cx="430" cy="90" r="10" className="diagram-fill" />
        <path d="M440 90 H520" className="diagram-stroke" />
        <path d="M430 100 V170" className="diagram-accent" />
        <path d="M410 170 H450 L430 210 Z" className="diagram-fill" />
        <path d="M520 90 V150" className="diagram-stroke" />
        <path d="M520 150 l-10 18 h20 z" className="diagram-danger-fill" />
        <path d="M40 250 H600" className="diagram-muted" />
        <Label x={40} y={78}>Main line</Label>
        <Label x={400} y={70}>Running lead</Label>
        <Label x={450} y={150}>Boom or clip</Label>
        <Label x={540} y={150}>Hook length</Label>
        <Label x={40} y={280}>Beach or estuary sand</Label>
        <Label x={40} y={330}>A running lead lets a biting fish take line before it feels the weight.</Label>
      </Frame>
    );
  }

  if (id === "bottle-handline") {
    return (
      <Frame id={id}>
        <rect x="70" y="90" width="120" height="200" rx="18" className="diagram-stroke" />
        <rect x="100" y="60" width="60" height="36" className="diagram-fill" />
        <path d="M190 160 H300" className="diagram-accent" />
        <circle cx="340" cy="160" r="36" className="diagram-stroke" />
        <path d="M376 160 H500" className="diagram-stroke" />
        <path d="M500 160 V250" className="diagram-stroke" />
        <circle cx="500" cy="268" r="12" className="diagram-fill" />
        <path d="M500 280 V320" className="diagram-danger" />
        <Label x={70} y={50}>Bottle as grip</Label>
        <Label x={300} y={120}>Line wound on bottle</Label>
        <Label x={430} y={145}>Dropper or weight</Label>
        <Label x={520} y={300}>Hook</Label>
        <Label x={70} y={340}>Wind neat turns. Wear gloves. Never wrap line around a hand.</Label>
      </Frame>
    );
  }

  if (id === "water-filter") {
    return (
      <Frame id={id}>
        <path d="M220 40 H420 L390 310 H250 Z" className="diagram-stroke" />
        <rect x="250" y="70" width="140" height="40" className="diagram-fill" />
        <rect x="255" y="115" width="130" height="45" className="diagram-accent-fill" />
        <rect x="260" y="165" width="120" height="40" className="diagram-fill" />
        <rect x="265" y="210" width="110" height="40" className="diagram-tip-fill" />
        <rect x="270" y="255" width="100" height="30" className="diagram-fill" />
        <path d="M320 310 V340" className="diagram-accent" />
        <Label x={440} y={92}>Cloth</Label>
        <Label x={440} y={140}>Gravel</Label>
        <Label x={440} y={188}>Sand</Label>
        <Label x={440} y={232}>Charcoal</Label>
        <Label x={440} y={272}>Fine sand + cloth</Label>
        <Label x={40} y={120}>Dirty water in</Label>
        <Label x={40} y={330}>Then boil or disinfect. A filter is not a purifier.</Label>
      </Frame>
    );
  }

  if (id === "debris-hut") {
    return (
      <Frame id={id}>
        <path d="M80 280 L250 90 L520 280" className="diagram-stroke" />
        <path d="M250 90 L250 280" className="diagram-accent" />
        <path d="M140 280 L250 140 L430 280" className="diagram-muted" />
        <path d="M100 250 Q250 40 500 250" className="diagram-tip" />
        <Label x={260} y={120}>Ridgepole</Label>
        <Label x={430} y={200}>Ribs</Label>
        <Label x={80} y={70}>Debris 60–90 cm thick</Label>
        <Label x={80} y={320}>Size it to your body. A large hut cannot be warmed.</Label>
      </Frame>
    );
  }

  if (id === "tarp-aframe") {
    return (
      <Frame id={id}>
        <path d="M80 80 V280" className="diagram-stroke" />
        <path d="M560 80 V280" className="diagram-stroke" />
        <path d="M80 100 H560" className="diagram-accent" />
        <path d="M80 100 L320 250 L560 100" className="diagram-stroke" />
        <path d="M320 250 V290" className="diagram-muted" />
        <Label x={250} y={88}>Ridgeline</Label>
        <Label x={300} y={180}>Tarp</Label>
        <Label x={80} y={320}>Stake the corners. Close the windward end. Pitch low in a gale.</Label>
      </Frame>
    );
  }

  if (id === "ridge-line") {
    return (
      <Frame id={id}>
        <path d="M70 70 V300" className="diagram-stroke" />
        <path d="M570 70 V300" className="diagram-stroke" />
        <path d="M70 120 C200 150, 440 150, 570 120" className="diagram-accent" />
        <path d="M180 140 L180 250" className="diagram-muted" />
        <path d="M460 140 L460 250" className="diagram-muted" />
        <Label x={220} y={110}>Taut ridgeline</Label>
        <Label x={70} y={330}>Use a taut-line or trucker’s hitch. Keep the line high.</Label>
      </Frame>
    );
  }

  if (id === "tourniquet") {
    return (
      <Frame id={id}>
        <path d="M80 180 H560" className="diagram-stroke" />
        <ellipse cx="140" cy="180" rx="40" ry="28" className="diagram-fill" />
        <rect x="300" y="150" width="70" height="60" className="diagram-danger-fill" />
        <path d="M335 150 V110" className="diagram-danger" />
        <path d="M310 110 H360" className="diagram-danger" />
        <circle cx="470" cy="180" r="16" className="diagram-accent-fill" />
        <Label x={80} y={130}>Torso</Label>
        <Label x={280} y={130}>5–8 cm above the wound</Label>
        <Label x={300} y={240}>Windlass locked</Label>
        <Label x={450} y={230}>Wound</Label>
        <Label x={80} y={300}>Tighten until bleeding stops. Record the time. Do not loosen in the field.</Label>
      </Frame>
    );
  }

  if (id === "splint") {
    return (
      <Frame id={id}>
        <path d="M120 80 V300" className="diagram-stroke" />
        <rect x="150" y="70" width="28" height="240" className="diagram-fill" />
        <rect x="250" y="70" width="28" height="240" className="diagram-fill" />
        <path d="M140 120 H290" className="diagram-accent" />
        <path d="M140 190 H290" className="diagram-accent" />
        <path d="M140 260 H290" className="diagram-accent" />
        <Label x={320} y={100}>Pad bony points</Label>
        <Label x={320} y={160}>Bind above and below</Label>
        <Label x={320} y={210}>the fracture, not on it</Label>
        <Label x={320} y={260}>Immobilise joint above</Label>
        <Label x={320} y={282}>and joint below</Label>
        <Label x={80} y={340}>Recheck fingers or toes after every wrap.</Label>
      </Frame>
    );
  }

  if (id === "recovery-position") {
    return (
      <Frame id={id}>
        <circle cx="180" cy="150" r="28" className="diagram-stroke" />
        <path d="M208 160 C280 150, 340 190, 420 180" className="diagram-stroke" />
        <path d="M250 170 L210 230" className="diagram-accent" />
        <path d="M300 175 L360 120" className="diagram-accent" />
        <path d="M400 185 L470 250" className="diagram-stroke" />
        <path d="M360 190 L330 270" className="diagram-stroke" />
        <Label x={80} y={80}>Unconscious and breathing</Label>
        <Label x={80} y={300}>Head tilted, airway open, top knee bent. Keep watching breathing.</Label>
      </Frame>
    );
  }

  if (id === "house-water") {
    return (
      <Frame id={id}>
        <rect x="60" y="40" width="520" height="70" className="diagram-fill" />
        <rect x="120" y="55" width="140" height="40" className="diagram-accent-fill" />
        <path d="M190 95 V160" className="diagram-accent" />
        <rect x="150" y="160" width="80" height="110" className="diagram-stroke" />
        <path d="M80 300 H200" className="diagram-stroke" />
        <circle cx="110" cy="300" r="12" className="diagram-danger-fill" />
        <path d="M230 250 H360 V300" className="diagram-muted" />
        <Label x={280} y={70}>Loft cold-water tank</Label>
        <Label x={250} y={210}>Hot cylinder</Label>
        <Label x={80} y={330}>Mains stopcock</Label>
        <Label x={300} y={330}>Gravity cold tap, often a bathroom basin</Label>
      </Frame>
    );
  }

  if (id === "solar-12v") {
    return (
      <Frame id={id}>
        <rect x="40" y="70" width="120" height="80" className="diagram-accent-fill" />
        <rect x="230" y="80" width="120" height="60" className="diagram-fill" />
        <rect x="430" y="70" width="140" height="90" className="diagram-stroke" />
        <path d="M160 110 H230" className="diagram-stroke" />
        <path d="M350 110 H430" className="diagram-stroke" />
        <path d="M500 160 V230 H200 V280" className="diagram-accent" />
        <rect x="140" y="270" width="120" height="40" className="diagram-fill" />
        <circle cx="390" cy="250" r="10" className="diagram-danger-fill" />
        <Label x={55} y={115}>Panel</Label>
        <Label x={245} y={115}>Controller</Label>
        <Label x={455} y={120}>Battery</Label>
        <Label x={400} y={245}>Fuse near +</Label>
        <Label x={150} y={295}>12V loads</Label>
        <Label x={40} y={340}>Fuse the battery positive. Ventilate lead-acid charging. Do not skip the controller.</Label>
      </Frame>
    );
  }

  if (id === "mylar-seal") {
    return (
      <Frame id={id}>
        <rect x="70" y="70" width="220" height="200" className="diagram-fill" />
        <rect x="90" y="50" width="180" height="28" className="diagram-accent-fill" />
        <rect x="150" y="150" width="60" height="40" className="diagram-tip-fill" />
        <rect x="340" y="90" width="90" height="36" rx="6" className="diagram-stroke" />
        <path d="M360 126 V170" className="diagram-stroke" />
        <rect x="60" y="270" width="250" height="18" className="diagram-fill" />
        <Label x={118} y={230}>Dry food</Label>
        <Label x={180} y={168} anchor="middle">O2 pack</Label>
        <Label x={90} y={42}>Iron seal</Label>
        <Label x={450} y={115}>Iron or straightener</Label>
        <Label x={70} y={310}>Board under the seal</Label>
        <Label x={340} y={220}>Then store the bag</Label>
        <Label x={340} y={244}>in a lidded bucket</Label>
        <Label x={70} y={345}>Dry staples only. No sugar, salt, wet food, or oily food.</Label>
      </Frame>
    );
  }

  if (id === "canning-jars") {
    return (
      <Frame id={id}>
        <rect x="50" y="80" width="240" height="180" className="diagram-stroke" />
        <rect x="80" y="140" width="50" height="80" className="diagram-fill" />
        <rect x="150" y="140" width="50" height="80" className="diagram-fill" />
        <rect x="220" y="140" width="50" height="80" className="diagram-fill" />
        <path d="M50 150 H290" className="diagram-accent" />
        <rect x="360" y="70" width="220" height="200" rx="16" className="diagram-stroke" />
        <rect x="400" y="150" width="50" height="80" className="diagram-fill" />
        <rect x="470" y="150" width="50" height="80" className="diagram-fill" />
        <circle cx="470" cy="100" r="16" className="diagram-danger-fill" />
        <Label x={70} y={70}>Water bath</Label>
        <Label x={70} y={250}>High-acid food only</Label>
        <Label x={380} y={60}>Pressure canner</Label>
        <Label x={372} y={250}>Low-acid, about 116°C</Label>
        <Label x={50} y={320}>Water-bath high-acid food. Pressure-can meat, fish, and beans.</Label>
      </Frame>
    );
  }

  if (id === "pot-still") {
    return (
      <Frame id={id}>
        <path d="M120 80 H420 V280 H120 Z" className="diagram-stroke" />
        <path d="M120 200 H420" className="diagram-accent" />
        <rect x="230" y="150" width="80" height="50" className="diagram-tip-fill" />
        <path d="M140 80 L270 40 L400 80" className="diagram-stroke" />
        <path d="M270 40 V70" className="diagram-muted" />
        <Label x={140} y={240}>Seawater</Label>
        <Label x={248} y={180}>Bowl</Label>
        <Label x={270} y={32} anchor="middle">Inverted lid</Label>
        <Label x={440} y={120}>Cool the lid</Label>
        <Label x={440} y={150}>Steam drips</Label>
        <Label x={440} y={172}>into the bowl</Label>
        <Label x={120} y={330}>Keep the bowl above the brine. Salty taste means splash.</Label>
      </Frame>
    );
  }

  if (id === "coil-still") {
    return (
      <Frame id={id}>
        <rect x="40" y="120" width="120" height="140" className="diagram-fill" />
        <path d="M160 150 H230" className="diagram-accent" />
        <rect x="250" y="80" width="200" height="200" className="diagram-stroke" />
        <path d="M280 120 C340 120, 340 160, 280 160 C340 160, 340 200, 280 200 C340 200, 340 240, 300 240" className="diagram-accent" />
        <path d="M300 240 H500 V300" className="diagram-stroke" />
        <rect x="470" y="290" width="70" height="40" className="diagram-tip-fill" />
        <Label x={55} y={190}>Kettle</Label>
        <Label x={280} y={70}>Cold-water bucket</Label>
        <Label x={470} y={280}>Fresh drip</Label>
        <Label x={40} y={340}>Food-grade coil only. Keep the outlet above the collected water.</Label>
      </Frame>
    );
  }

  if (id === "solar-seawater-still") {
    return (
      <Frame id={id}>
        <path d="M80 250 H520 L480 140 H120 Z" className="diagram-stroke" />
        <path d="M120 140 L300 70 L480 140" className="diagram-accent" />
        <rect x="270" y="190" width="60" height="40" className="diagram-tip-fill" />
        <circle cx="540" cy="70" r="20" className="diagram-accent-fill" />
        <Label x={250} y={230}>Cup</Label>
        <Label x={300} y={120}>Clear cover</Label>
        <Label x={80} y={290}>Seawater or wet brine</Label>
        <Label x={80} y={330}>Yield is often under 1 litre a day from a small still. Taste for salt.</Label>
      </Frame>
    );
  }

  if (id === "radio-los") {
    return (
      <Frame id={id}>
        <path d="M40 280 H600" className="diagram-muted" />
        <path d="M70 280 L150 170 L230 280" className="diagram-stroke" />
        <path d="M390 280 L490 90 L590 280" className="diagram-stroke" />
        <path d="M150 150 V110" className="diagram-accent" />
        <path d="M490 70 V30" className="diagram-accent" />
        <path d="M160 120 L480 55" className="diagram-accent" />
        <path d="M150 190 Q300 250 470 200" className="diagram-danger" />
        <Label x={120} y={300}>Valley radio</Label>
        <Label x={455} y={300}>Hilltop relay</Label>
        <Label x={250} y={48}>Clear line of sight</Label>
        <Label x={250} y={250}>Blocked path</Label>
        <Label x={40} y={340}>Height and a clear path beat shouting into a radio in a dip.</Label>
      </Frame>
    );
  }

  if (id === "mesh-hop") {
    return (
      <Frame id={id}>
        <rect x="40" y="200" width="90" height="50" className="diagram-fill" />
        <rect x="200" y="80" width="90" height="50" className="diagram-accent-fill" />
        <rect x="360" y="70" width="90" height="50" className="diagram-accent-fill" />
        <rect x="510" y="200" width="90" height="50" className="diagram-fill" />
        <path d="M130 220 L200 120" className="diagram-accent" />
        <path d="M290 105 H360" className="diagram-accent" />
        <path d="M450 110 L510 220" className="diagram-accent" />
        <Label x={48} y={230}>Phone A</Label>
        <Label x={208} y={110}>Hill node</Label>
        <Label x={368} y={100}>Hill node</Label>
        <Label x={522} y={230}>Phone B</Label>
        <Label x={40} y={300}>868 MHz LoRa in the UK and Ireland. No mast and no internet.</Label>
        <Label x={40} y={330}>A message hops node to node while each relay still has power.</Label>
      </Frame>
    );
  }

  if (id === "sea-salt-pan") {
    return (
      <Frame id={id}>
        <rect x="80" y="140" width="360" height="90" className="diagram-fill" />
        <path d="M100 185 H420" className="diagram-accent" />
        <circle cx="520" cy="80" r="22" className="diagram-accent-fill" />
        <Label x={140} y={175}>Shallow brine tray</Label>
        <Label x={80} y={270}>Sun or low heat</Label>
        <Label x={80} y={300}>Harvest crystals, dry them, store sealed</Label>
        <Label x={80} y={340}>Collect clean coastal water, not harbour or post-rain runoff.</Label>
      </Frame>
    );
  }

  if (id === "clay-oven") {
    return (
      <Frame id={id}>
        <path d="M48 252 H430" className="diagram-muted" />
        <path d="M118 252 A128 128 0 0 1 374 252" className="diagram-stroke" />
        <path d="M150 252 A96 96 0 0 1 342 252" className="diagram-accent" />
        <path d="M150 252 V192 H186 V252" className="diagram-fill" />
        <path d="M64 192 V252" className="diagram-accent" />
        <path d="M56 192 H72" className="diagram-accent" />
        <path d="M56 252 H72" className="diagram-accent" />
        <rect x="108" y="252" width="276" height="26" className="diagram-fill" />
        <path d="M286 128 H430" className="diagram-muted" />
        <path d="M332 176 H430" className="diagram-muted" />
        <Label x={438} y={132}>Insulation</Label>
        <Label x={438} y={180}>Cob mass</Label>
        <Label x={268} y={214} anchor="middle">Inner dome</Label>
        <Label x={8} y={156}>Door</Label>
        <Label x={8} y={176}>≈ 63%</Label>
        <Label x={108} y={308}>Thermal-mass floor on a rubble plinth</Label>
        <Label x={108} y={336}>Sand form is dug out through the door</Label>
      </Frame>
    );
  }

  if (id === "pit-oven") {
    return (
      <Frame id={id}>
        <path d="M70 108 H500" className="diagram-muted" />
        <path d="M140 108 L175 268 H395 L430 108" className="diagram-stroke" />
        <path d="M168 138 H402" className="diagram-accent" />
        <path d="M178 162 H392" className="diagram-muted" />
        <rect x="214" y="176" width="142" height="42" rx="8" className="diagram-fill" />
        <ellipse cx="220" cy="242" rx="26" ry="14" className="diagram-fill" />
        <ellipse cx="285" cy="248" rx="30" ry="14" className="diagram-fill" />
        <ellipse cx="348" cy="240" rx="24" ry="13" className="diagram-fill" />
        <Label x={448} y={142}>Turf seal</Label>
        <Label x={448} y={168}>Embers</Label>
        <Label x={448} y={202}>Leaf parcel</Label>
        <Label x={448} y={248}>Hot stones</Label>
        <path d="M402 138 H440" className="diagram-muted" />
        <path d="M392 162 H440" className="diagram-muted" />
        <path d="M356 196 H440" className="diagram-muted" />
        <path d="M372 242 H440" className="diagram-muted" />
        <Label x={70} y={70}>Steam stays under the sealed turf</Label>
        <Label x={70} y={320}>Dry, solid stones only.</Label>
        <Label x={70} y={344}>Wet or porous rock can explode.</Label>
      </Frame>
    );
  }

  if (id === "keyhole-grill") {
    return (
      <Frame id={id}>
        <circle cx="200" cy="168" r="88" className="diagram-stroke" />
        <rect x="278" y="136" width="190" height="64" className="diagram-fill" />
        <circle cx="200" cy="168" r="30" className="diagram-accent" />
        <path d="M300 152 H448" className="diagram-accent" />
        <path d="M300 168 H448" className="diagram-accent" />
        <path d="M300 184 H448" className="diagram-accent" />
        <Label x={200} y={78} anchor="middle">Fire bowl</Label>
        <Label x={320} y={122}>Cooking slot</Label>
        <Label x={70} y={292}>Burn small fuel in the bowl.</Label>
        <Label x={70} y={320}>Rake glowing coals into the keyhole and cook there.</Label>
      </Frame>
    );
  }

  if (id === "flint-flake") {
    return (
      <Frame id={id}>
        <path d="M150 78 L270 64 L318 188 L230 268 L118 206 Z" className="diagram-fill" />
        <path d="M292 108 L430 150 L392 214 L286 176 Z" className="diagram-accent-fill" />
        <circle cx="500" cy="78" r="26" className="diagram-stroke" />
        <path d="M478 98 L400 138" className="diagram-accent" />
        <Label x={168} y={168}>Core</Label>
        <path d="M400 200 L430 228" className="diagram-muted" />
        <Label x={436} y={236}>Sharp flake</Label>
        <Label x={468} y={42}>Hammerstone</Label>
        <Label x={70} y={308}>Strike a glancing blow just in from the edge.</Label>
        <Label x={70} y={336}>Pad the hand. Keep chips away from eyes and feet.</Label>
      </Frame>
    );
  }

  if (id === "axe-haft") {
    return (
      <Frame id={id}>
        <rect x="56" y="156" width="300" height="26" rx="8" className="diagram-fill" />
        <path d="M348 118 L392 128 L404 214 L352 206 Z" className="diagram-fill" />
        <path d="M392 128 L500 150 L488 196 L404 214 Z" className="diagram-accent-fill" />
        <path d="M318 140 V200" className="diagram-stroke" />
        <path d="M330 138 V202" className="diagram-stroke" />
        <path d="M342 140 V200" className="diagram-stroke" />
        <path d="M360 118 L372 86 L384 118" className="diagram-stroke" />
        <Label x={70} y={140}>Hardwood haft</Label>
        <Label x={448} y={118}>Axe head</Label>
        <Label x={300} y={230}>Lashing</Label>
        <Label x={318} y={74}>Wedge</Label>
        <Label x={56} y={292}>Wet rawhide shrinks tight as it dries.</Label>
        <Label x={56} y={320}>Paracord or nettle cord also works if the turns lock.</Label>
      </Frame>
    );
  }

  if (id === "bevel-angle") {
    return (
      <Frame id={id}>
        <path d="M70 210 H250 V150 L70 210" className="diagram-fill" />
        <path d="M70 210 L250 150" className="diagram-accent" />
        <path d="M118 210 A48 48 0 0 0 104 176" className="diagram-muted" />
        <path d="M340 228 H560 V112 L340 228" className="diagram-fill" />
        <path d="M340 228 L560 112" className="diagram-accent" />
        <path d="M404 228 A64 64 0 0 0 372 176" className="diagram-muted" />
        <Label x={70} y={120}>Knife 15–20°</Label>
        <Label x={70} y={248}>Thin, keen edge</Label>
        <Label x={340} y={88}>Axe 25–30°</Label>
        <Label x={340} y={258}>Stronger chopping edge</Label>
        <Label x={70} y={308}>Hold the same angle on every stroke.</Label>
        <Label x={70} y={336}>A chipped fine edge needs a slightly steeper bevel.</Label>
      </Frame>
    );
  }

  if (id === "mug-hone") {
    return (
      <Frame id={id}>
        <path d="M148 168 V96 A102 28 0 0 1 352 96 V168" className="diagram-stroke" />
        <path d="M148 112 C108 112 108 156 148 156" className="diagram-stroke" />
        <ellipse cx="250" cy="168" rx="102" ry="28" className="diagram-stroke" />
        <ellipse cx="250" cy="168" rx="62" ry="16" className="diagram-accent" />
        <rect x="176" y="156" width="132" height="16" rx="3" className="diagram-fill" />
        <path d="M360 164 H430" className="diagram-accent" />
        <path d="M418 156 L438 164 L418 172" className="diagram-accent" />
        <Label x={156} y={58}>Base ring, mug upside down</Label>
        <Label x={448} y={170}>Stroke</Label>
        <Label x={70} y={292}>Blade lies on the unglazed ring. Draw heel to tip.</Label>
        <Label x={70} y={320}>Hone both sides, then strop off the burr.</Label>
      </Frame>
    );
  }

  if (id === "solar-chain") {
    return (
      <Frame id={id}>
        <rect x="28" y="108" width="156" height="92" className="diagram-accent-fill" />
        <path d="M48 128 H164 M48 148 H164 M48 168 H164" className="diagram-stroke" />
        <rect x="246" y="96" width="168" height="116" className="diagram-fill" />
        <rect x="470" y="112" width="132" height="84" rx="10" className="diagram-stroke" />
        <path d="M184 154 H246" className="diagram-accent" />
        <path d="M414 154 H470" className="diagram-accent" />
        <path d="M232 146 L246 154 L232 162" className="diagram-accent" />
        <path d="M456 146 L470 154 L456 162" className="diagram-accent" />
        <Label x={48} y={96}>Solar panel</Label>
        <Label x={262} y={84}>Power bank</Label>
        <Label x={262} y={232}>or LiFePO4 station</Label>
        <Label x={486} y={96}>Phone / laptop</Label>
        <Label x={40} y={292}>Panel to battery, then battery to the device.</Label>
        <Label x={40} y={322}>A cloud drops panel voltage and resets a direct USB-C charge.</Label>
      </Frame>
    );
  }

  if (id === "twin-bucket") {
    return (
      <Frame id={id}>
        <rect x="70" y="78" width="200" height="200" rx="12" className="diagram-fill" />
        <rect x="370" y="78" width="200" height="200" rx="12" className="diagram-accent-fill" />
        <rect x="58" y="58" width="224" height="28" rx="6" className="diagram-stroke" />
        <rect x="358" y="58" width="224" height="28" rx="6" className="diagram-stroke" />
        <path d="M110 210 H230" className="diagram-accent" />
        <path d="M410 150 H530 M410 180 H530 M410 210 H530" className="diagram-stroke" />
        <Label x={170} y={48} anchor="middle">Urine</Label>
        <Label x={470} y={48} anchor="middle">Solids</Label>
        <Label x={170} y={250} anchor="middle">Lid on</Label>
        <Label x={470} y={250} anchor="middle">Sawdust, ash or peat</Label>
        <Label x={70} y={318}>Keep the buckets apart. Cover solids after every use.</Label>
        <Label x={70} y={344}>Empty urine daily, well away from drinking water.</Label>
      </Frame>
    );
  }

  if (id === "pit-latrine") {
    return (
      <Frame id={id}>
        <path d="M40 250 C140 210 220 230 320 180 C430 126 520 140 610 90" className="diagram-stroke" />
        <path d="M470 70 C500 96 528 108 560 104" className="diagram-accent" />
        <Label x={478} y={58}>Stream or well</Label>
        <rect x="150" y="168" width="150" height="92" className="diagram-fill" />
        <path d="M150 168 H300" className="diagram-accent" />
        <path d="M168 196 H282 M168 220 H282" className="diagram-stroke" />
        <Label x={156} y={156}>Slit trench, 60 cm</Label>
        <Label x={318} y={214}>Soil cover</Label>
        <path d="M300 250 H470" className="diagram-danger" />
        <Label x={318} y={274}>30 m+ downhill</Label>
        <Label x={48} y={318}>Never dig uphill of the water you drink.</Label>
        <Label x={48} y={344}>Cover each use. Close the pit when waste is 30 cm from the top.</Label>
      </Frame>
    );
  }

  if (id === "tippy-tap") {
    return (
      <Frame id={id}>
        <path d="M180 40 V300" className="diagram-stroke" />
        <path d="M180 70 H340" className="diagram-stroke" />
        <rect x="300" y="78" width="70" height="110" rx="10" className="diagram-accent-fill" />
        <path d="M335 188 V230" className="diagram-accent" />
        <path d="M250 250 H420" className="diagram-stroke" />
        <path d="M180 250 H250" className="diagram-stroke" />
        <path d="M250 250 L210 300" className="diagram-accent" />
        <ellipse cx="335" cy="268" rx="54" ry="16" className="diagram-fill" />
        <Label x={384} y={120}>Bottle of clean water</Label>
        <Label x={384} y={214}>Water runs when tipped</Label>
        <Label x={70} y={292}>Foot pedal</Label>
        <Label x={400} y={300}>Catch basin</Label>
        <Label x={70} y={338}>Soap hangs beside the tap, not in the mud.</Label>
      </Frame>
    );
  }

  if (id === "room-tent") {
    return (
      <Frame id={id}>
        <rect x="48" y="48" width="544" height="250" className="diagram-stroke" />
        <rect x="70" y="70" width="70" height="90" className="diagram-fill" />
        <path d="M70 70 H140 M70 115 H140" className="diagram-stroke" />
        <Label x={78} y={64}>Curtain</Label>
        <path d="M210 250 L320 92 L430 250 Z" className="diagram-accent-fill" />
        <path d="M292 250 V196 H348 V250" className="diagram-stroke" />
        <rect x="250" y="258" width="140" height="18" className="diagram-fill" />
        <Label x={320} y={84} anchor="middle">Tent or blanket shelter</Label>
        <Label x={250} y={292}>Insulation under the bedding</Label>
        <Label x={470} y={150}>Door shut</Label>
        <path d="M500 168 V250" className="diagram-stroke" />
        <Label x={64} y={328}>Heat one room. Seal draughts. Keep a small air gap in the tent.</Label>
      </Frame>
    );
  }

  if (id === "door-bar") {
    return (
      <Frame id={id}>
        <rect x="80" y="40" width="220" height="270" className="diagram-stroke" />
        <rect x="108" y="168" width="164" height="22" className="diagram-accent-fill" />
        <rect x="96" y="156" width="22" height="46" className="diagram-fill" />
        <rect x="262" y="156" width="22" height="46" className="diagram-fill" />
        <circle cx="250" cy="140" r="8" className="diagram-fill" />
        <Label x={118} y={132}>Bar in brackets</Label>
        <Label x={118} y={250}>Hinge side bolted</Label>
        <rect x="380" y="70" width="180" height="200" className="diagram-stroke" />
        <rect x="392" y="82" width="156" height="80" className="diagram-fill" />
        <rect x="400" y="168" width="140" height="16" className="diagram-accent-fill" />
        <Label x={392} y={210}>Wedge in the track</Label>
        <Label x={80} y={338}>Leave one escape route that opens from the inside.</Label>
      </Frame>
    );
  }

  if (id === "fallout-room") {
    return (
      <Frame id={id}>
        <rect x="40" y="40" width="560" height="250" className="diagram-stroke" />
        <rect x="40" y="40" width="560" height="28" className="diagram-fill" />
        <rect x="40" y="40" width="36" height="250" className="diagram-fill" />
        <rect x="564" y="40" width="36" height="250" className="diagram-fill" />
        <rect x="200" y="110" width="240" height="140" className="diagram-accent-fill" />
        <Label x={320} y={188} anchor="middle">Inner room</Label>
        <Label x={250} y={32}>Fallout on the roof</Label>
        <Label x={86} y={160}>Mass</Label>
        <Label x={500} y={160}>Mass</Label>
        <Label x={48} y={318}>Centre of the building, away from windows and the roof.</Label>
        <Label x={48} y={344}>Stay 48–72 hours unless told to leave. Wash with soap and water.</Label>
      </Frame>
    );
  }

  if (id === "bike-puncture") {
    return (
      <Frame id={id}>
        <circle cx="170" cy="170" r="92" className="diagram-stroke" />
        <circle cx="170" cy="170" r="58" className="diagram-fill" />
        <circle cx="170" cy="170" r="10" className="diagram-accent-fill" />
        <path d="M248 118 L286 92" className="diagram-danger" />
        <Label x={292} y={90}>Hole</Label>
        <rect x="360" y="78" width="210" height="70" rx="8" className="diagram-fill" />
        <Label x={376} y={120}>Patch on a roughened tube</Label>
        <rect x="360" y="176" width="210" height="70" rx="8" className="diagram-accent-fill" />
        <Label x={376} y={218}>Seat the bead, then inflate</Label>
        <Label x={48} y={318}>Remove glass or thorn from the tyre before the new tube goes in.</Label>
        <Label x={48} y={344}>A pinched tube punctures again on the first ride.</Label>
      </Frame>
    );
  }

  if (id === "birth-support") {
    return (
      <Frame id={id}>
        <ellipse cx="180" cy="190" rx="110" ry="70" className="diagram-fill" />
        <circle cx="250" cy="168" r="28" className="diagram-accent-fill" />
        <path d="M300 150 C340 120 390 130 420 170" className="diagram-stroke" />
        <Label x={70} y={120}>Support, do not pull</Label>
        <Label x={300} y={110}>Head crowning</Label>
        <rect x="430" y="150" width="150" height="90" rx="12" className="diagram-fill" />
        <circle cx="470" cy="188" r="16" className="diagram-accent-fill" />
        <Label x={448} y={268}>Skin-to-skin, hat, dry cover</Label>
        <Label x={48} y={328}>Call 999 or 112. Keep the room warm. Dry the baby at once.</Label>
      </Frame>
    );
  }

  if (id === "car-12v") {
    return (
      <Frame id={id}>
        <rect x="50" y="90" width="150" height="110" className="diagram-fill" />
        <Label x={78} y={150}>12V battery</Label>
        <rect x="230" y="120" width="70" height="36" className="diagram-accent-fill" />
        <Label x={236} y={112}>Fuse</Label>
        <path d="M200 130 H230 M300 138 H360" className="diagram-danger" />
        <path d="M125 200 V250 H400" className="diagram-stroke" />
        <rect x="360" y="90" width="90" height="50" className="diagram-fill" />
        <Label x={372} y={120}>Radio</Label>
        <rect x="470" y="90" width="110" height="50" className="diagram-fill" />
        <Label x={482} y={120}>12V USB</Label>
        <path d="M405 140 V180 H470" className="diagram-accent" />
        <Label x={48} y={300}>Fuse the positive lead close to the battery.</Label>
        <Label x={48} y={328}>Match voltage. A short can weld metal and start a fire.</Label>
      </Frame>
    );
  }

  if (id === "first-flush") {
    return (
      <Frame id={id}>
        <path d="M40 70 L180 40 L320 70" className="diagram-stroke" />
        <path d="M180 70 V110" className="diagram-accent" />
        <rect x="150" y="110" width="60" height="150" className="diagram-fill" />
        <Label x={156} y={190}>First flush</Label>
        <path d="M210 130 H280" className="diagram-accent" />
        <rect x="280" y="90" width="160" height="180" className="diagram-stroke" />
        <rect x="292" y="150" width="136" height="108" className="diagram-fill" />
        <Label x={310} y={210}>Covered tank</Label>
        <path d="M180 260 V290" className="diagram-muted" />
        <Label x={48} y={318}>Dump the dirty first rain. Treat stored water before drinking.</Label>
        <Label x={360} y={80}>1 mm rain ≈ 1 litre per m²</Label>
      </Frame>
    );
  }

  if (id === "slow-sand") {
    return (
      <Frame id={id}>
        <rect x="180" y="40" width="220" height="260" className="diagram-stroke" />
        <rect x="192" y="52" width="196" height="40" className="diagram-accent-fill" />
        <rect x="192" y="92" width="196" height="28" className="diagram-tip-fill" />
        <rect x="192" y="120" width="196" height="70" className="diagram-fill" />
        <rect x="192" y="190" width="196" height="50" className="diagram-accent-fill" />
        <rect x="192" y="240" width="196" height="40" className="diagram-fill" />
        <Label x={420} y={74}>Water cover</Label>
        <Label x={420} y={112}>Living layer</Label>
        <Label x={420} y={160}>Fine sand</Label>
        <Label x={420} y={218}>Coarse sand</Label>
        <Label x={420} y={266}>Gravel and tap</Label>
        <Label x={48} y={328}>Keep the sand wet. Boil the output until the filter has ripened.</Label>
      </Frame>
    );
  }

  if (id === "earth-clamp") {
    return (
      <Frame id={id}>
        <path d="M80 250 L200 90 L420 90 L540 250 Z" className="diagram-fill" />
        <path d="M140 250 L220 140 L400 140 L480 250 Z" className="diagram-accent-fill" />
        <path d="M300 90 V50" className="diagram-stroke" />
        <Label x={312} y={48}>Vent</Label>
        <Label x={250} y={200} anchor="middle">Roots on straw</Label>
        <Label x={250} y={280} anchor="middle">Soil cover, drained base</Label>
        <Label x={48} y={328}>Check the clamp. A wet heap rots. Keep potatoes away from apples.</Label>
      </Frame>
    );
  }

  if (id === "cloud-types") {
    return (
      <Frame id={id}>
        <path d="M40 70 C80 40 120 50 150 70 C180 40 230 55 240 80" className="diagram-stroke" />
        <Label x={40} y={110}>Cirrus</Label>
        <path d="M280 60 Q300 40 320 60 Q340 40 360 60 Q380 40 400 60 Q420 40 440 60" className="diagram-accent" />
        <Label x={300} y={110}>Mackerel sky</Label>
        <rect x="40" y="150" width="200" height="36" className="diagram-fill" />
        <Label x={50} y={210}>Altostratus</Label>
        <path d="M300 250 C300 170 360 140 420 160 C470 120 540 150 540 210 C560 250 500 280 420 270 C340 290 280 270 300 250 Z" className="diagram-accent-fill" />
        <Label x={360} y={310}>Cumulonimbus</Label>
        <Label x={40} y={340}>Thickening high cloud often means rain within 12 to 24 hours.</Label>
      </Frame>
    );
  }

  if (id === "shadow-stick") {
    return (
      <Frame id={id}>
        <circle cx="90" cy="70" r="22" className="diagram-accent-fill" />
        <path d="M220 250 V90" className="diagram-stroke" />
        <path d="M220 250 L120 210" className="diagram-muted" />
        <path d="M220 250 L340 200" className="diagram-accent" />
        <circle cx="120" cy="210" r="6" className="diagram-fill" />
        <circle cx="340" cy="200" r="6" className="diagram-accent-fill" />
        <Label x={70} y={200}>First mark: west</Label>
        <Label x={350} y={196}>Later mark: east</Label>
        <Label x={230} y={80}>Stick</Label>
        <Label x={48} y={320}>The line from first to second mark runs west to east. Noon shadow points north.</Label>
      </Frame>
    );
  }

  if (id === "polaris") {
    return (
      <Frame id={id}>
        <circle cx="140" cy="220" r="5" className="diagram-accent-fill" />
        <circle cx="190" cy="180" r="5" className="diagram-accent-fill" />
        <circle cx="250" cy="190" r="5" className="diagram-accent-fill" />
        <circle cx="240" cy="250" r="5" className="diagram-accent-fill" />
        <circle cx="170" cy="260" r="5" className="diagram-accent-fill" />
        <circle cx="300" cy="150" r="5" className="diagram-accent-fill" />
        <circle cx="350" cy="110" r="5" className="diagram-accent-fill" />
        <path d="M140 220 L190 180 L250 190 L240 250 L170 260 Z M250 190 L300 150 L350 110" className="diagram-stroke" />
        <path d="M190 180 L250 190" className="diagram-accent" />
        <path d="M250 190 L430 70" className="diagram-accent" />
        <circle cx="450" cy="58" r="8" className="diagram-tip-fill" />
        <Label x={470} y={54}>Polaris</Label>
        <Label x={120} y={300}>Plough pointers</Label>
        <Label x={48} y={336}>Polaris sits almost due north. Orion’s belt is only a rough east–west check.</Label>
      </Frame>
    );
  }

  if (id === "contour-shapes") {
    return (
      <Frame id={id}>
        <path d="M60 80 Q160 40 260 90 Q200 140 120 130 Q70 120 60 80" className="diagram-stroke" />
        <path d="M80 100 Q160 70 240 105" className="diagram-stroke" />
        <Label x={90} y={170}>Ridge: V points downhill</Label>
        <path d="M340 70 Q420 160 520 80" className="diagram-accent" />
        <path d="M360 90 Q420 150 500 100" className="diagram-accent" />
        <Label x={360} y={190}>Valley: V points uphill</Label>
        <path d="M80 230 H260 M80 250 H260 M80 262 H260 M80 268 H260" className="diagram-stroke" />
        <Label x={80} y={300}>Close contours: steep</Label>
        <path d="M340 230 H520 M340 270 H520" className="diagram-muted" />
        <Label x={340} y={300}>Wide contours: gentle</Label>
        <Label x={48} y={340}>Check the contour interval on the map margin. Irish sheets have their own legend.</Label>
      </Frame>
    );
  }

  if (id === "series-parallel") {
    return (
      <Frame id={id}>
        <rect x="50" y="70" width="90" height="60" className="diagram-fill" />
        <rect x="50" y="160" width="90" height="60" className="diagram-fill" />
        <path d="M140 90 H190 V190 H140 M40 90 H20 V190 H40" className="diagram-accent" />
        <Label x={40} y={50}>Parallel: still 12V</Label>
        <rect x="320" y="110" width="90" height="60" className="diagram-fill" />
        <rect x="460" y="110" width="90" height="60" className="diagram-fill" />
        <path d="M410 140 H460" className="diagram-danger" />
        <Label x={320} y={50}>Series: 24V</Label>
        <Label x={48} y={280}>Parallel adds capacity. Series adds voltage and can destroy 12V kit.</Label>
        <Label x={48} y={312}>Fuse every positive feed close to the battery.</Label>
      </Frame>
    );
  }

  if (id === "pulley-advantage") {
    return (
      <Frame id={id}>
        <path d="M160 40 H280" className="diagram-stroke" />
        <circle cx="220" cy="80" r="28" className="diagram-fill" />
        <path d="M192 80 V220 M248 80 V160" className="diagram-accent" />
        <rect x="150" y="220" width="70" height="40" className="diagram-accent-fill" />
        <Label x={140} y={300}>Fixed: changes direction</Label>
        <path d="M420 40 V120" className="diagram-stroke" />
        <circle cx="420" cy="150" r="28" className="diagram-fill" />
        <path d="M392 150 V250 M448 40 V250" className="diagram-accent" />
        <rect x="380" y="250" width="80" height="36" className="diagram-accent-fill" />
        <Label x={360} y={320}>Moving: less effort</Label>
      </Frame>
    );
  }

  if (id === "radio-aerial-repair") {
    return (
      <Frame id={id}>
        <rect x="80" y="140" width="180" height="110" className="diagram-fill" />
        <path d="M160 140 V70" className="diagram-stroke" />
        <path d="M160 70 L190 40" className="diagram-danger" />
        <Label x={200} y={48}>Snapped stub</Label>
        <path d="M168 90 L280 40" className="diagram-accent" />
        <Label x={290} y={48}>Copper wire or coat hanger</Label>
        <rect x="360" y="150" width="180" height="80" className="diagram-stroke" />
        <Label x={376} y={196}>Headphone lead as aerial</Label>
        <Label x={48} y={320}>Clean battery crust first. Match any external pack to the radio voltage.</Label>
      </Frame>
    );
  }

  if (id === "crystal-radio") {
    return (
      <Frame id={id}>
        <path d="M40 60 H160" className="diagram-accent" />
        <Label x={40} y={48}>Long aerial</Label>
        <rect x="160" y="90" width="40" height="140" className="diagram-fill" />
        <Label x={150} y={250}>Coil</Label>
        <path d="M200 120 H260" className="diagram-stroke" />
        <path d="M260 110 L290 130 L260 150 Z" className="diagram-accent-fill" />
        <Label x={250} y={90}>Diode</Label>
        <circle cx="360" cy="130" r="28" className="diagram-stroke" />
        <Label x={330} y={180}>Earpiece</Label>
        <path d="M180 230 V290 H40" className="diagram-stroke" />
        <path d="M360 158 V290" className="diagram-stroke" />
        <Label x={48} y={320}>Earth stake in damp ground. Receive only. Keep clear of power lines.</Label>
      </Frame>
    );
  }

  if (id === "fm-regen") {
    return (
      <Frame id={id}>
        <path d="M80 50 V120" className="diagram-accent" />
        <Label x={90} y={48}>Short aerial</Label>
        <path d="M60 140 Q90 110 120 140 Q150 170 180 140" className="diagram-stroke" />
        <Label x={60} y={190}>FM coil</Label>
        <circle cx="280" cy="150" r="26" className="diagram-fill" />
        <Label x={250} y={200}>Transistor</Label>
        <path d="M180 140 H254 M306 150 H360" className="diagram-stroke" />
        <circle cx="400" cy="150" r="24" className="diagram-stroke" />
        <Label x={370} y={200}>Earpiece</Label>
        <rect x="470" y="110" width="90" height="50" className="diagram-accent-fill" />
        <Label x={478} y={140}>Battery</Label>
        <Label x={48} y={280}>Back off regeneration before the set squeals.</Label>
        <Label x={48} y={312}>A salvaged pocket FM radio is usually better than a home-built set.</Label>
      </Frame>
    );
  }

  if (id === "fm-dipole") {
    return (
      <Frame id={id}>
        <path d="M40 160 H300" className="diagram-accent" />
        <path d="M340 160 H600" className="diagram-accent" />
        <circle cx="320" cy="160" r="8" className="diagram-fill" />
        <path d="M320 168 V250" className="diagram-stroke" />
        <rect x="270" y="250" width="100" height="40" className="diagram-fill" />
        <Label x={286} y={276}>Radio</Label>
        <Label x={120} y={140}>About 75 cm</Label>
        <Label x={420} y={140}>About 75 cm</Label>
        <Label x={200} y={80}>Half-wave dipole, about 1.5 m tip to tip at 98 MHz</Label>
        <Label x={48} y={330}>Hang it high and horizontal. Turn it until the station is clearest.</Label>
      </Frame>
    );
  }

  if (id === "ferrite-rod") {
    return (
      <Frame id={id}>
        <rect x="80" y="90" width="200" height="140" className="diagram-fill" />
        <rect x="110" y="140" width="140" height="24" rx="10" className="diagram-accent-fill" />
        <Label x={120} y={200}>Ferrite rod</Label>
        <path d="M340 160 A70 70 0 0 1 470 160" className="diagram-accent" />
        <path d="M460 148 L478 162 L456 170" className="diagram-accent" />
        <Label x={360} y={120}>Rotate the radio</Label>
        <Label x={340} y={220}>Loudest broadside to the station</Label>
        <Label x={48} y={300}>The quietest angle can null interference. Height still helps.</Label>
      </Frame>
    );
  }

  return null;
}

export const diagramIds = Object.keys(titles);
