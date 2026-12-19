import type { Article } from "./types";

export const fireShelterGuides: Article[] = [
  {
    id: "fire-fundamentals",
    kind: "guide",
    domain: "fire",
    title: "Fire Triangle & Fire Lay Basics",
    summary:
      "Heat, fuel, and oxygen; tinder, kindling, and fuel sizes; and how to build a fire that survives wind and damp.",
    severity: "high",
    tags: ["fire", "tinder", "kindling", "fire triangle"],
    minutes: 7,
    related: ["wet-weather-fire", "fire-lays", "fire-safety"],
    sections: [
      {
        heading: "The triangle",
        body: [
          "Fire needs heat, fuel, and oxygen. Remove any one and the fire dies. In the field the usual failure is wet fuel, fuel that is too large too soon, or smothering a tiny flame with heavy wood.",
        ],
      },
      {
        heading: "Fuel ladder",
        bullets: [
          "Tinder: pencil-lead thickness or finer. Dry grass, birch bark, fatwood shavings, cotton with wax, char cloth.",
          "Kindling: pencil to thumb thickness. Split wood is drier inside than round sticks.",
          "Fuel: wrist thickness and larger, added only after kindling is burning steadily.",
        ],
        steps: [
          "Prepare more tinder and kindling than you think you need, all dry and within reach.",
          "Build a platform of sticks if the ground is wet or snowy.",
          "Light the tinder, feed pencil kindling gradually, then thumb kindling.",
          "Add larger fuel only when the fire has a coal bed. Leave air gaps; do not crush the flame.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "Split wood burns better than whole wet rounds. Feather sticks — curls left attached to a stick — bridge tinder and kindling in damp weather.",
          },
        ],
      },
    ],
  },
  {
    id: "wet-weather-fire",
    kind: "guide",
    domain: "fire",
    title: "Fire in Wet Conditions",
    summary:
      "British firecraft for soaked woodland: dry inner wood, birch bark, feather sticks, and a fire that survives rain.",
    severity: "high",
    tags: ["wet fire", "feather stick", "fatwood", "rain"],
    minutes: 7,
    related: ["fire-fundamentals", "friction-fire", "debris-hut"],
    sections: [
      {
        heading: "Find dry fuel",
        bullets: [
          "Dead standing wood is drier than dead wood on the wet British ground.",
          "Split logs; the core is often dry even when the outside is soaked.",
          "Look under leaning trunks, in dense conifer skirts, and inside standing dead stumps.",
          "Resinous fatwood from pine stumps lights even when damp.",
          "Silver birch bark contains oils and can burn wet. Gather loose bark only; do not strip living trees.",
          "Keep tinder in a dry bag. In UK rain, the fire fails at the tinder stage, not for lack of logs.",
        ],
      },
      {
        heading: "Wet-weather method",
        steps: [
          "Build a raised platform and a windbreak.",
          "Shave dry inner wood into a pile of thin curls.",
          "Keep a reserve of dry tinder in a pocket or bag.",
          "Once lit, dry the next fuel beside the fire, not in the flames.",
          "A long fire or log cabin lay can shelter the flame from rain if you add a bark or rock reflector behind it.",
        ],
      },
    ],
  },
  {
    id: "friction-fire",
    kind: "guide",
    domain: "fire",
    title: "Friction Fire: Bow Drill, Hand Drill, Fire Plough",
    summary:
      "Wood selection, notch cutting, and the sequence that turns dust into a coal and a coal into flame.",
    severity: "routine",
    tags: ["bow drill", "hand drill", "fire plough", "friction"],
    minutes: 10,
    related: ["fire-fundamentals", "ignition-methods"],
    sections: [
      {
        heading: "Wood choice",
        body: [
          "Both spindle and hearth should be dry, non-resinous, and of similar medium softness. Willow, poplar, cedar, basswood, sotol, and dry yucca are common choices. If a thumbnail dents the wood, it is often soft enough. The spindle should not be much harder than the hearth or it will polish rather than dust.",
        ],
      },
      {
        heading: "Bow drill",
        steps: [
          "Cut a hearth board about 2 cm thick. Carve a shallow starter hole near the edge.",
          "Cut a spindle about 20–25 cm long and 1.5–2 cm thick, slightly pointed on the hearth end and more rounded on the handhold end.",
          "Make a bow from a slightly curved stick and cord, with the cord tight enough to grip the spindle once wrapped.",
          "Place tinder under a notch. Hold the spindle with a socket in the other hand, foot on the hearth.",
          "Bow until smoke appears, then cut a V notch from the edge to the centre of the burned hole, about one-eighth of the circle.",
          "Bow again with increasing speed until a dark pile of dust fills the notch and continues to smoke after you stop.",
          "Lift the hearth, tap the coal onto dry bark, fold tinder around it, and blow gently until it flames.",
          "Transfer the flame to a prepared tinder bundle and then to the fire lay.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "If the dust is pale and coarse, the wood is too wet or the pressure is wrong. Dark brown or black dust that clumps is what you want.",
          },
        ],
      },
      {
        heading: "Hand drill and fire plough",
        bullets: [
          "Hand drill: a long straight spindle spun between the palms down into a hearth. Works best with very dry, light woods and practice. Keep hands sliding back to the top without losing pressure.",
          "Fire plough: rub a hardwood shaft along a groove in a softwood hearth until dust collects at the end and forms a coal. It is simple but tiring.",
        ],
      },
    ],
  },
  {
    id: "ignition-methods",
    kind: "guide",
    domain: "fire",
    title: "Ferro Rod, Flint & Steel, Solar Ignition",
    summary:
      "Reliable spark methods and lens ignition, with tinder choices that actually catch.",
    severity: "routine",
    tags: ["ferro rod", "flint", "solar", "char cloth"],
    minutes: 6,
    related: ["fire-fundamentals", "friction-fire"],
    sections: [
      {
        heading: "Ferrocerium rod",
        steps: [
          "Scrape a pile of fine shavings from the rod onto the tinder first; the black dust lights easily.",
          "Hold the rod close to the tinder. Draw the spine of a knife or a sharp striker down the rod quickly, moving the rod backward so you do not smash the tinder pile.",
          "Char cloth, petroleum jelly cotton, and fine birch bark catch ferro sparks well.",
        ],
      },
      {
        heading: "Flint and steel",
        body: [
          "Traditional flint and high-carbon steel throw lower-temperature sparks than ferro rods. Catch them on char cloth, then transfer the glowing cloth into a tinder bundle and blow. Quartz and many hard stones can work if they throw sparks.",
        ],
      },
      {
        heading: "Solar ignition",
        bullets: [
          "A magnifying glass, Fresnel lens, or clear water bottle can focus sun onto dark tinder.",
          "Char cloth, dark fungus, or very fine dry punk takes a lens better than pale grass.",
          "Hold the focal point steady until smoke and a glow appear, then blow into flame.",
          "Solar methods fail under cloud and at night. Carry a backup.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Never look through a lens at the sun. Keep focused beams off skin, clothing, and dry forest litter you do not intend to burn.",
          },
        ],
      },
    ],
  },
  {
    id: "fire-lays",
    kind: "guide",
    domain: "fire",
    title: "Fire Lays: Dakota, Teepee, Log Cabin, Star, Swedish Torch, Long Fire",
    summary:
      "When to use each fire lay for boiling, warmth, stealth, wet wood, or all-night burn.",
    severity: "routine",
    tags: ["dakota fire hole", "teepee", "log cabin", "swedish torch", "long fire"],
    minutes: 8,
    related: ["fire-fundamentals", "fire-safety", "ember-transport"],
    sections: [
      {
        heading: "Choose the lay",
        table: {
          headers: ["Lay", "Best use", "Key point"],
          rows: [
            ["Teepee", "Fast boil, quick heat", "Easy to light, burns fast"],
            ["Log cabin", "Stable cooking fire, coal bed", "Stack with air gaps"],
            ["Dakota fire hole", "Wind, concealment, fuel economy", "Needs dry soil and a vent tunnel"],
            ["Star fire", "Slow burn, low fuel", "Feed log ends inward"],
            ["Swedish torch", "Single upright log, cooking", "Split the log, leave the base intact"],
            ["Long fire", "Body warmth along a shelter", "Two parallel logs, fire between"],
          ],
        },
      },
      {
        heading: "Dakota fire hole",
        steps: [
          "Dig a fire chamber about 25–30 cm wide and 30 cm deep.",
          "Dig a second smaller hole upwind and connect it to the base of the first with a tunnel for air.",
          "Build the fire in the main chamber. The draft pulls air in and reduces smoke and flame height.",
          "Do not use in wet clay that collapses, or where underground roots or peat can carry fire.",
        ],
      },
      {
        heading: "Ember transport",
        steps: [
          "Carry a live coal in a bark cone, clam shell, or tin with punk wood or dry fungus.",
          "Keep it insulated with ash and dry material, and check it often.",
          "This is useful when matches are gone and relighting from scratch is hard.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "A carried ember can start a wildfire. Keep it enclosed and never leave it unattended.",
          },
        ],
      },
    ],
  },
  {
    id: "fire-safety",
    kind: "guide",
    domain: "fire",
    title: "Carbon Monoxide & Shelter Fire Safety",
    summary:
      "Prevent shelter fires, burns, and carbon monoxide poisoning from indoor combustion.",
    severity: "critical",
    tags: ["carbon monoxide", "fire safety", "shelter", "stove"],
    minutes: 6,
    related: ["urban-shelter", "fire-lays", "burns"],
    sections: [
      {
        heading: "Carbon monoxide",
        body: [
          "Carbon monoxide is colourless and odourless. Charcoal grills, generators, camp stoves, and vehicles produce it. It kills people who heat sealed rooms.",
        ],
        bullets: [
          "Never burn charcoal, run a generator, or idle a vehicle in a house, garage, tent, or closed shelter.",
          "Any indoor combustion needs real ventilation and a working flue. A cracked window is not enough for a charcoal grill.",
          "Symptoms: headache, dizziness, nausea, confusion, collapse. Several people ill at once in a heated room is a classic clue.",
          "Move victims to fresh air immediately and get emergency care. Do not re-enter until the source is off and the space is aired.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "After disasters, more people are often poisoned by indoor generators and grills than by the storm itself. Heat the person with insulation, not with unvented combustion.",
          },
        ],
      },
      {
        heading: "Campfire safety",
        bullets: [
          "Clear a circle to mineral soil. Keep fire small.",
          "Never leave a fire unattended. Drown, stir, and drown again until cold to the touch.",
          "Keep bedding and spare fuel away from sparks.",
          "In wildfire country, follow local bans. A survival fire is not worth starting a landscape fire.",
        ],
      },
    ],
  },
  {
    id: "site-selection",
    kind: "guide",
    domain: "shelter",
    title: "Shelter Site Selection",
    summary:
      "Avoid widowmakers, flash-flood channels, cold-air sinks, and wind funnels before you build.",
    severity: "high",
    tags: ["site selection", "widowmaker", "flash flood", "camp"],
    minutes: 6,
    related: ["debris-hut", "tarp-pitches", "rule-of-threes"],
    sections: [
      {
        heading: "Look up, look down, look around",
        bullets: [
          "Widowmakers: dead branches or leaning dead trees that can fall in wind. Do not sleep under them.",
          "Flash floods: dry washes, narrow canyons, and debris lines above the current water level. Camp above the high-water mark.",
          "Cold air sinks: valley bottoms and hollows collect cold night air. A bench a little upslope is often warmer.",
          "Wind: avoid ridge tops and gaps that funnel wind unless you need the ridge for signalling or insects.",
          "Water: close enough to fetch, far enough to stay dry and avoid contaminating the source. About 60 m is a common minimum from water for latrines and camps.",
          "Tide, avalanche paths, rockfall, and standing dead timber after fire are hard stop hazards.",
        ],
      },
      {
        heading: "Quick site checklist",
        checklist: [
          "No dead overhead hazards.",
          "Ground drains and is not in a wash.",
          "Shelter orientation puts the back to prevailing wind.",
          "Fuel and water are reachable before dark.",
          "Exit routes exist if weather or flood changes.",
          "Sleeping area is insulated from the ground.",
        ],
      },
    ],
  },
  {
    id: "debris-hut",
    kind: "guide",
    domain: "shelter",
    title: "Debris Hut, Lean-To & A-Frame",
    summary:
      "Build a debris hut sized to your body, plus lean-to and A-frame options for different materials.",
    severity: "high",
    tags: ["debris hut", "lean-to", "a-frame", "shelter"],
    minutes: 9,
    related: ["site-selection", "ground-insulation", "tarp-pitches"],
    sections: [
      {
        heading: "Debris hut",
        body: [
          "A debris hut is a small insulated cocoon. Size is critical: if it is large, your body cannot warm it.",
        ],
        steps: [
          "Find a ridgepole longer than your body by about 30–60 cm. Rest one end on a stump or tripod at about hip to chest height, the other on the ground.",
          "Lay rib sticks along both sides, close enough to hold debris.",
          "Pile leaves, grass, and ferns over the ribs to a thickness of at least 60–90 cm. More is better in cold.",
          "Fill the inside with dry leaves for bedding, leaving just enough room to crawl in.",
          "Make a door plug of debris in a bag or basket of sticks.",
          "Test the entrance so rain sheds off the ridge, not into the opening.",
        ],
        diagram: "debris-hut",
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "If you can sit up easily inside, the hut is too big. You should be able to turn over and little more.",
          },
        ],
      },
      {
        heading: "Lean-to and A-frame",
        bullets: [
          "Lean-to: a ridgepole between two trees or supports, ribs leaned on one side, debris or boughs thick on top. Add a fire reflector only if the shelter opening and wind make it safe.",
          "A-frame: ridgepole with ribs on both sides. Better weather protection than an open lean-to, less insulation than a packed debris hut unless heavily thatched.",
          "Bough beds belong under you, not only over you. Ground cold steals heat faster than still air.",
        ],
      },
    ],
  },
  {
    id: "snow-shelters",
    kind: "guide",
    domain: "shelter",
    title: "Snow Cave & Quinzhee",
    summary:
      "Build snow shelters with ventilation, a cold sink, and collapse awareness.",
    severity: "high",
    tags: ["snow cave", "quinzhee", "quinzee", "winter"],
    minutes: 8,
    related: ["hypothermia-frostbite", "site-selection", "clothing-layering"],
    sections: [
      {
        heading: "Snow cave",
        steps: [
          "Choose a deep, stable drift, not an avalanche slope. Probe depth.",
          "Dig an entrance tunnel slightly uphill into the sleeping chamber so cold air drains out.",
          "Excavate a sleeping bench higher than the entrance floor. Dome the ceiling so melt drips run to the walls.",
          "Poke a ventilation hole through the roof with a stick and keep it open. Mark it outside.",
          "Smooth the ceiling to reduce drips. Insulate the bench with boughs or a pad.",
          "Keep a digging tool inside in case the entrance drifts shut.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "A sealed snow shelter can suffocate occupants. Keep a vent open and watch for drowsiness, headache, or a flame that burns poorly.",
          },
        ],
      },
      {
        heading: "Quinzhee",
        steps: [
          "Pile snow into a mound large enough for the occupants and let it sinter for 1–2 hours, longer in very cold dry snow.",
          "Insert guide sticks about 30 cm long all over the mound so you know wall thickness while digging.",
          "Dig an entrance and hollow the inside until you reach the guide sticks.",
          "Create a raised sleeping platform, roof vent, and cold-sink entrance.",
          "Do not stand on the roof. Smooth interior walls.",
        ],
      },
    ],
  },
  {
    id: "tarp-pitches",
    kind: "guide",
    domain: "shelter",
    title: "Tarp Pitches & Desert Shade",
    summary:
      "A-frame, lean-to, plough point, and shade pitches that shed British rain and wind.",
    severity: "routine",
    tags: ["tarp", "plough point", "desert shade", "ridgeline"],
    minutes: 7,
    related: ["site-selection", "knots-guide", "debris-hut"],
    sections: [
      {
        heading: "Core pitches",
        bullets: [
          "Ridgeline A-frame: line between two trees, tarp over it, sides staked. Good rain shed. Close one end to the wind.",
          "Lean-to: one edge high, one edge staked low. Fast, open, best with a fire or good weather.",
          "Plough point / diamond: one high corner, opposite corner staked, sides pulled out. Fast one-person rain cover.",
          "In wind, pitch low, stake every point, and put the closed end into the wind.",
        ],
        diagram: "tarp-aframe",
      },
      {
        heading: "Ridgeline",
        body: [
          "A taut ridgeline between two anchors carries the tarp. Keep the line above head height and tension it with a taut-line hitch or trucker’s hitch.",
        ],
        diagram: "ridge-line",
      },
      {
        heading: "Desert shade",
        body: [
          "In a UK heatwave, shade is the shelter. Pitch a tarp or cloth with an air gap above you so heat does not radiate directly onto your body. A double roof is better than a single dark sheet. Stay off hot ground with insulation. Do not seal yourself into a sunlit vehicle.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "A closed vehicle in sun can become lethal quickly. If stranded, create shade outside or ventilate heavily and stay with the vehicle only if it is the best signal and the heat can be managed.",
          },
        ],
      },
    ],
  },
  {
    id: "urban-shelter",
    kind: "guide",
    domain: "shelter",
    title: "Urban Shelter-in-Place & Room Sealing",
    summary:
      "When to stay inside, how to choose a room, and how to seal for chemical plume versus ventilate for heat and carbon monoxide.",
    severity: "high",
    tags: ["shelter in place", "sealing", "urban", "cbrn"],
    minutes: 7,
    related: ["urban-crisis", "nuclear-fallout", "fire-safety"],
    sections: [
      {
        heading: "Stay or go",
        bullets: [
          "Shelter in place for short chemical plumes, severe weather, civil danger outside, or official stay-inside orders.",
          "Leave if the building is burning, flooding, structurally unsafe, or filling with smoke.",
          "For fallout, mass matters more than tape. For a chemical plume, reducing air exchange matters more.",
        ],
      },
      {
        heading: "Room sealing for a short plume",
        steps: [
          "Choose an interior room with few windows. Bring water, radio, phone battery, and a toilet bucket.",
          "Close windows, vents, and fireplace dampers. Turn off fans and HVAC if the hazard is outdoor air.",
          "Seal gaps with plastic and tape if you have them. A wet towel at the door base helps.",
          "Stay until the plume passes or officials say to ventilate. Then air the building thoroughly.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not seal a room and then burn charcoal or run a generator. Sealing is for outdoor airborne hazards, not for trapping combustion gases.",
          },
        ],
      },
    ],
  },
  {
    id: "ground-insulation",
    kind: "guide",
    domain: "shelter",
    title: "Ground Insulation, Bedding & Clothing Layers",
    summary:
      "Stop conductive heat loss into the ground and dress in layers that manage sweat and wind.",
    severity: "high",
    tags: ["insulation", "layers", "bedding", "hypothermia"],
    minutes: 6,
    related: ["debris-hut", "hypothermia-frostbite", "clothing-layering"],
    sections: [
      {
        heading: "Ground first",
        body: [
          "The ground conducts heat away faster than still air. A thick debris bed, boughs, dry grass, or a sleeping pad under the body matters more than an extra blanket on top.",
        ],
        bullets: [
          "Aim for at least 10–15 cm of compressed dry insulation under you in cold weather.",
          "Keep bedding off wet soil. A raised platform or thick browse bed helps.",
          "A vapour barrier or emergency blanket outside insulation can cut wind, but manage condensation.",
        ],
      },
      {
        heading: "Layering",
        bullets: [
          "Base layer moves sweat off skin. Avoid wet cotton next to skin in cold.",
          "Mid layer traps air: wool or synthetic fleece.",
          "Outer layer blocks wind and rain.",
          "Add or remove layers before you sweat heavily. Wet insulation fails.",
          "Cover head, neck, and hands. Change wet socks early.",
        ],
      },
    ],
  },
  {
    id: "clothing-layering",
    kind: "guide",
    domain: "shelter",
    title: "Clothing Layering in Cold and Heat",
    summary:
      "Practical dress rules for British cold, wet, wind, and summer sun.",
    severity: "routine",
    tags: ["clothing", "layers", "cotton", "desert dress"],
    minutes: 5,
    related: ["ground-insulation", "heat-illness", "hypothermia-frostbite"],
    sections: [
      {
        heading: "Cold and wet",
        bullets: [
          "Cotton loses insulation when wet. Wool and synthetics retain more warmth.",
          "Vent during exertion, insulate during rest.",
          "Keep a dry sleep layer separate from day clothes.",
        ],
      },
      {
        heading: "Heat",
        bullets: [
          "Loose, light-coloured, covering clothing reduces sun load and slows sweat evaporation loss in very dry heat.",
          "Cover the neck. Use shade at midday.",
          "Wet clothing can cool by evaporation, but in humid heat evaporation fails and heat illness risk rises.",
        ],
      },
    ],
  },
];
