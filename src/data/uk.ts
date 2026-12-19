import type { Article } from "./types";

export const ukGuides: Article[] = [
  {
    id: "uk-emergency-help",
    kind: "guide",
    domain: "navigation",
    title: "UK Emergency Numbers, Rescue & Warnings",
    summary:
      "Who to call in Britain, how mountain and coastal rescue is tasked, and which official warnings to trust when the grid is shaky.",
    severity: "critical",
    tags: ["999", "112", "mountain rescue", "coastguard", "rnli", "nhs 111", "met office", "floodline"],
    minutes: 8,
    related: ["offgrid-comms", "emergency-radio", "signaling", "flood"],
    sections: [
      {
        heading: "Call for help",
        bullets: [
          "Life-threatening emergency: call 999 or 112. 112 works on UK mobiles, including when roaming.",
          "Ask for Police, Fire, Ambulance, or Coastguard. For a missing or injured person on a hill, crag, or mountain, Police will task Mountain Rescue.",
          "At sea, on the coast, or if someone is cut off by the tide, ask for the Coastguard. The RNLI launches lifeboats when tasked.",
          "Urgent medical advice that is not immediately life-threatening: NHS 111, or 111 online when the network is up.",
          "If you cannot speak, use the emergencySMS service if you are registered, or make noise and signal rescuers. A whistle is three blasts, pause, repeat.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not delay a 999 call to finish a first-aid debate. Give location first: address, road, landmark, or OS grid reference.",
          },
        ],
      },
      {
        heading: "What to tell the operator",
        steps: [
          "Say which service you need and that this is an emergency.",
          "Give the exact location. In towns use the address and postcode. On hills give the OS grid reference, the path name, and the nearest summit, bothy, or car park.",
          "Say what happened, how many people are hurt, and whether anyone is missing.",
          "Give a callback number and stay near the casualty if it is safe.",
          "If you move, tell them. Mountain Rescue and Coastguard search from the last known point.",
        ],
      },
      {
        heading: "Official warnings",
        bullets: [
          "Met Office weather warnings: yellow, amber, and red. Red means danger to life and take action now.",
          "Environment Agency, Natural Resources Wales, and SEPA flood alerts and warnings. In England call Floodline on 0345 988 1188 when the phones work.",
          "BBC Radio 4 carries emergency broadcasts: 198 kHz long wave and local FM. In the Republic of Ireland, listen to RTÉ. Keep a battery or wind-up radio.",
          "In Scotland, urgent medical advice is NHS 24 on 111. In the Republic of Ireland, use HSE services. Northern Ireland uses 999 and local GP out-of-hours services.",
          "Local authority rest centres open in major floods and evacuations. Follow official evacuation advice.",
        ],
      },
      {
        heading: "Radio when phones fail",
        bullets: [
          "PMR446 is the UK licence-free short-range radio service. Agree a channel before you split up.",
          "Marine VHF Channel 16 (156.8 MHz) is the distress and calling channel. Use MAYDAY only for grave and imminent danger.",
          "Licensed amateur radio operators often support local resilience groups in prolonged outages.",
        ],
      },
    ],
  },
  {
    id: "os-grid-references",
    kind: "guide",
    domain: "navigation",
    title: "Ordnance Survey Grid References",
    summary:
      "Read and give 6-figure and 8-figure OS grid references, and use them with a compass on British maps.",
    severity: "high",
    tags: ["os map", "grid reference", "six figure", "eight figure", "national grid"],
    minutes: 8,
    related: ["map-compass", "uk-emergency-help", "lost-temperate"],
    sections: [
      {
        heading: "How the grid works",
        body: [
          "Ordnance Survey maps use the National Grid. Eastings run left to right; northings run bottom to top. Always read the easting first, then the northing: along the corridor, then up the stairs.",
        ],
        bullets: [
          "A 4-figure reference names a 1 km square, useful for a general area.",
          "A 6-figure reference names a 100 m square. This is the usual reference for rescue.",
          "An 8-figure reference names a 10 m square, useful for a casualty or a small feature.",
        ],
      },
      {
        heading: "Give a 6-figure reference",
        steps: [
          "Find the grid line to the left of the point and read its two-digit easting.",
          "Estimate how many tenths of the square the point lies to the right of that line. Add that third digit.",
          "Find the grid line below the point and read its two-digit northing.",
          "Estimate tenths upward and add that third digit.",
          "Prefix the two letters of the 100 km square if you are speaking to someone who may not have the same map sheet, for example NY 215 072.",
        ],
      },
      {
        heading: "UK magnetic variation",
        body: [
          "British maps are drawn to grid north. A compass points to magnetic north. The difference is printed on OS maps and changes slowly with place and year. In much of Britain the current variation is small and westerly, but you must use the figure on the map you are carrying, not a remembered number. Convert before you mix a map bearing and a compass bearing.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "If you call 999 from a hill, a 6-figure grid reference plus a described feature beats a vague 'somewhere on the ridge'.",
          },
        ],
      },
    ],
  },
  {
    id: "uk-terrain-hazards",
    kind: "guide",
    domain: "navigation",
    title: "UK Terrain: Moorland, Bogs, Highlands & Tides",
    summary:
      "The ground that injures and traps people in Britain: peat bog, clag, winter Highland weather, and fast coastal tides.",
    severity: "high",
    tags: ["moorland", "bog", "highlands", "tide", "cut off", "clag"],
    minutes: 8,
    related: ["lost-moorland", "lost-coastal", "hypothermia-frostbite", "os-grid-references"],
    sections: [
      {
        heading: "Moorland and bog",
        bullets: [
          "Open moor has few handrails. In mist, a compass bearing and pacing matter more than instinct.",
          "Peat hags, sinky bog, and flooded shake holes can swallow a boot or a leg. Probe doubtful ground and skirt the wettest moss.",
          "Streams in spate cut off retreat. Do not cross water above the knee unless you have a clear, safe exit.",
          "Cold-wet exposure at 5–10°C is the classic British killer. Wind and rain strip heat even when the air is not freezing.",
        ],
      },
      {
        heading: "Highlands and winter hills",
        bullets: [
          "Scottish winter hills can hold snow and ice when the glen is merely wet. Carry the kit for the top, not the car park.",
          "Whiteout on a plateau removes edges. Stop, rope up only if trained, and avoid cornices.",
          "Tell someone your route and return time. Mountain Rescue cannot start from a plan nobody knows.",
        ],
      },
      {
        heading: "Coast and tides",
        bullets: [
          "UK tidal ranges can be several metres. A beach that is wide at low water can vanish, and causeways cut off.",
          "Check tide times before foraging, coasteering, or walking under cliffs. Turn back early.",
          "If cut off, move to the highest safe refuge and call 999 for the Coastguard. Do not swim a flooding gut unless remaining is more dangerous and you have flotation.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Never forage on a rising tide under cliffs. The plants can wait; the sea will not.",
          },
        ],
      },
    ],
  },
  {
    id: "uk-home-water-heat",
    kind: "guide",
    domain: "water",
    title: "UK Home Water & Heat in a Winter Outage",
    summary:
      "Use loft tanks, combination boilers, stored water, and safe heating when British power or gas fails in winter.",
    severity: "high",
    tags: ["loft tank", "combi boiler", "grid down", "winter", "uk housing"],
    minutes: 8,
    related: ["water-storage", "grid-down", "fire-safety"],
    sections: [
      {
        heading: "Where household water still is",
        bullets: [
          "Many UK homes have a cold-water tank in the loft feeding the hot cylinder and sometimes the bathroom. That stored water is useful if mains pressure fails.",
          "A combination boiler has no large hot-water cylinder. When mains water stops, a combi usually stops too.",
          "The hot-water cylinder holds heated water. Let it cool before drinking, and treat it if the system may be contaminated.",
          "Fill baths, bottles, and pans while the taps still run. A typical bath holds well over 100 litres of washing water.",
          "Do not drink from radiators. Inhibitor chemicals make that water unsuitable.",
        ],
        diagram: "house-water",
      },
      {
        heading: "Getting water from a loft tank",
        steps: [
          "Turn off electricity to any immersion heater before working near the cylinder or tank.",
          "If the mains stopcock is off, loft water may still feed gravity taps. Use the cold tap that is fed from the tank, often a bathroom basin, not the kitchen mains tap.",
          "Keep the tank covered. Do not dip dirty containers into it.",
          "Treat stored water if it has stood open, or boil it if illness risk is high.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Lofts are cold, dark, and easy to fall through. Use a proper board across joists. Never stand on the ceiling plaster.",
          },
        ],
      },
      {
        heading: "Winter heat in UK housing",
        bullets: [
          "Heat one room. Close doors, block draughts, and insulate windows with curtains or plastic.",
          "Wear layers, hat, and dry socks. Eat; a cold person needs calories.",
          "Never use a barbecue, camping stove, or generator indoors or in a garage. Carbon monoxide kills in British blackouts every winter.",
          "If gas fails, do not improvise a gas fire. Use rated outdoor equipment outside, or no flame at all.",
          "Check on older neighbours. Cold homes cause hypothermia indoors at ordinary British winter temperatures.",
        ],
      },
    ],
  },
  {
    id: "ticks-lyme-adder",
    kind: "guide",
    domain: "medicine",
    title: "Ticks, Lyme Disease & the Adder",
    summary:
      "UK field care for tick bites, Lyme disease warning signs, and bites from the adder, Britain’s only venomous snake.",
    severity: "high",
    tags: ["tick", "lyme", "adder", "snakebite", "uk"],
    minutes: 7,
    related: ["bites-stings-anaphylaxis", "wound-care"],
    sections: [
      {
        heading: "Ticks",
        steps: [
          "After moorland, bracken, long grass, or deer woods, check hairline, armpits, groin, waistband, and behind knees.",
          "Remove a tick with fine tweezers or a tick tool. Grasp close to the skin and pull steadily upward. Do not burn it or cover it in petroleum jelly.",
          "Clean the bite. Keep the tick or a photo if practical.",
          "Watch for an expanding rash, often a ring, and for fever, headache, or fatigue in the following days and weeks. Seek NHS advice; Lyme disease is treatable, especially early.",
        ],
      },
      {
        heading: "Adder bite",
        bullets: [
          "The adder is the UK’s only venomous snake. It is shy, often found on heath, moor edge, and sunny banks. Most bites happen when a snake is trodden on or picked up.",
          "Move away. Keep the casualty still and calm. Remove rings and tight clothing from the bitten limb.",
          "Immobilise the limb and keep it at about heart level. Mark swelling with the time.",
          "Do not cut, suck, ice, or tourniquet the bite.",
          "Call 999. Even a bite that looks mild needs medical assessment. Photograph the snake only if you can do so without another bite.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Children, older people, and anyone with breathing difficulty, collapse, or rapidly spreading swelling need emergency care immediately.",
          },
        ],
      },
      {
        heading: "Other British bites",
        bullets: [
          "Grass snakes and slow-worms are not venomous. Still wash any bite.",
          "Wasps, bees, and hornets: watch for anaphylaxis and use adrenaline if prescribed.",
          "Dog and human bites need thorough irrigation and medical review.",
        ],
      },
    ],
  },
  {
    id: "uk-coastal-foraging",
    kind: "guide",
    domain: "food",
    title: "UK Coastal Foraging & Tidal Safety",
    summary:
      "Shore greens and seaweeds that grow around Britain, and the tide rules that keep a forage from becoming a rescue.",
    severity: "high",
    tags: ["coast", "seaweed", "tide", "samphire", "laver"],
    minutes: 7,
    related: ["wild-edibles", "uk-terrain-hazards", "finding-water"],
    sections: [
      {
        heading: "Before you go on the shore",
        steps: [
          "Check tide times and the weather. Arrive as the tide falls, and leave before it turns against you.",
          "Tell someone where you are and when you will be off the rocks.",
          "Wear grip. Weed-covered rock and kelp are slick.",
          "Stay off unstable cliffs. Samphire and seabird ledges are not worth a fall.",
        ],
      },
      {
        heading: "What is worth knowing",
        bullets: [
          "Rock samphire, sea beet, and sea buckthorn are coastal plants. Confirm each one in the Plant Library.",
          "Bladderwrack, dulse, sea lettuce, and laver are useful seaweeds when gathered from clean water.",
          "Laver needs long cooking. Seaweed is rich in iodine; eat modest amounts.",
          "Do not gather beside sewage outfalls, harbours with heavy industry, or after pollution notices.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Shellfish can carry toxins during algal blooms. Follow local food-safety closures. Cooking does not reliably destroy those toxins.",
          },
        ],
      },
    ],
  },
];
