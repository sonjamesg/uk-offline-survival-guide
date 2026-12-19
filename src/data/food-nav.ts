import type { Article } from "./types";

export const foodNavGuides: Article[] = [
  {
    id: "universal-edibility-test",
    kind: "guide",
    domain: "food",
    title: "Universal Edibility Test",
    summary:
      "A cautious last-resort test for unknown plants. It is slow, imperfect, and never used on mushrooms.",
    severity: "high",
    tags: ["edibility test", "foraging", "plants", "poison"],
    minutes: 8,
    related: ["wild-edibles", "emergency-nutrition"],
    sections: [
      {
        heading: "Limits",
        body: [
          "The Universal Edibility Test is a last resort when you cannot identify a plant and starvation is the alternative. It does not make an unknown plant safe. It must not be used for mushrooms, and it will not reliably detect every toxin, especially those that act slowly.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Never use this test on mushrooms. Never eat a plant you have not identified if a known food or stored ration exists. One person tests; others wait.",
          },
        ],
      },
      {
        heading: "Test sequence",
        steps: [
          "Separate the plant into parts: leaves, stems, roots, flowers, buds. Test only one part at a time.",
          "Smell for bitter almond, peach-pit, or otherwise disagreeable odours. Discard if strong or unusual. Smell alone does not prove safety.",
          "Fast from the test plant for 8 hours. Drink only treated water.",
          "Touch a small piece to the inner wrist or elbow crease and wait 15 minutes for burning or rash.",
          "Touch a small piece to the outer lip for 3 minutes.",
          "Touch a small piece to the tongue for 15 minutes. Do not swallow.",
          "Chew a small portion and hold it in the mouth for 15 minutes without swallowing. If burning, soapy bitterness, or numbness appears, spit it out and rinse.",
          "If nothing happens, swallow a small portion and wait 8 hours. Do not eat anything else during the wait.",
          "If no illness occurs, eat about a handful of the same part prepared the same way and wait another 8 hours.",
          "Only then treat that plant part, prepared that way, as provisionally edible. Cooking can change toxicity; a boiled test does not clear the raw plant, and the reverse is also true.",
        ],
      },
      {
        heading: "Stop immediately",
        bullets: [
          "Any burning, numbness, nausea, dizziness, or stomach pain ends the test. Rinse the mouth, drink water, and do not eat more.",
          "Keep the person resting and watch for delayed symptoms.",
        ],
      },
    ],
  },
  {
    id: "wild-edibles",
    kind: "guide",
    domain: "food",
    title: "Wild Edibles & Deadly Lookalikes",
    summary:
      "Foraging rules for Britain, with the deadly UK lookalikes that kill.",
    severity: "high",
    tags: ["foraging", "lookalikes", "plants", "mushrooms"],
    minutes: 9,
    related: ["universal-edibility-test", "plants", "emergency-nutrition"],
    sections: [
      {
        heading: "Rules that prevent poisoning",
        bullets: [
          "Eat only plants you can identify in all relevant stages, including the lookalike.",
          "If you cannot name both the edible plant and the dangerous plant it resembles, do not eat it.",
          "Avoid plants growing in roadside spray zones, industrial ground, and stagnant water.",
          "Start with a small amount of a new food.",
          "Mushrooms require expert identification. There is no simple kitchen test that makes an unknown mushroom safe.",
        ],
      },
      {
        heading: "Deadly or dangerous confusions",
        table: {
          headers: ["Wanted plant", "Dangerous lookalike", "Key distinction"],
          rows: [
            ["Wild garlic / ramsons", "Lily of the valley, lords-and-ladies", "Crush each leaf: true wild garlic smells of garlic. Lily of the valley does not."],
            ["Alexanders, ground elder, wild carrot", "Poison hemlock, hemlock water-dropwort", "Hemlock water-dropwort is Britain's deadliest plant. Do not taste unknown umbellifers."],
            ["Bilberry", "Deadly nightshade berries", "Learn the shrub, not just berry colour. Deadly nightshade berries sit singly in a star-shaped calyx."],
            ["Elderberry", "Hemlock water-dropwort when not in fruit", "Identify the elder shrub, cook the berries, and never eat them raw."],
            ["Scots pine needle tea", "Yew", "Pine needles grow in pairs. Yew has flat single needles and is deadly."],
            ["Morels", "False morels", "True morels are hollow from tip to base. False morels are not. Do not eat any mushroom without expert identification."],
          ],
        },
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Hemlock water-dropwort and poison hemlock can kill. The carrot family includes both food and lethal plants. White umbels alone are not identification.",
          },
        ],
      },
      {
        heading: "Reliable beginner plants when positively identified",
        bullets: [
          "Dandelion, plantain, chickweed, clover, and nettles (nettles must be cooked or thoroughly crushed).",
          "Watercress only from clean running water, and only when hemlock water-dropwort has been ruled out.",
          "Acorns after leaching tannins; pine needle tea from true pines, not yew.",
          "See the UK Wild Plant Library for photographs, seasonality, benefits, and lookalike warnings.",
        ],
      },
    ],
  },
  {
    id: "improvised-fishing",
    kind: "guide",
    domain: "food",
    title: "Improvised Fishing",
    summary:
      "Gorge hooks, bait, fish traps, and simple nets, plus legal and safety limits.",
    severity: "routine",
    tags: ["fishing", "gorge hook", "fish trap", "gill net"],
    minutes: 7,
    related: ["food-preservation", "cordage"],
    sections: [
      {
        heading: "Gorge hook",
        steps: [
          "Carve a short double-pointed splinter of bone, hardwood, or thorn, about 2–4 cm long.",
          "Tie the line to the centre. Bury the gorge lengthwise inside bait.",
          "When the fish swallows and you pull, the gorge turns crosswise.",
          "Fish dawn and dusk, near cover, inlets, and drop-offs.",
        ],
      },
      {
        heading: "Traps and nets",
        bullets: [
          "A funnel trap of sticks or woven fibre, set in a stream bottleneck, can catch fish overnight. Check it; trapped fish die and spoil.",
          "A tidal rock pool weir can hold fish as the tide falls.",
          "Gill nets and unattended traps are illegal in many places outside true emergency. In a real survival emergency, prioritise methods you can tend.",
          "Cook fish thoroughly. Discard fish that smell strongly rotten, have sunken eyes and soft flesh, or came from a known toxic bloom or polluted water.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Do not eat shellfish during official algal-bloom or pollution closures. Some marine toxins are not destroyed by cooking.",
          },
        ],
      },
    ],
  },
  {
    id: "trapping-snares",
    kind: "guide",
    domain: "food",
    title: "Snaring & Trapping Fundamentals",
    summary:
      "Ethical and practical limits of survival trapping, trail reading, and dispatch.",
    severity: "routine",
    tags: ["snare", "trap", "tracking", "small game"],
    minutes: 7,
    related: ["field-dressing", "cordage", "improvised-tools"],
    sections: [
      {
        heading: "When trapping makes sense",
        body: [
          "Trapping costs time and calories. It is a stay-put strategy, not a first-day task for a lost walker who should be signalling and conserving energy. In most jurisdictions trapping is tightly regulated; these notes are for genuine survival emergencies.",
        ],
      },
      {
        heading: "Simple snare principles",
        steps: [
          "Read trails, runs, droppings, and tracks to find a constriction animals already use.",
          "A simple survival snare is a loop of wire or strong cord set at head height for the target animal, anchored to a drag or a solid stake.",
          "The loop must close and hold. Check snares frequently so animals do not suffer for long periods.",
          "Place snares where they will not catch people, dogs, or livestock if there is any chance of others passing.",
          "Dispatch trapped animals quickly and humanely if you intend to use them.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Do not set traps you cannot check. Do not handle rodents or rabbits casually; they can carry tularemia and other diseases. Cook meat thoroughly and wear hand protection when dressing game.",
          },
        ],
      },
    ],
  },
  {
    id: "field-dressing",
    kind: "guide",
    domain: "food",
    title: "Field Dressing Basics",
    summary:
      "Cool the carcass, keep meat clean, and separate edible organs from gut contents.",
    severity: "routine",
    tags: ["field dressing", "game", "meat", "hygiene"],
    minutes: 6,
    related: ["trapping-snares", "food-preservation"],
    sections: [
      {
        heading: "Sequence",
        steps: [
          "Work soon after death. Heat and gut bacteria spoil meat quickly.",
          "Wear hand protection if you have it. Keep the carcass out of dirt.",
          "Open the belly carefully without puncturing the gut or bladder. Cut around the anus and free the entrails.",
          "Remove the organs. Keep heart, liver, and kidneys if they look healthy and you can cook them soon.",
          "Prop the cavity open to cool. In warm weather, quarter large animals and get meat into shade and moving air.",
          "Wash hands and knife. Cook meat thoroughly.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Do not eat animals found dead, animals that appear sick, or meat that smells putrid. Liver of some Arctic animals can contain dangerous levels of vitamin A.",
          },
        ],
      },
    ],
  },
  {
    id: "food-preservation",
    kind: "guide",
    domain: "food",
    title: "Food Preservation: Smoke, Salt, Jerky, Pemmican, Ferment, Root Cellar",
    summary:
      "Field and household methods to keep food edible when refrigeration is gone.",
    severity: "routine",
    tags: ["smoking", "salting", "jerky", "pemmican", "fermentation", "root cellar"],
    minutes: 10,
    related: ["emergency-nutrition", "survival-gardening"],
    sections: [
      {
        heading: "Jerky",
        steps: [
          "Slice lean meat about 5–6 mm thick, with the grain or across it.",
          "Optional brine or salt improves safety and flavour. Keep meat cool while preparing.",
          "Dry with low heat and moving air until the meat cracks but does not snap wetly, typically to a leathery state. Target a dry, not case-hardened, product.",
          "Store dry and cool. If mould appears and the meat is not fully dry, discard it.",
        ],
      },
      {
        heading: "Smoking and salting",
        bullets: [
          "Hot smoking cooks; cold smoking flavours and must be combined with curing and drying to be safe.",
          "Salt draws water out. Heavy dry salting or a strong brine can preserve meat and fish when drying is also possible.",
          "Use hardwood smoke. Avoid resinous softwood smoke for long smoking sessions.",
        ],
      },
      {
        heading: "Pemmican",
        body: [
          "Traditional pemmican mixes very dry pounded lean meat with rendered fat, sometimes dried berries. The meat must be fully dry before fat is added or it will spoil. Store cool. This is a high-calorie travel food, not a casual snack recipe.",
        ],
      },
      {
        heading: "Lacto-fermentation and root cellar",
        bullets: [
          "Vegetable fermentation uses salt and anaerobic conditions. A common starting brine is about 2% salt by weight of vegetables and water. Keep vegetables submerged. Discard ferments that smell putrid or grow pink or black mould.",
          "A root cellar needs cool, dark, humid, frost-free storage and ventilation. Store potatoes away from onions. Check regularly and remove rot.",
          "Canning low-acid foods without a pressure canner risks botulism. Do not invent canning methods for meat, beans, or vegetables in oil.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Botulism toxin can be present without a bad smell. Do not taste suspect preserved food. Bulging lids, spurting liquid, and improper low-acid canning are discard conditions.",
          },
        ],
      },
    ],
  },
  {
    id: "emergency-nutrition",
    kind: "guide",
    domain: "food",
    title: "Emergency Nutrition",
    summary:
      "Calorie priorities, protein limits when water is short, and how to avoid wasting energy on low-yield foraging.",
    severity: "routine",
    tags: ["calories", "nutrition", "rationing", "starvation"],
    minutes: 6,
    related: ["water-storage", "wild-edibles", "survival-gardening"],
    sections: [
      {
        heading: "Priorities",
        bullets: [
          "Water first. Then shelter. Then calories.",
          "Fats and sugars give usable energy quickly. Lean meat alone for long periods can cause rabbit starvation if fat is absent and no other food exists.",
          "If water is scarce, avoid high-protein dry foods that increase water demand.",
          "Do not exhaust yourself gathering a handful of greens when a signal fire or shelter would do more for survival.",
        ],
      },
      {
        heading: "Rationing a small store",
        body: [
          "If you have a limited food store and rescue is uncertain, eat enough to keep warm and think clearly. Total fasting in cold weather accelerates hypothermia. Share the plan so portions stay fair.",
        ],
      },
    ],
  },
  {
    id: "map-compass",
    kind: "guide",
    domain: "navigation",
    title: "Map & Compass",
    summary:
      "Bearings, UK magnetic variation, OS maps, resection, pacing, and staying found.",
    severity: "high",
    tags: ["compass", "bearing", "declination", "resection", "pacing"],
    minutes: 9,
    related: ["natural-navigation", "lost-temperate"],
    sections: [
      {
        heading: "Take a bearing",
        steps: [
          "Hold the compass flat. Point the direction-of-travel arrow at the target.",
          "Rotate the housing until the orienting arrow or lines align with the magnetic needle, red in the shed.",
          "Read the bearing at the index line. Follow that bearing, checking often.",
          "Pick an intermediate landmark on the bearing so you can look up from the compass.",
        ],
      },
      {
        heading: "Declination",
        body: [
          "Ordnance Survey maps are drawn to grid north; compasses point to magnetic north. The difference is printed on the map with a date and is often called magnetic variation in the UK. Convert before you mix a map bearing and a compass bearing. Use the figure on the sheet you are carrying. Local attraction from iron, phones, vehicles, and some rock can pull the needle; step away and recheck.",
        ],
      },
      {
        heading: "Resection and pacing",
        steps: [
          "To fix your position, take bearings to two or three known landmarks, convert to back bearings, and draw them on the map. Your position is where the lines cross.",
          "Pace count: measure how many double paces you take per 100 m on known ground. Use that count to estimate distance.",
          "Aiming off: if you must hit a linear feature such as a trail or river, aim deliberately to one side of the target so you know which way to turn when you hit the line.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "If you are lost, stop. The worst navigation error is continuing in the wrong direction with confidence.",
          },
        ],
      },
    ],
  },
  {
    id: "natural-navigation",
    kind: "guide",
    domain: "navigation",
    title: "Natural Navigation",
    summary:
      "Shadow-stick, watch method, Polaris, Southern Cross, and terrain association without instruments.",
    severity: "routine",
    tags: ["shadow stick", "polaris", "southern cross", "watch method"],
    minutes: 8,
    related: ["map-compass", "signaling"],
    sections: [
      {
        heading: "Shadow-stick",
        steps: [
          "Push a straight stick into level ground in sun. Mark the tip of the shadow.",
          "Wait 15–20 minutes and mark the new shadow tip.",
          "The line from the first mark to the second runs roughly west to east. The first mark is west.",
          "A line at right angles gives approximate north-south.",
        ],
      },
      {
        heading: "Watch method",
        body: [
          "Northern hemisphere, analogue watch on local solar time: point the hour hand at the sun. The midpoint between the hour hand and 12 o'clock is approximately south. Southern hemisphere: point 12 at the sun; the midpoint between 12 and the hour hand is approximately north. This is rough, and daylight saving time adds error.",
        ],
      },
      {
        heading: "Stars",
        bullets: [
          "Northern hemisphere: find the Big Dipper. The two pointer stars on the cup lead to Polaris, which sits close to true north. Cassiopeia, the W, sits opposite the Dipper and also points toward Polaris.",
          "Southern hemisphere: the Southern Cross long axis points toward the south celestial pole. Extend that axis about 4.5 times its length. The intersection with a line from the pointer stars helps confirm south. There is no bright south pole star.",
        ],
      },
      {
        heading: "Terrain association",
        bullets: [
          "Handrails are linear features you can follow: rivers, ridges, roads, coastlines.",
          "Catching features are large things you cannot miss if you go too far.",
          "Attack points are obvious features close to a small target.",
          "Moss on trees is not a reliable north indicator.",
        ],
      },
    ],
  },
  {
    id: "signaling",
    kind: "guide",
    domain: "navigation",
    title: "Ground-to-Air Signalling, Mirrors & Signal Fires",
    summary:
      "Make yourself visible to searchers with contrast, movement, mirrors, and smoke or flame.",
    severity: "high",
    tags: ["signaling", "signal mirror", "sos", "ground to air"],
    minutes: 7,
    related: ["morse-code", "emergency-radio", "lost-temperate"],
    sections: [
      {
        heading: "Be found",
        bullets: [
          "Stay near a known route, clearing, or wreck if it is safe. Searchers look along tracks and last-known positions.",
          "Create contrast: trample SOS or a large V in snow or sand, use bright cloth, or lay dark logs on pale ground.",
          "Three of anything is a distress pattern: three fires, three blasts, three flashes.",
          "Movement attracts the eye. Wave a bright cloth.",
        ],
      },
      {
        heading: "Signal mirror",
        steps: [
          "Hold the mirror near your eye and extend the other hand toward the aircraft or searcher.",
          "Sight the target through a hole or over the mirror edge and tilt until the bright spot falls on your outstretched hand, then onto the target.",
          "Sweep the horizon even before you hear an engine. Flash on and off so it reads as a signal, not a random reflection.",
        ],
      },
      {
        heading: "Signal fire",
        bullets: [
          "Day: white smoke from green vegetation on a hot fire is visible. Night: flame is visible.",
          "Prepare three fires in a triangle if you can do so safely.",
          "Keep signal fires small and controlled. Do not start a wildfire.",
        ],
      },
    ],
  },
  {
    id: "morse-code",
    kind: "guide",
    domain: "navigation",
    title: "Morse Code for Distress",
    summary:
      "SOS timing, the alphabet, and how to send with light, sound, or radio carrier.",
    severity: "routine",
    tags: ["morse", "sos", "signaling"],
    minutes: 6,
    related: ["signaling", "emergency-radio"],
    sections: [
      {
        heading: "SOS",
        body: [
          "SOS is sent as a single prosign: three dots, three dashes, three dots, with no letter gaps: ···———···. A dash is three times as long as a dot. Gaps between parts of a letter equal one dot. In an emergency, clear repeating SOS is better than a long poorly timed message.",
        ],
      },
      {
        heading: "Alphabet",
        table: {
          headers: ["Letter", "Code", "Letter", "Code"],
          rows: [
            ["A", "· —", "N", "— ·"],
            ["B", "— · · ·", "O", "— — —"],
            ["C", "— · — ·", "P", "· — — ·"],
            ["D", "— · ·", "Q", "— — · —"],
            ["E", "·", "R", "· — ·"],
            ["F", "· · — ·", "S", "· · ·"],
            ["G", "— — ·", "T", "—"],
            ["H", "· · · ·", "U", "· · —"],
            ["I", "· ·", "V", "· · · —"],
            ["J", "· — — —", "W", "· — —"],
            ["K", "— · —", "X", "— · · —"],
            ["L", "· — · ·", "Y", "— · — —"],
            ["M", "— —", "Z", "— — · ·"],
          ],
        },
      },
      {
        heading: "Numbers",
        bullets: [
          "1 ·————  2 ··———  3 ···——  4 ····—  5 ·····",
          "6 —····  7 ——···  8 ———··  9 ————·  0 —————",
        ],
      },
    ],
  },
  {
    id: "emergency-radio",
    kind: "guide",
    domain: "navigation",
    title: "UK Emergency Radio & Broadcasts",
    summary:
      "999 and Coastguard calling, PMR446, Marine VHF Channel 16, BBC Radio 4, and amateur radio basics for Britain.",
    severity: "high",
    tags: ["radio", "pmr446", "channel 16", "bbc radio 4", "198 khz", "coastguard"],
    minutes: 8,
    related: ["offgrid-comms", "signaling", "morse-code", "grid-down"],
    sections: [
      {
        heading: "What each service is for",
        table: {
          headers: ["Service", "Typical use", "Notes"],
          rows: [
            ["999 / 112", "Life-threatening emergency", "Ask for Police, Fire, Ambulance, or Coastguard. Police task Mountain Rescue."],
            ["PMR446", "Licence-free short-range UHF in the UK", "Low power, local. Channel and privacy codes must match."],
            ["Marine VHF Ch 16", "Distress and calling", "156.8 MHz. Coastguard watches this channel. Use MAYDAY only for grave and imminent danger."],
            ["BBC Radio 4", "Emergency broadcast reception", "198 kHz long wave and FM. Keep a battery or wind-up radio."],
            ["Amateur VHF/UHF", "Repeaters and simplex", "Ofcom licence required. Useful where local operators are active."],
            ["NHS 111", "Urgent medical advice", "Use when the problem is serious but not immediately life-threatening."],
          ],
        },
      },
      {
        heading: "Distress call pattern",
        steps: [
          "If life is in danger, use the emergency channel for that service. On marine VHF, Channel 16.",
          "Say MAYDAY three times for grave and imminent danger, or PAN-PAN for urgency that is serious but not immediate.",
          "Give vessel or station name, position, nature of distress, number of people, and any other useful detail.",
          "Release the transmit key and listen. Repeat if there is no answer.",
          "Keep transmissions short so others can use the channel.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "False distress calls are illegal and divert rescuers. Use emergency channels for real emergencies. Know the licence rules for the radio you carry.",
          },
        ],
      },
      {
        heading: "Field practice",
        bullets: [
          "Save battery: listen more than you transmit. High power drains faster.",
          "Height and line of sight matter more than shouting into the microphone. Get to a ridge or open water if safe.",
          "Agree a local channel and check-in time with your group before you separate.",
          "A whistle and a radio together beat either alone.",
        ],
      },
    ],
  },
];
