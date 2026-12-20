import type { Article } from "./types";

export const v6ReferenceGuides: Article[] = [
  {
    id: "uk-radio-frequencies",
    kind: "guide",
    domain: "navigation",
    title: "UK Emergency Radio Frequencies & Bands Directory",
    summary:
      "A listening and calling directory for BBC long wave, FM, PMR446, marine VHF, UK CB, amateur calling channels, and airband distress.",
    severity: "high",
    tags: ["radio", "frequencies", "pmr446", "vhf", "cb", "198 khz", "121.5"],
    minutes: 12,
    related: ["offgrid-comms", "emergency-radio", "radio-signal-boost", "crystal-radio-diy"],
    sections: [
      {
        heading: "Listen first",
        body: [
          "This directory is for finding a signal and knowing which channels matter. Transmitting on marine, amateur, CB, or airband frequencies needs the right licence and, for marine and airband, the right training. PMR446 is licence-free only if the radio is a legal PMR446 set used within its rules.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "DISTRESS CHANNELS",
            text: "Do not chatter on a distress channel. In a genuine emergency, a clear mayday or a request for help is justified. False distress calls are a crime and they block real rescues.",
          },
        ],
      },
      {
        heading: "Broadcast",
        table: {
          headers: ["Service", "Band", "Note"],
          rows: [
            ["BBC Radio 4 long wave", "198 kHz", "The usual UK long-wave news channel where coverage remains. A crystal set can hear a strong local signal."],
            ["FM broadcast", "87.5 to 108 MHz", "Local and national FM. Ireland uses the same FM band for RTÉ and local stations."],
            ["AM medium wave", "About 530 to 1600 kHz", "Fewer stations than before, still worth a scan at night."],
          ],
        },
      },
      {
        heading: "Personal, marine, CB, amateur, and air",
        table: {
          headers: ["Service", "Channel or frequency", "Note"],
          rows: [
            ["PMR446", "Channels 1 to 16, 446.00625 to 446.19375 MHz", "Licence-free short-range handhelds. Agree a channel and a backup before you separate."],
            ["Marine VHF distress", "Channel 16, 156.800 MHz", "Distress, safety, and calling. Coastguard watches this channel."],
            ["UK small-craft safety", "Channel 67, 156.375 MHz", "UK small-ship safety channel. Not a substitute for Channel 16 in distress."],
            ["Marine safety information", "MSI broadcasts on designated VHF and NAVTEX", "Listen for gale warnings and navigation warnings. Frequencies vary by area."],
            ["UK CB", "40 FM channels, about 27.60125 to 27.99125 MHz", "Channel 9 is widely treated as a calling and emergency channel by custom. Licence rules still apply."],
            ["Amateur 2 m calling", "145.500 MHz FM", "National FM calling. Licensed operators only for transmit."],
            ["Amateur 70 cm calling", "433.500 MHz FM", "National FM calling. Licensed operators only for transmit."],
            ["Airband distress", "121.5 MHz", "International aeronautical emergency frequency. Listen only unless you are authorised."],
          ],
        },
      },
      {
        heading: "Using the directory",
        bullets: [
          "Write your household channel plan on the family emergency card: PMR channel, backup channel, and rally time.",
          "A receiving radio is still useful when you cannot transmit. News, gale warnings, and rescue traffic tell you what is happening.",
          "Irish CB and marine practice is close to UK practice, but confirm local calling channels if you are in the Republic.",
          "Phone networks fail before some radio services. Keep the radio charged or hand-cranked.",
        ],
      },
    ],
  },
  {
    id: "rescue-signalling-reference",
    kind: "guide",
    domain: "navigation",
    title: "Visual, Audio & Rescue Signalling Reference",
    summary:
      "International Morse, ground-to-air signals, the mountain-rescue whistle code, and how to aim a signal mirror.",
    severity: "high",
    tags: ["morse", "ground to air", "whistle", "heliograph", "mirror", "sos", "rescue"],
    minutes: 12,
    related: ["signaling", "morse-code", "mountain-moorland-cliff", "uk-emergency-help"],
    sections: [
      {
        heading: "Whistle and shout",
        bullets: [
          "Mountain distress: six blasts, pause, repeat each minute. The reply is three blasts. This is the UK and Irish hill code.",
          "A whistle carries further than a shout and costs less energy.",
          "Three of anything — blasts, flashes, or fires — is a widespread distress convention. Use it if you do not know the local code.",
          "Stay put once you have signalled, unless the spot is unsafe.",
        ],
      },
      {
        heading: "Ground-to-air",
        table: {
          headers: ["Signal", "Meaning"],
          rows: [
            ["V", "Require assistance"],
            ["X", "Unable to proceed"],
            ["Y", "Yes"],
            ["N", "No"],
            ["Arrow", "Proceeding in this direction"],
            ["LL", "All well"],
            ["F", "Need food and water"],
            ["II", "Need medical supplies"],
            ["I", "Need doctor, serious injury"],
          ],
        },
        steps: [
          "Make signals large, at least 3 m if you can, from clothing, stones, trampled snow, or contrasting cloth.",
          "Put them in the open, not under trees. Add a fire or a mirror so the signal is noticed.",
          "Body signals: both arms up means need help; one arm up and one down can mean yes or “all well” depending on the local rescue brief. If unsure, use the large ground letters.",
        ],
      },
      {
        heading: "Morse",
        table: {
          headers: ["Letter", "Code", "Letter", "Code"],
          rows: [
            ["A", ".-", "N", "-."],
            ["B", "-...", "O", "---"],
            ["C", "-.-.", "P", ".--."],
            ["D", "-..", "Q", "--.-"],
            ["E", ".", "R", ".-."],
            ["F", "..-.", "S", "..."],
            ["G", "--.", "T", "-"],
            ["H", "....", "U", "..-"],
            ["I", "..", "V", "...-"],
            ["J", ".---", "W", ".--"],
            ["K", "-.-", "X", "-..-"],
            ["L", ".-..", "Y", "-.--"],
            ["M", "--", "Z", "--.."],
          ],
        },
        body: [
          "SOS is three dots, three dashes, three dots, sent as one word. A dash is about three times a dot. The Morse tool on this device can flash a message.",
        ],
      },
      {
        heading: "Signal mirror",
        steps: [
          "Face the sun. Hold the mirror near your eye and sight the aircraft or searcher through a hole or over the top edge.",
          "Tilt the mirror until the bright spot falls on your outstretched hand or on the sight line to the target.",
          "Flash in bursts. A steady reflection is harder to notice than a flash.",
          "A phone screen, a tin lid, or a CD can work as a poor mirror. Practise on a nearby hillside before you need it.",
        ],
      },
    ],
  },
  {
    id: "bsl-braille-emergency",
    kind: "guide",
    domain: "navigation",
    title: "BSL Emergency Signs, Fingerspelling & Braille",
    summary:
      "A small emergency communication chart: British fingerspelling, a few BSL concepts, and the Braille alphabet, for silent or deaf communication.",
    severity: "routine",
    tags: ["bsl", "fingerspelling", "braille", "deaf", "silent communication"],
    minutes: 12,
    related: ["rescue-signalling-reference", "crisis-psychology-morale", "uk-emergency-help", "vital-documents-continuity"],
    sections: [
      {
        heading: "What this chart is",
        body: [
          "British Sign Language is a full language, not a list of gestures. This page is a survival aid for spelling a name, a place, or a need when speech is impossible or someone is deaf. It is not a BSL course. If you can reach a qualified interpreter or a deaf person’s own communication method, use that.",
        ],
        callouts: [
          {
            kind: "note",
            title: "FACE THE PERSON",
            text: "Get attention with a wave or a light touch on the shoulder. Face the light. Speak normally if they lip-read; do not shout. Write things down if you have paper.",
          },
        ],
      },
      {
        heading: "Emergency ideas you can mime clearly",
        diagram: "bsl-chart",
        bullets: [
          "Help: one hand flat, the other fist resting on it, lifted together. Many people also understand a clear wave and a beckon.",
          "Hurt or pain: point to the place, then show a pained face. Pointing is not rude when you are locating an injury.",
          "Doctor or hospital: spell the word if you do not know the sign, and point towards help.",
          "Water, food, cold, fire: mime drinking, eating, shivering, or flames. Clear mime beats a half-remembered sign.",
          "Yes and no: nod and shake the head, and confirm in writing if the decision matters.",
          "Stop: a flat hand held up. Wait: a flat hand, palm down, held still.",
        ],
      },
      {
        heading: "Two-handed BSL fingerspelling",
        body: [
          "BSL uses two hands for fingerspelling. Learn the alphabet from a proper chart before an emergency if you can. In a crisis, write letters large on paper if signing is slow. Irish Sign Language is different from BSL; do not assume the alphabets match.",
        ],
        bullets: [
          "Spell names, place names, and medicine names. Fingerspelling is slow, so keep words short.",
          "Show the palm towards the other person. Pause between words.",
          "If you only know one-handed fingerspelling from another country, say so and switch to writing.",
        ],
      },
      {
        heading: "Braille alphabet",
        table: {
          headers: ["Letter", "Dots", "Letter", "Dots"],
          rows: [
            ["A", "1", "N", "1 3 4 5"],
            ["B", "1 2", "O", "1 3 5"],
            ["C", "1 4", "P", "1 2 3 4"],
            ["D", "1 4 5", "Q", "1 2 3 4 5"],
            ["E", "1 5", "R", "1 2 3 5"],
            ["F", "1 2 4", "S", "2 3 4"],
            ["G", "1 2 4 5", "T", "2 3 4 5"],
            ["H", "1 2 5", "U", "1 3 6"],
            ["I", "2 4", "V", "1 2 3 6"],
            ["J", "2 4 5", "W", "2 4 5 6"],
            ["K", "1 3", "X", "1 3 4 6"],
            ["L", "1 2 3", "Y", "1 3 4 5 6"],
            ["M", "1 3 4", "Z", "1 3 5 6"],
          ],
        },
        body: [
          "Braille dots are numbered 1 2 3 down the left and 4 5 6 down the right. A person who reads Braille can be given a card punched or marked with these cells. Raised marks must be consistent to be readable.",
        ],
      },
    ],
  },
  {
    id: "physics-chemistry-formulas",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Essential Physics, Chemistry & Household Formulas",
    summary:
      "Safe and deadly household mixes, mortar and concrete ratios, and the few load and pH ideas worth remembering when shops are shut.",
    severity: "high",
    tags: ["bleach", "ammonia", "concrete", "mortar", "ph", "chemistry", "loads"],
    minutes: 11,
    related: ["infectious-isolation-sickroom", "diy-ash-soap", "cob-earthbag-stone", "chemical-purification"],
    sections: [
      {
        heading: "Mixes that poison",
        callouts: [
          {
            kind: "critical",
            title: "NEVER MIX BLEACH",
            text: "Bleach with vinegar, other acids, or ammonia makes toxic chlorine or chloramine gas. Do not mix drain cleaner with acid. Do not mix unknown garden chemicals. If fumes appear, get into fresh air and call 999.",
          },
        ],
        table: {
          headers: ["Mix", "Result", "What to do"],
          rows: [
            ["Bleach + vinegar or acid", "Chlorine gas", "Never mix. Ventilate. Fresh air and 999 if exposed."],
            ["Bleach + ammonia", "Chloramine gas", "Never mix. Ammonia is in some glass cleaners and urine."],
            ["Acid + alkali drain products", "Heat, splash, fumes", "Use one product only, as labelled."],
            ["Petrol + any flame", "Fire and explosion", "Store outside living rooms. No indoor decanting."],
          ],
        },
      },
      {
        heading: "Mortar and concrete",
        bullets: [
          "A common mortar for bricks is about 1 part cement to 4 or 5 parts soft sand, with water to a workable paste. Too much water weakens it.",
          "A common concrete mix is about 1 part cement, 2 parts sand, and 3 or 4 parts gravel. Mix dry first, then add water.",
          "Lime mortar is softer and suits old brick and stone. Cement mortar on a soft old wall can trap damp and crack the stone.",
          "Keep cement off skin. Wet cement burns.",
          "Concrete needs to stay damp while it cures. Frost can ruin fresh concrete.",
        ],
      },
      {
        heading: "Loads and pH",
        bullets: [
          "A load shared by two ropes is safer than one rope at its limit. Knots weaken rope. Shock loads, such as a fall, multiply force.",
          "Do not stand under a suspended load. A failed lashing drops the weight.",
          "pH below 7 is acid, 7 is neutral, above 7 is alkaline. Bleach and ash liquor are alkaline. Vinegar is acid. Both extremes burn.",
          "Neutralising a chemical splash on skin is less useful than immediate long rinsing with water. Rinse first.",
        ],
      },
    ],
  },
  {
    id: "metric-cooking-cable-charts",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Metric, Imperial, Cooking, Cable & Spanner Charts",
    summary:
      "Convert UK and US pints and gallons, kitchen weights, 12 V cable sizes, and common spanner markings.",
    severity: "routine",
    tags: ["conversion", "pint", "gallon", "awg", "cable", "spanner", "cooking"],
    minutes: 10,
    related: ["electrics-machines-fire", "offgrid-power-devices", "long-life-foods", "vehicle-survival-12v"],
    sections: [
      {
        heading: "Volume",
        table: {
          headers: ["Unit", "Metric", "Note"],
          rows: [
            ["UK pint", "568 ml", "20 UK fluid ounces"],
            ["US pint", "473 ml", "Smaller than a UK pint"],
            ["UK gallon", "4.546 litres", "8 UK pints"],
            ["US gallon", "3.785 litres", "Do not use a US recipe gallon as a UK gallon"],
            ["1 litre", "1000 ml", "About 1.76 UK pints"],
          ],
        },
      },
      {
        heading: "Cooking weights",
        table: {
          headers: ["Food", "UK tablespoon, level", "Approximate weight"],
          rows: [
            ["Water", "1 tablespoon", "15 ml"],
            ["Plain flour", "1 tablespoon", "About 15 to 20 g"],
            ["Sugar", "1 tablespoon", "About 15 to 20 g"],
            ["Salt", "1 level teaspoon", "About 5 to 6 g"],
            ["Butter", "1 tablespoon", "About 15 g"],
            ["Rice, uncooked", "1 tablespoon", "About 15 g"],
          ],
        },
        body: [
          "Spoons vary. For bread, salt cures, and saline, weigh ingredients if you can. A kitchen scale is worth packing.",
        ],
      },
      {
        heading: "12 V cable",
        table: {
          headers: ["AWG", "Approx. mm²", "Typical careful use"],
          rows: [
            ["18", "0.8", "Short low-current LED runs only"],
            ["16", "1.3", "Light 12 V loads, short runs"],
            ["14", "2.1", "Moderate 12 V loads"],
            ["12", "3.3", "Longer 12 V runs and higher current"],
            ["10", "5.3", "Heavier 12 V feeds"],
            ["8", "8.4", "High-current battery leads"],
          ],
        },
        bullets: [
          "Long thin cable drops voltage and heats up. A 12 V circuit needs thicker cable than the same power at mains voltage.",
          "Fuse the cable for the cable, not for the appliance alone. The fuse must blow before the wire overheats.",
          "These figures are a field reminder, not a substitute for a proper cable calculation on a permanent installation.",
        ],
      },
      {
        heading: "Spanners",
        table: {
          headers: ["Metric", "Nearest AF", "Note"],
          rows: [
            ["8 mm", "5/16 in", "Close, not identical"],
            ["10 mm", "3/8 in", "Common on bikes"],
            ["13 mm", "1/2 in", "Common on vehicles"],
            ["17 mm", "11/16 in", "Do not force the wrong size"],
            ["19 mm", "3/4 in", "A sloppy fit rounds the nut"],
          ],
        },
        body: [
          "AF means across flats, in inches. A metric nut needs a metric spanner. An adjustable spanner works if it is tight on the flats and pulled, not pushed, where possible.",
        ],
      },
    ],
  },
  {
    id: "uk-night-sky-charts",
    kind: "guide",
    domain: "navigation",
    title: "UK Night-Sky Star Charts & Constellations",
    summary:
      "Find north from the Plough, Cassiopeia, and Polaris, use Orion and the Summer Triangle, and estimate time from the night sky.",
    severity: "routine",
    tags: ["stars", "polaris", "plough", "cassiopeia", "orion", "summer triangle", "night sky"],
    minutes: 11,
    related: ["zero-gps-navigation", "natural-navigation", "map-compass", "uk-weather-forecasting"],
    sections: [
      {
        heading: "Finding north",
        diagram: "star-chart",
        steps: [
          "Find the Plough, also called the Saucepan or the Big Dipper: four stars in a bowl and three in a handle.",
          "Take the two stars at the end of the bowl, opposite the handle. Follow that line about five times the gap between those two stars. You reach Polaris, the Pole Star.",
          "Polaris sits almost due north. It is not the brightest star in the sky. It is the end of the Little Bear’s tail.",
          "Cassiopeia is a W or M of five stars on the opposite side of Polaris from the Plough. When the Plough is low, the W still points you towards the Pole Star.",
        ],
      },
      {
        heading: "Orion and the Summer Triangle",
        bullets: [
          "Orion’s belt is three stars in a short line. In winter it rises roughly in the east and sets roughly in the west. It is a direction check, not a precise compass.",
          "The Summer Triangle is Vega, Deneb, and Altair: three bright stars high on summer evenings. It helps you recognise that you are looking at the summer sky, not a random scatter.",
          "The moon and planets move. Stars keep their patterns. If a bright “star” does not twinkle and sits near the moon’s path, it may be a planet.",
        ],
      },
      {
        heading: "Telling time roughly",
        steps: [
          "The Plough circles Polaris once in about 24 hours, anticlockwise.",
          "Imagine a clock face centred on Polaris, with the pointer stars of the Plough as the hour hand. The sky clock runs backwards compared with a wristwatch, and it is only a rough guide.",
          "Cloud is the usual British problem. Learn the method on a clear night before you need it.",
          "A watch, even a stopped one used as a compass by day, is still worth carrying. See the zero-GPS navigation guide.",
        ],
      },
    ],
  },
  {
    id: "uk-home-shutoffs",
    kind: "guide",
    domain: "shelter",
    title: "UK Home Emergency Shutoffs",
    summary:
      "Find and use the gas emergency control valve, water stopcocks, the consumer unit, and an oil-tank valve, and never backfeed a generator into a socket.",
    severity: "critical",
    tags: ["stopcock", "gas valve", "consumer unit", "rcd", "oil tank", "generator", "shutoff"],
    minutes: 11,
    related: ["uk-home-water-heat", "uk-freeze-plumbing", "offgrid-power", "fire-safety"],
    sections: [
      {
        heading: "Know them before you need them",
        diagram: "home-shutoffs",
        steps: [
          "Walk the house now. Find the gas meter, the internal stopcock, the outside stopcock if you can, the consumer unit, and any oil tank valve.",
          "Label them. Show every adult. A shutoff nobody can find is not a shutoff.",
          "Keep a torch at the consumer unit. Power cuts happen in the dark.",
        ],
      },
      {
        heading: "Gas",
        steps: [
          "If you smell gas, do not use switches, flames, or the phone indoors. Open doors if it is safe, leave, and call the gas emergency line: 0800 111 999 in Great Britain, or the local gas emergency number in Northern Ireland and Ireland.",
          "The emergency control valve is usually beside the meter. Turn the lever a quarter turn so it sits across the pipe. That is off.",
          "Do not turn the gas back on yourself after a leak. A registered engineer must check it.",
        ],
      },
      {
        heading: "Water, electrics, and oil",
        bullets: [
          "Internal stopcock: often under the kitchen sink. Turn clockwise to close. If it is stiff, do not snap it. The outside stopcock may be under a cover near the boundary.",
          "If a pipe bursts, close the stopcock, open cold taps to drain pressure, and switch off electricity if water is near sockets.",
          "Consumer unit: the main switch turns the house off. An RCD that keeps tripping means a fault. Do not tape it on. Reset once only, and if it trips again, leave that circuit off.",
          "Oil tank: close the valve on the line from the tank if oil is leaking. Keep ignition sources away. Do not wash spilled heating oil into a drain.",
        ],
      },
      {
        heading: "Generator backfeed",
        callouts: [
          {
            kind: "critical",
            title: "NEVER BACKFEED",
            text: "Do not plug a generator into a wall socket to power the house. It can kill someone working on the lines and destroy the generator. Run appliances from the generator’s own sockets, outdoors, with the exhaust away from windows. A proper changeover switch is an electrician’s job.",
          },
        ],
      },
    ],
  },
  {
    id: "vital-documents-continuity",
    kind: "guide",
    domain: "security",
    title: "Vital Documents, Offline Backup & Continuity",
    summary:
      "A practical checklist for passports, deeds, NHS numbers, prescriptions, and cash, stored in a waterproof pouch and an encrypted offline copy.",
    severity: "routine",
    tags: ["documents", "passport", "nhs number", "backup", "cash", "prescriptions"],
    minutes: 10,
    related: ["bug-in-bug-out", "home-security-opsec", "uk-emergency-help", "bug-out-car-edc-lists"],
    sections: [
      {
        heading: "What to keep together",
        checklist: [
          "Passports, driving licences, and birth certificates.",
          "NHS numbers, medication lists, allergies, and repeat prescriptions.",
          "Insurance policies, property deeds or tenancy papers, and vehicle documents.",
          "Bank details, but not a written PIN beside the card.",
          "Emergency contacts, rally points, and a paper map of the local area.",
          "Cash in mixed notes, including small denominations. Cards fail when networks fail.",
          "Photos of the household and of valuable items, for insurance and identification.",
        ],
      },
      {
        heading: "Two copies, two risks",
        steps: [
          "Keep paper copies in a waterproof pouch in the grab bag, and originals where you can reach them quickly.",
          "Keep a second digital copy on an encrypted USB stick stored separately from the computer. A single laptop is not a backup.",
          "Test that you can open the encrypted copy. A password nobody remembers is a lost archive.",
          "Do not put the only copy of a recovery phrase or password in the same bag as the device it unlocks.",
        ],
      },
      {
        heading: "If you must leave",
        bullets: [
          "Take identity, medicines, cash, and the document pouch before sentimental items.",
          "Photograph rooms and meter readings if you have time and it is safe.",
          "Tell one trusted person outside the area where you are going.",
          "After a flood or fire, do not throw damaged papers away until you have photographed them. Insurers and officials may still accept a readable image.",
        ],
      },
    ],
  },
  {
    id: "bug-out-car-edc-lists",
    kind: "guide",
    domain: "scenarios",
    title: "UK Bug-Out Bag, Winter Car Kit & EDC Lists",
    summary:
      "Pack a 72-hour grab bag, a winter car boot kit, and a pocket kit, with weights kept realistic for British weather.",
    severity: "routine",
    tags: ["bug out bag", "car kit", "edc", "72 hour", "winter", "grab bag"],
    minutes: 11,
    related: ["bug-in-bug-out", "stranded-vehicle", "vehicle-survival-12v", "vital-documents-continuity"],
    sections: [
      {
        heading: "72-hour grab bag",
        body: [
          "The checklist page has a longer tick list. This page is the packing logic: what earns its weight for three days in UK weather.",
        ],
        table: {
          headers: ["Group", "Pack", "Why"],
          rows: [
            ["Water", "1 litre bottle plus purification tablets", "You will not carry three days of water comfortably"],
            ["Food", "Ready food for 72 hours, no cooking needed", "A stove is useless if you must keep moving"],
            ["Warmth", "Waterproof, hat, gloves, spare socks, foil blanket", "Wet cold is the British killer"],
            ["Light", "Head torch and spare batteries", "Hands stay free"],
            ["Medical", "Personal medicines, blister kit, dressings", "A pharmacy may be shut"],
            ["Documents", "Copies, cash, contacts", "Identity and money"],
            ["Tools", "Knife, whistle, lighter, phone power bank", "Signal, fire, and a last charge"],
          ],
        },
        bullets: [
          "Weigh the packed bag. If you cannot walk an hour with it, remove luxuries before you remove water, warmth, or medicines.",
          "Put the heaviest items close to your back.",
          "Pack a child’s bag lighter, and keep family medicines together.",
        ],
      },
      {
        heading: "Winter car boot kit",
        checklist: [
          "Blanket or sleeping bag, hat, and gloves.",
          "Hi-vis vest, torch, and warning triangle.",
          "Ice scraper, de-icer, and a shovel.",
          "Jump leads or a jump pack, and a tow rope.",
          "Water, snacks, and any personal medicine.",
          "Phone cable and a charged power bank.",
          "Walking boots if you may have to leave the car.",
        ],
      },
      {
        heading: "Pocket EDC and family evacuation",
        bullets: [
          "Pocket kit: lighter, small torch, whistle, bank card, a little cash, and any daily medicine.",
          "Family evacuation: who collects children, where you meet if phones fail, and which neighbour has a key.",
          "Write the plan on paper. A phone note is not a plan when the battery is dead.",
          "Practise the route once in daylight.",
        ],
      },
    ],
  },
  {
    id: "sewing-repair-layering",
    kind: "guide",
    domain: "shelter",
    title: "Emergency Sewing, Gear Repair & Cold-Weather Layering",
    summary:
      "Sew a ripped seam, patch a waterproof, free a stuck zip, and dress in three layers so cotton does not steal heat.",
    severity: "routine",
    tags: ["sewing", "repair", "layering", "cotton kills", "waterproof", "zip"],
    minutes: 11,
    related: ["clothing-layering", "offgrid-repairs-mobility", "hide-tanning-leather", "winter-room-heat"],
    sections: [
      {
        heading: "Three layers",
        diagram: "three-layer",
        bullets: [
          "Base layer: moves sweat off the skin. Wool or synthetic. Wet cotton next to the skin chills you.",
          "Mid layer: traps warm air. Fleece or wool. Add or remove it as you work.",
          "Outer layer: blocks wind and rain. A waterproof that cannot vent will soak you from sweat.",
          "Hat and gloves matter more than a second jumper. Change wet socks before feet go numb.",
          "The older layering guide covers the same system. This page adds the repairs that keep those layers working.",
        ],
      },
      {
        heading: "Stitches",
        steps: [
          "Whip stitch: over the edge, for a quick seam or a patch edge.",
          "Backstitch: strong and slow, for a seam that must take load. Push the needle back into the previous hole.",
          "Blanket stitch: over the edge of a blanket or a patch, so the cloth does not fray.",
          "Use the strongest thread you have. Dental floss can hold a repair in a pinch. Knot the end and lock the last stitch.",
        ],
      },
      {
        heading: "Patches, waterproofs, and zips",
        steps: [
          "Patch from the inside if you can, with a patch larger than the hole. Round the patch corners so they do not peel.",
          "A waterproof patch needs a waterproof fabric and sealed stitch holes. Tape on the inside is often better than stitches through a coated shell.",
          "A stuck zip: clean grit out, rub a pencil or a little wax on the teeth, and ease the slider. Do not force it.",
          "A split seam on a rucksack fails further if you keep loading it. Repair it before the next march.",
          "Dry repaired gear fully. A damp patch grows mould.",
        ],
      },
    ],
  },
  {
    id: "load-carrying-foot-care",
    kind: "guide",
    domain: "navigation",
    title: "Load-Carrying, Foot Care & Physical Resilience",
    summary:
      "Fit a rucksack, prevent and treat blisters on a march, and lift and pace yourself when food is short.",
    severity: "routine",
    tags: ["rucksack", "blisters", "march", "lifting", "feet", "pacing"],
    minutes: 11,
    related: ["sewing-repair-layering", "bug-out-car-edc-lists", "emergency-nutrition", "mountain-moorland-cliff"],
    sections: [
      {
        heading: "Fit the pack",
        diagram: "rucksack-fit",
        steps: [
          "The hip belt should sit on the hip bones, not the waist. Most of the weight belongs on the hips.",
          "Shoulder straps snug, not carrying the whole load. The sternum strap stops the shoulders slipping.",
          "Load heavy items close to the spine and around shoulder height. A weight hanging off the back pulls you backwards.",
          "Walk ten minutes and adjust. A pack that feels fine in the kitchen can rub on a hill.",
        ],
      },
      {
        heading: "Feet",
        steps: [
          "Wear boots that are already broken in. New boots on a long march make blisters.",
          "Two thin socks can reduce rubbing better than one thick sock, if the boot has room.",
          "Stop at the first hot spot. Dry the foot, cover the spot with tape or a plaster, and change a damp sock.",
          "A blister that is already raised: clean it, cover it, and do not peel the roof off unless it is torn and dirty.",
          "Wash and dry feet at the end of the day. Check between the toes.",
        ],
      },
      {
        heading: "Lifting and pacing",
        bullets: [
          "Lift with the load close to the body, knees bent, back straight enough to stay strong. Do not twist while carrying.",
          "Two people lift a heavy box together. A strained back ends a journey.",
          "On short rations, walk slower and rest more often. Speed burns calories you do not have.",
          "Drink before you are desperate. Eat small amounts regularly rather than one large meal you cannot digest on the move.",
          "A person who stumbles, stops sweating in the cold, or becomes confused needs a halt, not encouragement to push on.",
        ],
      },
    ],
  },
  {
    id: "community-watch-governance",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Community Governance, Watch Rosters & Conflict",
    summary:
      "Run a fair watch rota, keep a simple resource ledger, set shared water and kitchen rules, and cool a dispute before it splits the group.",
    severity: "routine",
    tags: ["watch", "rota", "ledger", "community", "conflict", "hygiene", "governance"],
    minutes: 11,
    related: ["community-resilience", "uk-barter-community", "crisis-psychology-morale", "home-security-opsec"],
    sections: [
      {
        heading: "A small group needs rules it wrote down",
        bullets: [
          "Agree who decides urgent safety matters, and who keeps the food and water count.",
          "Write the rules where everyone can see them. Memory changes under stress.",
          "Include children and older people in the plan. A rota that only uses the strongest adults burns those adults out.",
          "Review the rules every few days. A rule that no longer fits should be changed openly, not ignored.",
        ],
      },
      {
        heading: "Watch roster",
        table: {
          headers: ["Watch", "Hours", "Jobs"],
          rows: [
            ["Dawn", "05:00 to 08:00", "Check water, fire, and the perimeter. Wake the cook."],
            ["Day", "08:00 to 18:00", "Work parties. One person still listens and watches."],
            ["Dusk", "18:00 to 22:00", "Secure doors, count people, bank the fire safely."],
            ["Night", "22:00 to 05:00", "Two-hour watches. The watcher stays awake and walks the inside."],
          ],
        },
        steps: [
          "Rotate night watches so the same person is not always exhausted.",
          "A watcher who feels ill swaps out. A sleeping watch is worse than a shorter rota.",
          "Agree a challenge and a reply, and change it if it leaks.",
          "Log anything unusual: a noise, a missing tool, a sick person.",
        ],
      },
      {
        heading: "Ledger and shared hygiene",
        bullets: [
          "Ledger columns: date, item, amount in, amount out, who took it, and what remains. Count water, fuel, and medicines daily.",
          "One person issues stores. Two people check the count. This protects the issuer as much as the group.",
          "Shared kitchen: wash hands before food, keep raw meat separate, and do not share cups.",
          "Shared water: a clean dipper, never a used cup in the storage pot.",
          "Sick people eat after others only if that is the isolation plan, and their dishes stay separate.",
        ],
      },
      {
        heading: "Conflict",
        steps: [
          "Stop the argument before an audience gathers. Hunger and cold make small disputes loud.",
          "Let each person say what they need, not only what the other did wrong.",
          "Look for the practical fix: a missed watch, a short ration, a wet bed. Solve that first.",
          "If someone is violent, protect people first and separate the person. Do not hold a debate in the middle of a fight.",
          "A group that cannot settle disputes should split stores fairly and separate before someone is hurt.",
        ],
      },
    ],
  },
];
