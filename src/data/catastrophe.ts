import type { Article } from "./types";

export const catastropheGuides: Article[] = [
  {
    id: "fallout-decontamination",
    kind: "guide",
    domain: "scenarios",
    title: "Fallout Shelter, Decay & Decontamination",
    summary:
      "Shelter in place after fallout, use the 7-10 rule, build mass between you and the dust, and wash with soap and water. Potassium iodide only if the authorities say so.",
    severity: "critical",
    tags: ["fallout", "nuclear", "7-10", "decontamination", "potassium iodide", "shelter", "radiation"],
    minutes: 11,
    related: ["act-fallout", "nuclear-fallout", "cbrn-basics", "chemical-plume-shelter", "bug-in-bug-out"],
    sections: [
      {
        heading: "Get shielded, then stay shielded",
        body: [
          "Fallout is dust and grit that falls after a nuclear detonation. The danger is highest in the first hours and the first two days. A poor shelter entered at once beats a better shelter reached after an hour outside.",
          "Follow official instructions on a battery or wind-up radio. This guide matches the Act Now fallout protocol: shelter, mass, time, and washing.",
        ],
        diagram: "fallout-room",
        steps: [
          "Go inside the heaviest building you can reach. Put as much mass as possible between you and the roof and the outside walls: a basement, or the centre of a middle floor in a large concrete or masonry building.",
          "Stay away from windows and the roof. Fallout on the roof and the ground outside is the source.",
          "Bring water, a radio, food, and sanitation bags before the dust arrives if you can do it in minutes. Do not go back out for comfort items once fallout is falling.",
          "Stay sheltered for at least 48 to 72 hours unless the authorities tell you to evacuate. Leaving early is how people take the highest dose.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not look at a fireball. If you see a flash, drop flat until the blast passes, then get inside. Do not assume the danger is over because the noise has stopped.",
          },
        ],
      },
      {
        heading: "The 7-10 rule",
        body: [
          "Fallout radiation falls quickly. For every sevenfold increase in time after the explosion, the dose rate falls by about ten. If the rate at one hour is the reference, about 10 percent remains at 7 hours, about 1 percent at 49 hours, and about 0.1 percent at two weeks.",
          "The rule is a planning guide, not a personal meter. Local wind, rain, and distance change the dose. Official advice overrides the table.",
        ],
        table: {
          headers: ["Time after detonation", "Approximate dose rate left"],
          rows: [
            ["1 hour", "100% reference"],
            ["7 hours", "about 10%"],
            ["49 hours", "about 1%"],
            ["2 weeks", "about 0.1%"],
          ],
        },
      },
      {
        heading: "Inner-room mass",
        bullets: [
          "Choose the room with the most material between you and the outside: books, furniture, earth against a basement wall, and distance from the roof.",
          "Stack dense material on the floor above if you can do it without going near the roof dust, and only if the floor can take the weight.",
          "Seal obvious gaps after you are shielded. Sealing is secondary to mass and to getting inside quickly.",
          "Keep the shelter as small as practical so the group stays in the best-shielded space.",
        ],
      },
      {
        heading: "Dry and wet decontamination",
        steps: [
          "If you were outside after fallout arrived, take off outer clothing before entering the clean room. Bag it and leave it outside the shelter space.",
          "Dry decontamination: brush or wipe dust off skin, hair, and remaining clothes. Do not shake dust into the air.",
          "Wet decontamination: wash skin and hair with soap and water. Wash from the head down. Do not scrub until the skin is broken.",
          "Do not use hair conditioner. Conditioner can bind radioactive material to the hair.",
          "Blow the nose, wipe the eyelids, and wash the ears. Put on clean clothes from a covered store.",
          "Do not eat food that was uncovered outdoors after fallout. Sealed tins and covered stores are the safer food. Wipe containers before opening.",
        ],
      },
      {
        heading: "Potassium iodide",
        body: [
          "Potassium iodide, often called KI, can protect the thyroid from radioactive iodine if it is taken at the right time. It does not protect the rest of the body, and it does not replace shelter.",
          "Take it only if the UK or Irish authorities tell the public to take it, and only in the dose they state. Do not invent a dose from household iodine, seaweed, or antiseptic. Those are not potassium iodide tablets and can poison you.",
          "People with thyroid disease, iodine allergy, or who are pregnant need the official advice for their group. Keep any tablets you already hold with the medicines, not in a damp kitchen.",
        ],
      },
    ],
  },
  {
    id: "chemical-plume-shelter",
    kind: "guide",
    domain: "scenarios",
    title: "Chemical Spill or Toxic Smoke: Seal In",
    summary:
      "If a chemical plume or toxic smoke is outside, go in, go up or to an inner room as advised, shut the air, and wait for the all-clear.",
    severity: "critical",
    tags: ["chemical", "plume", "toxic smoke", "seal in", "cbrn", "shelter"],
    minutes: 8,
    related: ["cbrn-basics", "fallout-decontamination", "act-fallout", "bug-in-bug-out"],
    sections: [
      {
        heading: "Go in, stay in, tune in",
        steps: [
          "If you are told there is a chemical release or toxic smoke, go indoors at once. Bring people and pets in. Close the door.",
          "Turn off fans, extractors, air conditioning, and open flues if you can do it quickly. Close windows and doors.",
          "Go to an inner room, ideally upstairs for many chemical releases because some gases hug the ground. Follow the specific instruction if the authorities name a different action.",
          "Seal gaps with tape, plastic, or wet cloth only as a temporary measure. The aim is to slow the plume, not to live sealed for days.",
          "Listen to a battery radio or official alerts. Leave or unseal only when told it is safe, or if the building itself is on fire.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not drive into a visible plume to “get home faster”. If you are already in it, close the car vents, keep moving out of the cloud if that is the safer direction, and follow official routes.",
          },
        ],
      },
      {
        heading: "If smoke or chemical is already in the building",
        bullets: [
          "Get to fresh air if the indoor air is worse than the outside and no plume instruction says to stay in.",
          "A wet cloth over the nose is a poor filter. It is not a gas mask. Move away from the source.",
          "If someone is coughing, choking, or collapsing, get them to fresh air and call 999.",
          "Do not wash a chemical casualty with random solvents. Remove contaminated clothing, blot liquid, and use water if the chemical advice says water is safe. Some chemicals react with water.",
        ],
      },
      {
        heading: "After the all-clear",
        steps: [
          "Open windows and doors and air the building.",
          "Wash skin that may have been exposed.",
          "Do not eat garden food or uncovered water until official advice says the area is clear.",
          "Seek medical help for breathing difficulty, eye pain, or burns, even if they start late.",
        ],
      },
    ],
  },
  {
    id: "uk-flood-storm-surge",
    kind: "guide",
    domain: "scenarios",
    title: "UK & Ireland Floods and Coastal Storm Surge",
    summary:
      "Move people and medicine upstairs before the water rises, stay out of flood water, and treat a coastal surge as a life-threatening tide, not a photo opportunity.",
    severity: "critical",
    tags: ["flood", "storm surge", "coast", "sandbags", "evacuation", "ireland", "uk"],
    minutes: 9,
    related: ["flood", "act-storm-quake", "tsunami", "bug-in-bug-out", "uk-emergency-help"],
    sections: [
      {
        heading: "Before the water arrives",
        steps: [
          "Check the flood warning for your region: Floodline in England, SEPA in Scotland, Natural Resources Wales, and the Irish flood and weather warnings. The region switcher lists the local line.",
          "Move people, pets, medicines, documents, the family card, and drinking water upstairs or to higher ground.",
          "Turn off electricity at the consumer unit only if you can reach it dry and before water arrives. Do not wade to a fuse box.",
          "Move cars only if the route is still dry and the authorities have not told you to stay put.",
          "Sandbags or wrapped soil slow water at doors. They do not make a flooded street safe to stay in if the warning says evacuate.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not walk or drive through flood water. A shallow flow can knock an adult down, and a covered road can hide a missing drain or a lifted manhole. Six inches of moving water can take a person off their feet.",
          },
        ],
      },
      {
        heading: "Coastal storm surge",
        body: [
          "A surge is sea water driven inland by low pressure and wind, often on top of a high spring tide. It can flood streets that ordinary rain never reaches, from the east coast of England to Atlantic harbours in Ireland, Wales, and Scotland.",
        ],
        bullets: [
          "If a surge warning is issued, leave low coastal ground early. Do not wait to see the water.",
          "Stay off sea walls, promenades, and harbour edges. Waves arrive in sets, and the largest one is not the first.",
          "A spring tide plus a surge is the dangerous combination. The sun and tide estimator shows spring and neap tendency; it is not a tide table and not a warning service.",
          "After the surge, salt water ruins electrics, wells, and gardens. Do not drink well water until it has been declared safe.",
        ],
      },
      {
        heading: "If you are already cut off",
        steps: [
          "Go upstairs. Take a phone if it works, a torch, water, medicines, and warm clothes.",
          "Call 999 if life is in danger. Say how many people are there and whether anyone cannot climb stairs.",
          "Do not climb into a loft unless the water is still rising and the loft has a way out. People have been trapped in sealed lofts.",
          "Stay out of the water even to save belongings. Belongings can be replaced.",
        ],
      },
      {
        heading: "After the flood",
        bullets: [
          "Do not switch power on until the system is checked.",
          "Flood water carries sewage, fuel, and sharp debris. Wear boots and gloves. Wash any cut.",
          "Throw out food that flood water touched, including tins with damaged seams or heavy soil.",
          "Boil or treat drinking water until the supply is declared safe.",
          "Photograph damage only when it is safe. Then start drying the building so mould does not become the second disaster.",
        ],
      },
    ],
  },
  {
    id: "heatwave-drought-survival",
    kind: "guide",
    domain: "scenarios",
    title: "Prolonged Heatwave and Drought",
    summary:
      "Keep people cool, ration water without stopping drinking, protect babies and older people, and plan for a dry spell that lasts longer than a weekend.",
    severity: "high",
    tags: ["heatwave", "drought", "dehydration", "water ration", "cooling", "uk", "ireland"],
    minutes: 8,
    related: ["heatwave", "act-cold-heat", "water-storage", "bug-in-bug-out"],
    sections: [
      {
        heading: "Heat kills indoors in Britain and Ireland",
        body: [
          "A UK or Irish heatwave is dangerous because many homes hold heat and many people are unused to it. Older people, babies, outdoor workers, and anyone on certain medicines are at highest risk.",
          "Drink water regularly. Do not wait for thirst. Keep alcohol down; it dehydrates.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Hot, dry skin, confusion, collapse, or a person who stops sweating is heat stroke. Cool them and call 999. This is not ordinary tiredness.",
          },
        ],
      },
      {
        heading: "Cool the person and the room",
        bullets: [
          "Stay out of the sun from late morning to mid-afternoon. Close curtains on the sunny side.",
          "Open windows when the outside air is cooler than the inside, often at night. Close them when the outside air is hotter.",
          "Use a wet cloth on the neck, wrists, and forehead. A fan helps only while the air is not extremely hot and the person can still sweat.",
          "Wear loose, light clothing and a hat outdoors.",
          "Check on neighbours who live alone, twice a day in a severe heatwave.",
          "Never leave a child, a pet, or anyone who cannot get out in a parked car.",
        ],
      },
      {
        heading: "Drought water plan",
        steps: [
          "Store drinking water while the taps still run. Use the ration calculator for the household size and the number of days.",
          "Keep drinking water separate from washing water. In a drought, washing water can be reused for the toilet; drinking water cannot be guessed at.",
          "Boil or treat any water that is not from a trusted tap.",
          "Do not drink from a river that has shrunk to a warm, stagnant pool without treatment. Low water concentrates pollution.",
          "Shade water containers. Warm plastic and sunlight spoil stored water faster.",
          "If a standpipe or tanker arrives, queue with clean containers and do not waste the issue.",
        ],
      },
      {
        heading: "Food, animals, and fire",
        bullets: [
          "Eat lighter meals. A hot kitchen makes the house worse.",
          "Hens, rabbits, dogs, and cats need extra water and shade. Check them at midday.",
          "Dry grass and heath burn. Do not light a barbecue on parched ground, and do not drop glass or cigarettes.",
          "A drought that follows a heatwave is also a hygiene problem. Keep the toilet covered and wash hands even if water is short. Use the sanitation ration, not the drinking ration.",
        ],
      },
    ],
  },
  {
    id: "bug-in-bug-out",
    kind: "guide",
    domain: "scenarios",
    title: "Bug-In or Bug-Out: A Decision Framework",
    summary:
      "Stay when the house is safer than the road. Leave when the building, the water, the fire, or an official order makes staying the greater danger.",
    severity: "high",
    tags: ["bug in", "bug out", "evacuation", "decision", "rally point", "family plan"],
    minutes: 8,
    related: ["home-security-opsec", "uk-flood-storm-surge", "fallout-decontamination", "grid-down", "urban-crisis"],
    sections: [
      {
        heading: "The default is to stay",
        body: [
          "In most British and Irish emergencies the house holds water, shelter, tools, and neighbours. The road holds traffic, weather, and no certain bed. Bug in unless a clear reason says the house will fail.",
          "Print the family emergency card before you need it. A decision made at night is better if the rally point and the contacts are already written down.",
        ],
      },
      {
        heading: "Stay in if these are true",
        bullets: [
          "The building is structurally safe and not on fire.",
          "You have, or can still get, drinking water for the next days.",
          "The hazard outside is worse than the hazard inside: fallout, a chemical plume, a storm, or civil disorder on the route.",
          "Someone in the household cannot travel safely.",
          "Official advice is to shelter in place.",
        ],
      },
      {
        heading: "Leave if any of these are true",
        bullets: [
          "Fire, gas, structural damage, or rising flood or surge water makes the building unsurvivable.",
          "An official evacuation order covers your street.",
          "You cannot get drinking water and the outage will outlast the store.",
          "Violence is already at the door and staying is more dangerous than a planned move to a known safer place.",
          "A medical need cannot be met in the house and a route to care still exists.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Do not bug out into a fallout plume, a flood, or a storm because the house feels uncomfortable. Discomfort is not the same as danger. Leave early if you must leave, not after the road has failed.",
          },
        ],
      },
      {
        heading: "If you leave",
        steps: [
          "Take water, medicines, the family card, documents, warm layers, a torch, and a radio. Leave bulky comfort items.",
          "Lock the house if that is safe and quick. Tell a trusted neighbour if you can.",
          "Go to the agreed rally point, not to a vague “somewhere inland”.",
          "Use the printed card if phones are dead. The 3-3-3 check-in only works if everyone already knows the channel and the time.",
          "Turn back if the route is flooded, blocked, or more dangerous than the place you left, and you still have a choice.",
        ],
      },
      {
        heading: "Household decision",
        checklist: [
          "Who decides if the adults disagree.",
          "Where the rally point is, with a grid reference.",
          "Who collects children, pets, and the medicine bag.",
          "What stays behind because it cannot be carried.",
          "How the household checks in if phones fail.",
        ],
      },
    ],
  },
];
