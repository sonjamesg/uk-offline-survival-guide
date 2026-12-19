import type { Article } from "./types";

export const playbooks: Article[] = [
  {
    id: "grid-down",
    kind: "playbook",
    domain: "playbooks",
    title: "Extended Grid-Down / Blackout",
    summary:
      "A timed playbook from the first hour through two weeks and into long-term outage: water, heat, food, sanitation, information, and security.",
    severity: "critical",
    tags: ["blackout", "grid down", "72 hour", "power outage"],
    minutes: 12,
    related: ["urban-crisis", "water-storage", "fire-safety", "home-stockpile"],
    sections: [
      {
        heading: "First hour",
        steps: [
          "Check people first: injuries, medical devices, and anyone who needs heat, cooling, or refrigerated medicine.",
          "Confirm the outage scope. If only your building is dark, check breakers and neighbours. If the street is dark, treat it as a grid event.",
          "Kill unnecessary loads so a later restoration does not surge damaged appliances. Unplug sensitive electronics.",
          "Open the fridge as little as possible. A closed fridge keeps food cold for about 4 hours; a full freezer about 48 hours if unopened.",
          "Fill bathtubs and containers while municipal pressure remains, if the water system may fail next.",
          "Set a rally rule: who is where, and when to check in.",
        ],
      },
      {
        heading: "First 24 hours",
        bullets: [
          "Light with torches and lanterns, not candles if children or pets make fire likely. If you use candles, never leave them.",
          "Heat or cool one room. Insulate windows. In heat, go to the lowest cool room and limit exertion.",
          "Use stored water. Do not drink from water heaters until you have shut off power or gas and followed the drain procedure.",
          "Cook perishable food first. Keep a written inventory.",
          "Get information from a battery or wind-up radio. Rumour spreads faster than facts.",
          "Check on neighbours who may be isolated, without putting yourself at unnecessary risk.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Never run a generator, charcoal grill, or vehicle indoors or in a garage. Carbon monoxide deaths spike in blackouts.",
          },
        ],
      },
      {
        heading: "72 hours",
        bullets: [
          "Sanitation becomes urgent. If toilets fail, use a bucket toilet with liners and a carbon or sawdust cover, stored away from food.",
          "Wash hands before food and after toilet use.",
          "Ration phone battery. Use airplane mode and scheduled check-ins.",
          "Decide bug-in versus bug-out with the decision matrix, not with panic. Most urban households are safer staying put if the structure is sound and water remains.",
          "Secure doors at night. Keep outdoor lighting from advertising that you have fuel and batteries if the area is unstable.",
        ],
      },
      {
        heading: "Two weeks",
        bullets: [
          "Shift from stored food to a cooking and water routine you can sustain.",
          "Treat any questionable water. Rotate containers.",
          "Set a sleep and watch schedule if security is a concern.",
          "Barter only what you can spare. Information, labour, and skills are often more useful than dumping your last supplies.",
          "Watch for illness: diarrhoea, wound infection, heat or cold injury, and carbon monoxide symptoms.",
        ],
      },
      {
        heading: "Long-term",
        bullets: [
          "Water: rain catchment, treatment, and storage.",
          "Food: ration staples, then gardening and preservation.",
          "Power: small solar for lights and radio, not for fantasy whole-house loads.",
          "Community: shared watch, tool library, and care for vulnerable people.",
          "Records: keep a paper map, contacts, and medical list.",
        ],
      },
    ],
  },
  {
    id: "lost-temperate",
    kind: "playbook",
    domain: "playbooks",
    title: "Lost in Temperate Forest",
    summary:
      "Stop, shelter, water, and signal. Temperate forest survival is usually a rescue problem, not a foraging epic.",
    severity: "critical",
    tags: ["lost", "forest", "temperate", "signaling"],
    minutes: 8,
    related: ["signaling", "debris-hut", "finding-water", "map-compass"],
    sections: [
      {
        heading: "Immediate actions",
        steps: [
          "Stop as soon as you know you are lost. Sit, drink if you have water, and think.",
          "If you can retrace a known path safely before dark, do so. If not, stay put unless the site is dangerous.",
          "Make yourself findable: bright cloth, whistle, and a clearing if one is nearby.",
          "Build shelter and ground insulation before dark. Wet and cold are the main killers.",
          "Treat water. Eat only known foods.",
        ],
      },
      {
        heading: "If you must move",
        bullets: [
          "Follow a handrail downhill only if it clearly leads to people, such as a maintained trail or a large river with known settlements. Rivers also lead to gorges and waterfalls.",
          "Leave markers and a note if you leave a vehicle or last-known point.",
          "Travel in daylight. Stop early enough to build shelter.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "A whistle carries farther than a shout and costs less energy. Three blasts is the distress pattern.",
          },
        ],
      },
    ],
  },
  {
    id: "lost-alpine",
    kind: "playbook",
    domain: "playbooks",
    title: "Lost in Alpine or Snow Country",
    summary:
      "Cold injury, avalanche terrain, whiteout navigation, and snow shelter priorities.",
    severity: "critical",
    tags: ["alpine", "snow", "whiteout", "avalanche"],
    minutes: 8,
    related: ["snow-shelters", "hypothermia-frostbite", "natural-navigation"],
    sections: [
      {
        heading: "Priorities",
        steps: [
          "Get out of wind immediately. Wind multiplies heat loss.",
          "If visibility collapses, stop. Whiteout travel causes falls and circular routes.",
          "Insulate from snow. Build a snow shelter or trench if you have no tent.",
          "Keep a vent open in any snow shelter.",
          "Melt snow for water. Eating snow wastes heat.",
          "Watch fingers, toes, nose, and ears. Rewarm early frostnip.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not cross avalanche terrain to take a shortcut while lost. If someone is buried, rescue is a race measured in minutes; call for help and search only if you can do so without a second burial.",
          },
        ],
      },
    ],
  },
  {
    id: "lost-desert",
    kind: "playbook",
    domain: "playbooks",
    title: "Lost in the Desert",
    summary:
      "Shade, water discipline, night travel, and why walking at noon is often the fatal choice.",
    severity: "critical",
    tags: ["desert", "heat", "water", "shade"],
    minutes: 8,
    related: ["heat-illness", "finding-water", "stranded-vehicle", "tarp-pitches"],
    sections: [
      {
        heading: "Day one",
        steps: [
          "Stop in shade or create shade. Stay with a vehicle if you have one; it is easier to find than a person.",
          "Rest in the heat of the day. Travel at dawn, dusk, or night if you must move and can navigate.",
          "Drink water on a schedule. Do not gulp the last litre and then march.",
          "Cover skin. Keep the head covered.",
          "Signal with mirror, bright cloth, and ground signals.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Do not drink urine, seawater, or radiator fluid. Do not rely on cactus pulp as a water plan.",
          },
        ],
      },
    ],
  },
  {
    id: "lost-jungle",
    kind: "playbook",
    domain: "playbooks",
    title: "Lost in Jungle",
    summary:
      "Heat, water abundance with contamination, insects, and slow travel under canopy.",
    severity: "high",
    tags: ["jungle", "tropics", "insects", "water"],
    minutes: 7,
    related: ["finding-water", "bites-stings-anaphylaxis", "sanitation"],
    sections: [
      {
        heading: "Jungle priorities",
        bullets: [
          "Water is often available and often unsafe. Treat it.",
          "Travel is slow. Follow ridges or streams only with a clear plan; streams can become cliffs.",
          "Build a raised bed. Ground moisture, ants, and snakes are constant.",
          "Dry feet and skin whenever possible. Infections start in small cuts.",
          "Use smoke and clothing to manage insects. Check for ticks and leeches.",
          "Signal in clearings or along rivers where aircraft can see you.",
        ],
      },
    ],
  },
  {
    id: "lost-coastal",
    kind: "playbook",
    domain: "playbooks",
    title: "Lost on Coast or Open Ocean",
    summary:
      "Stay with flotation, protect from sun and cold water, and signal. Do not drink seawater.",
    severity: "critical",
    tags: ["ocean", "coast", "raft", "hypothermia"],
    minutes: 8,
    related: ["finding-water", "signaling", "hypothermia-frostbite"],
    sections: [
      {
        heading: "Open water",
        steps: [
          "Get out of the water onto a raft, hull, or wreckage if you can. Cold water kills faster than thirst.",
          "Stay with the largest visible wreckage unless it is burning or sinking.",
          "Rig shade. Wet clothing can be used carefully, but keep a dry layer if you have one.",
          "Do not drink seawater or urine.",
          "Collect rain in any clean sheet or container. Use a solar still only as a supplement.",
          "Signal aircraft and ships with mirror, dye, light, and radio if available. Marine VHF Channel 16 is the distress channel.",
        ],
      },
      {
        heading: "Coastal landing",
        bullets: [
          "Land on the lee side if possible. Watch for rip currents and rocks.",
          "Move above the tide line before you rest.",
          "Fresh water is the next problem. Follow streams inland only after you are safe from surf.",
        ],
      },
    ],
  },
  {
    id: "earthquake",
    kind: "playbook",
    domain: "playbooks",
    title: "Earthquake",
    summary:
      "Drop, Cover, Hold On; then aftershock, fire, gas, and coastal tsunami checks.",
    severity: "critical",
    tags: ["earthquake", "aftershock", "tsunami"],
    minutes: 7,
    related: ["act-storm-quake", "tsunami", "grid-down"],
    sections: [
      {
        heading: "During shaking",
        bullets: [
          "Indoors: Drop, Cover, and Hold On. Stay away from glass.",
          "In bed: stay and cover your head.",
          "Outdoors: move to an open area away from buildings and wires.",
          "Driving: stop clear of bridges and overpasses.",
        ],
      },
      {
        heading: "After shaking",
        steps: [
          "Expect aftershocks. Check yourself, then others.",
          "If you smell gas, open windows, leave, and shut the supply only if safe and known.",
          "Use stairs, not lifts. Wear shoes against broken glass.",
          "If near the coast and shaking was strong or long, move to high ground.",
          "Use text messages rather than voice calls if networks are congested.",
          "Do not re-enter damaged buildings.",
        ],
      },
    ],
  },
  {
    id: "tsunami",
    kind: "playbook",
    domain: "playbooks",
    title: "Tsunami",
    summary:
      "Natural warnings, immediate high-ground evacuation, and why the first wave is not the last.",
    severity: "critical",
    tags: ["tsunami", "coast", "evacuation"],
    minutes: 5,
    related: ["act-storm-quake", "earthquake"],
    sections: [
      {
        heading: "Act on natural warnings",
        steps: [
          "Strong or long coastal shaking, sudden sea withdrawal, or a roar from the ocean means move now.",
          "Go inland or uphill on foot if roads are jammed. Take people, not possessions.",
          "If high ground is unreachable, a tall reinforced concrete building may be a last resort for vertical evacuation.",
          "Stay away for hours. Later waves can be larger.",
          "Do not return to the shore to look.",
        ],
      },
    ],
  },
  {
    id: "wildfire",
    kind: "playbook",
    domain: "playbooks",
    title: "Wildfire",
    summary:
      "Evacuate early, prepare the house if ordered to leave, and know last-resort survival actions.",
    severity: "critical",
    tags: ["wildfire", "evacuation", "smoke"],
    minutes: 7,
    related: ["act-storm-quake", "burns", "grid-down"],
    sections: [
      {
        heading: "Evacuate early",
        steps: [
          "Leave when told, or earlier if you see fire or heavy smoke and your route is still open.",
          "Take go-bags, medicines, documents, and pets. Close windows and doors. Leave lights on so the house is visible in smoke.",
          "Drive with headlights on. Do not drive through flames.",
          "If trapped, call emergency services, shelter in a cleared area or a building that is not fully involved, and stay low if smoke is thick.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not wait to see flames at the fence. Embers and road closures move faster than most people pack.",
          },
        ],
      },
      {
        heading: "Smoke",
        bullets: [
          "N95 or better masks reduce particle exposure. Cloth masks help little against wildfire smoke.",
          "Keep indoor air as clean as possible. Avoid outdoor exertion.",
        ],
      },
    ],
  },
  {
    id: "flood",
    kind: "playbook",
    domain: "playbooks",
    title: "Flood",
    summary:
      "Move to higher ground, never drive through floodwater, and treat floodwater as contaminated.",
    severity: "critical",
    tags: ["flood", "flash flood", "evacuation"],
    minutes: 6,
    related: ["act-storm-quake", "sanitation", "finding-water"],
    sections: [
      {
        heading: "Actions",
        steps: [
          "Move to higher ground immediately if water is rising. Do not wait in a basement.",
          "Do not walk, swim, or drive through moving water. Turn Around, Don't Drown.",
          "If trapped in a building, go to the highest level. Get onto the roof only if the water is still rising inside and you can signal; attics without escape can trap people.",
          "Avoid downed power lines and floodwater that may be electrified.",
          "After the flood, discard food touched by floodwater. Treat drinking water. Wear boots and gloves during cleanup.",
        ],
      },
    ],
  },
  {
    id: "hurricane-tornado",
    kind: "playbook",
    domain: "playbooks",
    title: "Hurricane & Tornado",
    summary:
      "Different shelters for wind events: evacuate storm surge, hide from tornadoes in an interior room.",
    severity: "critical",
    tags: ["hurricane", "tornado", "storm surge", "wind"],
    minutes: 7,
    related: ["act-storm-quake", "flood", "grid-down"],
    sections: [
      {
        heading: "Tornado",
        bullets: [
          "Go to a basement or interior room on the lowest floor. Cover head and neck.",
          "Mobile homes are not safe. Go to a designated shelter or sturdy building.",
          "Do not shelter under a highway overpass.",
          "After the storm, watch for gas leaks, downed lines, and damaged structures.",
        ],
      },
      {
        heading: "Hurricane",
        bullets: [
          "Storm surge and flooding kill more people than wind. Evacuate surge zones when ordered.",
          "If staying in a safe inland structure, shelter in an interior room away from windows during the eyewall.",
          "The eye is a lull, not the end. The wind returns from the opposite direction.",
          "Prepare water, food, medicines, and documents before the storm. Fill the bath for washing water.",
        ],
      },
    ],
  },
  {
    id: "blizzard",
    kind: "playbook",
    domain: "playbooks",
    title: "Blizzard & Ice Storm",
    summary:
      "Stay put, heat one room safely, and treat vehicles as shelters only with exhaust and ventilation discipline.",
    severity: "critical",
    tags: ["blizzard", "ice storm", "winter", "vehicle"],
    minutes: 7,
    related: ["stranded-vehicle", "hypothermia-frostbite", "fire-safety"],
    sections: [
      {
        heading: "At home",
        bullets: [
          "Stay indoors. Close off unused rooms and heat one room.",
          "Dress in layers. Eat and drink; the body needs fuel to make heat.",
          "Watch roof snow load and ice on trees and lines.",
          "Clear exhaust vents if you use a furnace. Never heat with a charcoal grill indoors.",
        ],
      },
      {
        heading: "On the road",
        bullets: [
          "Stay with the vehicle unless a building is clearly visible and close.",
          "Run the engine sparingly for heat, about 10 minutes per hour, with the exhaust pipe clear of snow and a window slightly open.",
          "Tie a bright cloth to the antenna. Keep the dome light available at night.",
          "Move arms and legs. Do not eat snow without melting it.",
        ],
      },
    ],
  },
  {
    id: "heatwave",
    kind: "playbook",
    domain: "playbooks",
    title: "Extreme Heatwave",
    summary:
      "Protect people who cannot cool themselves, drink on schedule, and recognise heatstroke.",
    severity: "high",
    tags: ["heatwave", "heatstroke", "cooling"],
    minutes: 6,
    related: ["heat-illness", "act-cold-heat", "water-storage"],
    sections: [
      {
        heading: "Household actions",
        bullets: [
          "Check on older people, infants, and anyone living alone.",
          "Stay in the coolest room. Close curtains on sunlit windows. Open windows only when outside air is cooler.",
          "Drink water regularly. Limit alcohol.",
          "Shift work to cooler hours.",
          "Never leave people or pets in parked vehicles.",
          "If someone is confused and hot, cool them and get emergency help.",
        ],
      },
    ],
  },
  {
    id: "urban-crisis",
    kind: "playbook",
    domain: "playbooks",
    title: "Urban Crisis & Civil Unrest",
    summary:
      "Bug-in versus bug-out, urban water, home hardening, and situational awareness without panic.",
    severity: "high",
    tags: ["urban", "bug out", "bug in", "civil unrest"],
    minutes: 10,
    related: ["grid-down", "finding-water", "urban-shelter", "get-home-bag"],
    sections: [
      {
        heading: "Bug-in vs bug-out",
        table: {
          headers: ["Stay (bug-in)", "Leave (bug-out)"],
          rows: [
            ["Building is sound and hazards are outside", "Fire, flood, structural damage, or official evacuation"],
            ["Water and food can be managed at home", "Home cannot be secured or supplied"],
            ["Roads are dangerous or jammed", "A known safer destination and a clear route exist"],
            ["You have dependants who travel poorly", "Remaining is more dangerous than moving"],
          ],
        },
        body: [
          "Most people overestimate how easy evacuation is. Leaving without a destination, fuel, water, and a route plan turns a household problem into a roadside problem.",
        ],
      },
      {
        heading: "Urban water",
        bullets: [
          "Water heater, pipes, and sealed bottled water first.",
          "Treat any water of unknown quality.",
          "Pool and floodwater are not drinking water.",
        ],
      },
      {
        heading: "Awareness and home",
        bullets: [
          "Avoid crowds, rumours, and confrontation. Move away from trouble early.",
          "Keep lights low at night if the area is unstable. Do not display supplies.",
          "Lock doors, know exits, and keep a get-home bag at work and in the vehicle.",
          "Agree a family meeting point outside the immediate neighbourhood.",
          "Help neighbours if it is safe. Isolation is also a risk.",
        ],
      },
    ],
  },
  {
    id: "nuclear-fallout",
    kind: "playbook",
    domain: "playbooks",
    title: "Nuclear / Radiological Fallout & CBRN",
    summary:
      "Shelter, time, distance, shielding, decontamination, and potassium iodide limits.",
    severity: "critical",
    tags: ["nuclear", "fallout", "cbrn", "potassium iodide", "7-10"],
    minutes: 11,
    related: ["act-fallout", "cbrn-basics", "water-storage"],
    sections: [
      {
        heading: "Fallout sequence",
        steps: [
          "After a detonation, get inside the heaviest nearby building immediately.",
          "Go to the centre or basement. Put mass between you and the roof and outside walls.",
          "Stay sheltered. The 7-10 rule describes how quickly fallout intensity falls.",
          "If you were outside, remove outer clothing, bag it, and wash skin and hair.",
          "Drink stored covered water. Do not drink uncovered rainwater or open water that collected fallout dust until authorities say it is safe, if that information exists. Distillation is the field method that can separate many contaminants.",
          "Listen for official instructions on a battery radio.",
        ],
      },
      {
        heading: "Protection factors",
        body: [
          "A brick house may offer a modest protection factor. A basement corner can be much better. An expedient shelter adds packed earth, concrete, or other mass. Light vehicles and wood sheds are poor fallout shelters.",
        ],
      },
      {
        heading: "Kearny fallout meter principle",
        body: [
          "Cresson Kearny described an expedient electroscope made from a can, foil leaves, and a charging wire. When charged, the leaves separate; ionising radiation slowly discharges them. The rate of leaf fall indicates relative radiation intensity. This app does not replace a calibrated meter. If you build any expedient instrument, treat it as a rough comparative tool only, keep it dry, and do not leave shelter just to take a reading in the first hours.",
        ],
        callouts: [
          {
            kind: "note",
            title: "NOTE",
            text: "Nuclear War Survival Skills is a copyrighted work and is not reproduced in the library. The principles summarised here are general public preparedness concepts: shelter, time, distance, and shielding.",
          },
        ],
      },
      {
        heading: "Potassium iodide",
        bullets: [
          "KI protects only the thyroid, and only against radioactive iodine. It does not protect against other radiation or other fallout hazards.",
          "Take it only if public-health authorities advise it, and only in the recommended dose for age.",
          "Typical FDA-style doses used in public guidance: adults 130 mg; children 3–18 years 65 mg; infants 1 month to 3 years 32 mg; newborns under 1 month 16 mg. Follow current official instructions if they differ.",
          "People with iodine sensitivity or certain thyroid conditions need medical advice.",
          "Shelter remains the primary protection.",
        ],
      },
    ],
  },
  {
    id: "cbrn-basics",
    kind: "guide",
    domain: "playbooks",
    title: "CBRN Basics",
    summary:
      "Chemical, biological, radiological, and nuclear hazards: time, distance, shielding, and decontamination.",
    severity: "critical",
    tags: ["cbrn", "chemical", "biological", "decontamination"],
    minutes: 7,
    related: ["nuclear-fallout", "pandemic", "urban-shelter"],
    sections: [
      {
        heading: "Common actions",
        bullets: [
          "Get away from the source if it is safe to do so. Upwind and uphill are often better for chemical plumes; follow official direction if given.",
          "Get inside or stay inside depending on the hazard. Seal for a short chemical plume; shield for fallout.",
          "Remove outer clothing to shed a large fraction of contamination.",
          "Wash skin with soap and water. Do not use bleach on skin.",
          "Cover nose and mouth with a cloth only as a partial measure. A proper respirator is better if available.",
        ],
      },
    ],
  },
  {
    id: "pandemic",
    kind: "playbook",
    domain: "playbooks",
    title: "Pandemic, Outbreak & Quarantine",
    summary:
      "Reduce transmission, care for the sick at home, and keep water, food, and medicines flowing.",
    severity: "high",
    tags: ["pandemic", "quarantine", "infection control", "outbreak"],
    minutes: 8,
    related: ["sanitation", "ors-recipe", "grid-down"],
    sections: [
      {
        heading: "Household infection control",
        steps: [
          "Separate the sick person in one room if possible. One caregiver is better than many.",
          "Ventilate. Wash hands. Clean high-touch surfaces.",
          "Use masks according to the disease route and current public-health advice. Respirators protect the wearer better than loose cloth.",
          "Keep a sick-room kit: thermometer, ORS, tissues, waste bags, and medicines.",
          "Watch for danger signs: trouble breathing, confusion, persistent chest pain, dehydration, bluish lips.",
        ],
      },
      {
        heading: "Quarantine logistics",
        bullets: [
          "Store extra staples, medicines, and hygiene supplies before illness peaks.",
          "Arrange check-ins with neighbours by phone or doorstep, without close contact.",
          "Do not share cups, towels, or bedding.",
          "Dispose of waste carefully. Wash hands after handling it.",
        ],
      },
    ],
  },
  {
    id: "stranded-vehicle",
    kind: "playbook",
    domain: "playbooks",
    title: "Stranded Vehicle: Blizzard, Desert, Submersion",
    summary:
      "Stay with the vehicle in most remote breakdowns, manage heat and cold, and escape a sinking vehicle immediately.",
    severity: "critical",
    tags: ["vehicle", "blizzard", "desert", "submerged car"],
    minutes: 8,
    related: ["blizzard", "lost-desert", "signaling"],
    sections: [
      {
        heading: "Remote breakdown",
        bullets: [
          "Stay with the vehicle unless help is visible and close. Vehicles are easier to find.",
          "Call or signal. Raise the bonnet or tie a bright cloth if that is safe.",
          "Ration water. In desert heat, shade and rest matter more than walking at noon.",
          "In snow, keep the exhaust clear and crack a window if running the engine.",
        ],
      },
      {
        heading: "Submerged vehicle",
        steps: [
          "Act immediately. Unbuckle seatbelts. Open windows before water pressure makes doors impossible. Electric windows may fail; a window tool helps.",
          "If windows will not open, wait until the cabin fills and pressure equalises, then open a door. This is a last resort and requires holding breath.",
          "Get children out first if you can do so quickly, oldest to youngest or according to who can escape, then follow.",
          "Surface and get to shore or onto the vehicle if it is still floating.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not wait for the car to settle before trying the windows. Seconds matter. Keep a window-breaking tool within driver reach.",
          },
        ],
      },
    ],
  },
];
