import type { Article } from "./types";

export const medicineGuides: Article[] = [
  {
    id: "rule-of-threes",
    kind: "guide",
    domain: "medicine",
    title: "Rule of Threes & Survival Priorities",
    summary:
      "A practical priority order for the first minutes, hours, and days: immediate threats, shelter and warmth, water, then food.",
    severity: "high",
    tags: ["priorities", "rule of threes", "psychology", "planning"],
    minutes: 6,
    related: ["march-assessment", "site-selection", "emergency-water"],
    sections: [
      {
        heading: "What the rule is for",
        body: [
          "The Rule of Threes is a memory aid, not a physiological law: about 3 minutes without air or with catastrophic bleeding, about 3 hours without shelter in harsh exposure, about 3 days without water, about 3 weeks without food. Real limits vary with temperature, injury, fitness, and climate. Use it to stop yourself from doing low-value work while a higher threat is still open.",
        ],
      },
      {
        heading: "Priority stack",
        steps: [
          "Immediate life threats: massive bleeding, airway, breathing, severe heat or cold, fire, flood, structural collapse, and ongoing violence.",
          "Stop the situation getting worse: get out of wind, water, smoke, or unstable ground. Signal if rescue is plausible.",
          "Shelter and thermoregulation before elaborate food plans. Wet clothing and wind kill faster than hunger.",
          "Water: locate, treat, and ration activity so you are not forced into bad sources.",
          "Food and long-term campcraft only after the above are stable, unless you are already in a multi-day stay.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "S.T.O.P. still works: Sit, Think, Observe, Plan. Panic burns calories, causes injury, and hides simple exits.",
          },
        ],
      },
      {
        heading: "First-hour checklist",
        checklist: [
          "Account for every person and treat life-threatening bleeding or airway problems.",
          "Move to a safer immediate location if the current one is burning, flooding, or collapsing.",
          "Check weather, daylight remaining, and whether anyone is wet.",
          "Inventory water, insulation, fire-making, cutting tools, and signalling gear.",
          "Decide: stay and signal, or move. Write the decision and the time.",
          "Tell every person the plan, the rally point, and the water rule.",
        ],
      },
    ],
  },
  {
    id: "march-assessment",
    kind: "guide",
    domain: "medicine",
    title: "MARCH Trauma Assessment",
    summary:
      "A field trauma sequence: Massive haemorrhage, Airway, Respiration, Circulation, Hypothermia/Head injury.",
    severity: "critical",
    tags: ["march", "trauma", "assessment", "bleeding", "airway"],
    minutes: 8,
    related: ["act-severe-bleeding", "cpr-airway", "shock", "hypothermia-frostbite"],
    sections: [
      {
        heading: "Why this order",
        body: [
          "MARCH is used because the most preventable trauma deaths in the field are bleeding, airway obstruction, and tension physiology in the chest, followed by shock and heat loss. Do not start with a detailed head-to-toe exam while blood is pouring out.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Scene safety comes first. If the area is still collapsing, burning, or under fire, move the casualty only as far as needed to treat.",
          },
        ],
      },
      {
        heading: "M — Massive haemorrhage",
        steps: [
          "Sweep for spurting, pooling, or soaked clothing, including under the body and in the groin, axilla, and neck.",
          "Control limb bleeding with pressure, packing, and a tourniquet if needed.",
          "For junctional bleeding, pack and hold pressure. A tourniquet cannot go on the neck or abdomen.",
        ],
      },
      {
        heading: "A — Airway",
        steps: [
          "If the casualty can speak clearly, the airway is open for now.",
          "If unconscious, open the airway and clear visible vomit or debris.",
          "Place an uninjured unconscious breathing casualty in the recovery position.",
          "If trained, a nasopharyngeal airway can help an unconscious casualty who tolerates it. Do not force an oral airway on a conscious or gagging person.",
        ],
      },
      {
        heading: "R — Respiration",
        steps: [
          "Look for equal chest rise, open chest wounds, and severe respiratory distress.",
          "Seal an open chest wound with a vented chest seal or an improvised occlusive dressing taped on three sides if no commercial seal exists.",
          "If breathing is absent or only gasping, start CPR if the cause is not clearly unsurvivable trauma and the scene allows.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "A sealed chest wound can turn into a tension problem: worsening breathlessness, one-sided chest, and shock. If that happens after sealing, briefly lift one edge of the dressing to burp air, then reseal.",
          },
        ],
      },
      {
        heading: "C — Circulation",
        bullets: [
          "Reassess bleeding control. Check skin, mental status, and radial pulse as a crude shock screen.",
          "Splint major fractures after life threats are controlled; fractures bleed internally.",
          "Keep the casualty still. Elevate legs only if it does not worsen breathing or injury and shock is present without chest trauma — current practice prefers keeping the casualty flat and warm rather than routine leg elevation.",
        ],
      },
      {
        heading: "H — Hypothermia and head injury",
        bullets: [
          "Insulate from the ground immediately. Trauma casualties become hypothermic even in mild weather, and cold worsens bleeding.",
          "Suspect head or spine injury after falls, blasts, vehicle crashes, or unconsciousness. Keep the head and neck aligned if you must move them.",
          "Record time, mechanism, treatments, and changes in alertness.",
        ],
      },
    ],
  },
  {
    id: "hemorrhage-control",
    kind: "guide",
    domain: "medicine",
    title: "Haemorrhage Control & Improvised Tourniquets",
    summary:
      "Direct pressure, wound packing, pressure dressings, junctional bleeding, and when a tourniquet is required.",
    severity: "critical",
    tags: ["bleeding", "tourniquet", "packing", "pressure"],
    minutes: 9,
    related: ["act-severe-bleeding", "wound-care", "shock"],
    sections: [
      {
        heading: "Types of bleeding",
        bullets: [
          "Capillary: oozing. Usually controlled with pressure and a dressing.",
          "Venous: steady dark flow. Pressure and elevation of a limb help after pressure is established.",
          "Arterial: bright, pulsing, or rapidly pooling. Needs immediate hard pressure and often a tourniquet if on a limb.",
        ],
      },
      {
        heading: "Direct pressure and packing",
        steps: [
          "Find the exact bleeding point. Pressure beside the hole does little.",
          "Pack deep narrow wounds with gauze or clean cloth, feeding material in until the cavity is full, then press for 3–10 minutes without peeking.",
          "Convert to a pressure dressing: pad over the wound and wrap firmly enough to hold pressure without cutting off circulation beyond the dressing unless a tourniquet is already indicated.",
          "If blood continues to pump through packing on a limb, apply a tourniquet rather than repeating failed pressure while the casualty deteriorates.",
        ],
      },
      {
        heading: "Tourniquet standards",
        bullets: [
          "Place 5–8 cm above the wound, or high and tight on the limb if the wound location is unclear in darkness.",
          "Tighten until bleeding stops. Pain is expected.",
          "A second tourniquet just above the first is better than a loose first tourniquet.",
          "Record time. Do not cover. Do not periodically loosen.",
          "Improvised bands must be wide. A windlass must lock.",
        ],
        diagram: "tourniquet",
        callouts: [
          {
            kind: "improvised",
            title: "IMPROVISED ALTERNATIVE",
            text: "If you have no stick for a windlass, a tightly cranked wide belt or strap can work on a small limb, but it often fails on a thigh. Prefer a windlass design for legs.",
          },
        ],
      },
      {
        heading: "Nosebleeds and minor bleeding",
        steps: [
          "Sit the person leaning forward. Pinch the soft part of the nose continuously for 10–15 minutes.",
          "Do not tilt the head back. Seek help if bleeding lasts beyond 20–30 minutes, follows a blow to the head, or the person is on blood thinners and bleeding heavily.",
        ],
      },
    ],
  },
  {
    id: "wound-care",
    kind: "guide",
    domain: "medicine",
    title: "Wound Irrigation, Closure & Infection",
    summary:
      "Clean wounds with large volumes of safe water, decide what not to close in the field, and recognise infection early.",
    severity: "high",
    tags: ["wound", "irrigation", "infection", "dressing", "tetanus"],
    minutes: 8,
    related: ["hemorrhage-control", "improvised-antiseptics", "sanitation"],
    sections: [
      {
        heading: "Clean before you dress",
        steps: [
          "Control bleeding first. Wash your hands or use alcohol if available.",
          "Irrigate with the cleanest water you have. Drinking-water quality is ideal. Use volume: at least 500 mL to 1 litre for a dirty wound, more for road grit or farm contamination. A syringe or a punctured bottle makes a useful stream.",
          "Remove loose debris with clean tweezers. Do not dig for deeply embedded objects.",
          "Pat dry with clean cloth. Apply a thin layer of antiseptic only if the tissue is clean and you have a suitable product. Do not pour full-strength iodine or alcohol into deep tissue repeatedly; they damage cells.",
          "Cover with a non-stick or clean dressing. Change at least daily, or sooner if soaked or dirty.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not close animal bites, heavily contaminated wounds, puncture wounds, or wounds older than about 6–8 hours with tape or sutures in the field. Open drainage is safer than trapping bacteria.",
          },
        ],
      },
      {
        heading: "When field closure is reasonable",
        body: [
          "A clean, straight cut that you can bring together easily, treated within a few hours, may be closed with wound-closure strips after irrigation. Leave small gaps for drainage if you are unsure. Facial wounds bleed a lot but often heal well; still irrigate thoroughly.",
        ],
        callouts: [
          {
            kind: "improvised",
            title: "IMPROVISED ALTERNATIVE",
            text: "Cut clean tape into butterfly strips. Warm the skin dry first so tape sticks. Hair can be tied across a scalp wound only as a temporary measure after irrigation, then convert to a proper dressing.",
          },
        ],
      },
      {
        heading: "Infection signs",
        bullets: [
          "Increasing pain, redness spreading beyond the wound edge, heat, swelling, pus, red streaks, fever, or swollen tender lymph nodes.",
          "A wound that smelled clean and then becomes foul, or redness that advances over hours, needs urgent care and, when available, antibiotics.",
          "Mark the edge of redness with the time so you can see spread.",
          "Tetanus risk rises with deep, dirty, or puncture wounds. Note vaccination status for later care.",
        ],
      },
      {
        heading: "Burns and blisters",
        body: [
          "Cool thermal burns with clean cool water for 20 minutes. Do not use ice. Leave intact blisters. Cover loosely. See the burns guide for extent and evacuation criteria.",
        ],
      },
    ],
  },
  {
    id: "fractures-splinting",
    kind: "guide",
    domain: "medicine",
    title: "Fractures, Dislocations & Splinting",
    summary:
      "Recognise fractures and dislocations, check circulation, and immobilise joints above and below the injury.",
    severity: "high",
    tags: ["fracture", "splint", "dislocation", "sprain"],
    minutes: 8,
    related: ["march-assessment", "shock"],
    sections: [
      {
        heading: "Recognition",
        bullets: [
          "Deformity, shortening, abnormal motion, grating, swelling, bruising, and inability to bear weight or use the limb.",
          "An open fracture shows bone or a wound over the break. Treat bleeding and cover; do not push bone back in.",
          "Check circulation, movement, and sensation beyond the injury before and after splinting: pulse or capillary refill, finger or toe motion, and feeling.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "A pale, cold, pulseless hand or foot after injury is a limb threat. Realign a severely deformed limb only enough to restore circulation or allow splinting, using gentle traction, then immobilise. Stop if resistance or severe pain sharply increases.",
          },
        ],
      },
      {
        heading: "Splinting rules",
        steps: [
          "Immobilise the joint above and the joint below the fracture.",
          "Pad bony points. Fill hollows so the splint does not create pressure sores.",
          "Secure above and below the injury, not directly on the fracture site.",
          "Recheck circulation after every wrap and after swelling increases.",
          "Elevate if it does not compromise circulation, and keep the casualty warm.",
        ],
        diagram: "splint",
      },
      {
        heading: "Common improvised splints",
        bullets: [
          "Forearm: padded board, folded magazine, or SAM-style stay, sling and swathe.",
          "Upper arm: pad between arm and chest, sling and swathe the arm to the torso.",
          "Lower leg: two padded sticks or a rolled blanket gutter splint, ankle supported.",
          "Thigh: traction is ideal but hard; a long board from armpit to foot plus torso binding is a field compromise. Femur fractures can bleed a litre or more internally.",
          "Ankle: pillow or blanket splint that includes the foot and lower leg.",
          "Pelvis: bind the pelvis with a sheet at the level of the greater trochanters if a pelvic fracture is suspected after high-energy trauma. Do not log-roll unnecessarily.",
        ],
        callouts: [
          {
            kind: "improvised",
            title: "IMPROVISED ALTERNATIVE",
            text: "A folded sleeping pad, bark strips, or a rifle scabbard can splint if padded. Neighbour-splint an injured finger to the adjacent finger with padding between them.",
          },
        ],
      },
      {
        heading: "Dislocations",
        body: [
          "A dislocation is a joint locked out of place, often with a squared-off contour. Splint in the position found. Do not attempt reduction of hip, knee, elbow, or shoulder dislocations unless you are trained and evacuation is impossible for a long time. Check circulation. Finger dislocations are sometimes reduced by trained providers; if you cannot, splint and evacuate.",
        ],
      },
    ],
  },
  {
    id: "burns",
    kind: "guide",
    domain: "medicine",
    title: "Burns",
    summary:
      "Stop the burning, cool with water, estimate size, and protect the airway after face or smoke exposure.",
    severity: "high",
    tags: ["burns", "scald", "smoke", "airway"],
    minutes: 7,
    related: ["cpr-airway", "wound-care", "fire-safety"],
    sections: [
      {
        heading: "Immediate care",
        steps: [
          "Stop the burning process. Remove the person from heat, smother flames with a blanket, and brush off dry chemicals before flushing. For wet chemicals, flush with large volumes of water for at least 20 minutes.",
          "Cool thermal burns with clean cool running water for 20 minutes. Start cooling even if a few minutes have passed; it still helps within about 3 hours.",
          "Remove jewellery and constricting items before swelling. Do not pull off clothing stuck to the burn.",
          "Cover with clean cling film or a non-adherent dressing. Keep the casualty warm; large burns cause hypothermia.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not apply ice, butter, toothpaste, or grease. Do not burst blisters. Facial burns, hoarse voice, soot in the mouth, or enclosed-space fire exposure can mean airway swelling — evacuate urgently and watch breathing.",
          },
        ],
      },
      {
        heading: "Estimate size",
        body: [
          "The casualty's palm, including fingers, is roughly 1% of body surface. Burns larger than about 10% in adults, 5–10% in children, any burn of face, hands, feet, genitals, or major joints, circumferential burns, electrical burns, and chemical burns need higher-level care.",
        ],
        table: {
          headers: ["Depth", "Typical look", "Field note"],
          rows: [
            ["Superficial", "Red, dry, painful, no blisters", "Cool, protect, usually outpatient"],
            ["Partial thickness", "Blisters, wet, very painful", "Cool, cover, watch infection"],
            ["Full thickness", "White, leathery, or charred; may be less painful", "Cover, keep warm, evacuate"],
          ],
        },
      },
      {
        heading: "Electrical and chemical",
        bullets: [
          "Electrical: do not touch the casualty until power is off. Entry and exit wounds may hide deep muscle injury. Watch for irregular pulse and falls.",
          "Chemical: brush dry powder, then irrigate. Protect your own skin and eyes. Identify the chemical if you can do so safely.",
        ],
      },
    ],
  },
  {
    id: "shock",
    kind: "guide",
    domain: "medicine",
    title: "Shock",
    summary:
      "Shock is inadequate tissue perfusion. Treat the cause, keep the casualty warm and flat, and evacuate.",
    severity: "critical",
    tags: ["shock", "bleeding", "anaphylaxis", "hypothermia"],
    minutes: 6,
    related: ["hemorrhage-control", "anaphylaxis", "ors-recipe"],
    sections: [
      {
        heading: "Recognise it",
        bullets: [
          "Anxiety, confusion, or unusual quietness.",
          "Pale, cool, clammy skin. In early septic or anaphylactic shock skin may be warm and flushed.",
          "Fast weak pulse, rapid breathing, thirst, nausea.",
          "Late signs: falling consciousness, mottled skin, very low blood pressure.",
        ],
      },
      {
        heading: "Field treatment",
        steps: [
          "Treat the cause: stop bleeding, support airway and breathing, cool heatstroke, rewarm hypothermia, give adrenaline for anaphylaxis if prescribed and available.",
          "Lay the casualty flat. Keep them warm with insulation underneath and over them.",
          "Do not give food or drink if surgery may be needed, consciousness is reduced, or the abdomen is injured. Small sips may be considered only for a fully alert casualty with no abdominal injury when evacuation is delayed and dehydration is clear.",
          "Reassure and reassess every few minutes. Record pulse, breathing, and mental status.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Shock is not treated by forcing fluids into a bleeding casualty in the field when surgical care is the real need. Warmth, bleeding control, and rapid evacuation save more lives than improvised oral fluids in trauma.",
          },
        ],
      },
    ],
  },
  {
    id: "cpr-airway",
    kind: "guide",
    domain: "medicine",
    title: "CPR, Airway & Choking",
    summary:
      "Full field sequence for cardiac arrest, recovery position, drowning, and foreign-body airway obstruction.",
    severity: "critical",
    tags: ["cpr", "airway", "choking", "drowning", "aed"],
    minutes: 10,
    related: ["act-cpr-choking", "march-assessment"],
    sections: [
      {
        heading: "Adult cardiac arrest",
        steps: [
          "Confirm unresponsiveness and absent or abnormal breathing.",
          "Start compressions immediately: centre of chest, 5–6 cm, 100–120/min, full recoil, minimal pauses.",
          "30 compressions to 2 breaths if providing breaths. Each breath about 1 second, chest should rise.",
          "AED: apply pads on bare dry chest, one upper right, one lower left side. Stop compressions only while the AED analyses and shocks. Resume immediately.",
          "Swap compressors every 2 minutes to limit fatigue.",
        ],
      },
      {
        heading: "Drowning",
        body: [
          "Remove the person from water only if you can do so safely. Start with 5 rescue breaths if trained, then continue standard CPR. Do not waste time trying to drain water from the lungs. Hypothermia is common; continue resuscitation and prevent further heat loss.",
        ],
      },
      {
        heading: "Recovery position",
        steps: [
          "For an unconscious casualty who is breathing normally and has no suspected spinal injury requiring inline stabilisation, kneel beside them.",
          "Place the near arm out, bring the far arm across the chest, bend the far knee, and roll them toward you.",
          "Tilt the head back slightly so the airway stays open, and keep monitoring breathing.",
        ],
        diagram: "recovery-position",
      },
      {
        heading: "Choking details",
        body: [
          "See the Act Now CPR & Choking protocol for the immediate sequence. After a choking episode that involved abdominal thrusts, the person should be medically assessed because thrusts can cause internal injury. If cough returns and breathing is easy, stay with them and watch for recurrence.",
        ],
      },
    ],
  },
  {
    id: "hypothermia-frostbite",
    kind: "guide",
    domain: "medicine",
    title: "Cold-Wet Hypothermia & Frostbite",
    summary:
      "British exposure often starts at 5–10°C in wind and rain. Stage cold injury, rewarm safely, and protect frozen tissue.",
    severity: "critical",
    tags: ["hypothermia", "frostbite", "cold", "rewarming"],
    minutes: 9,
    related: ["act-cold-heat", "clothing-layering", "snow-shelters"],
    sections: [
      {
        heading: "UK cold-wet exposure",
        body: [
          "In Britain, hypothermia often begins well above freezing. Wet clothing, wind, exhaustion, and immersion in cold water or bog strip heat at 5–10°C. Treat shivering, clumsiness, or confusion as an emergency, even on a mild-looking day.",
        ],
      },
      {
        heading: "Hypothermia stages",
        table: {
          headers: ["Stage", "Typical signs", "Field priority"],
          rows: [
            ["Mild", "Shivering, clumsy, alert", "Dry, insulate, calories, shelter"],
            ["Moderate", "Violent or fading shiver, confusion, slurred speech", "Gentle handling, heat packs to core, evacuate"],
            ["Severe", "Shivering stops, rigid, unconscious, slow breathing", "Horizontal, minimal movement, CPR if needed, evacuate"],
          ],
        },
      },
      {
        heading: "Rewarming method",
        steps: [
          "Prevent further heat loss: shelter, ground pad, dry layers, hat, vapour barrier.",
          "Add heat to the core, not just the extremities. Warm the torso first.",
          "A hypothermia wrap: insulating pad, dry casualty, vapour barrier, sleeping bag, hot water bottles at armpits and chest.",
          "Mild cases can walk once warm and fed. Moderate and severe cases should not exercise to 'warm up'.",
        ],
      },
      {
        heading: "Frostbite",
        steps: [
          "Frostnip is numb, pale skin that recovers quickly with skin-to-skin warming. Frostbite is hard, waxy, white or mottled tissue that does not recover quickly.",
          "Get out of the cold. Do not rub with snow. Do not thaw if there is any chance of refreezing.",
          "If evacuation is close, protect the part, pad it, and keep it from refreezing.",
          "If definitive care is far away and refreezing can be prevented, rewarm in clean water at about 37–39°C for 15–30 minutes until tissue is flushed and pliable. This is extremely painful.",
          "After thawing, air-dry, pad between digits, do not walk on thawed feet if you can avoid it, and evacuate.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Never thaw frostbite over an open fire or stove. Numb tissue burns easily. Never refreeze thawed tissue.",
          },
        ],
      },
    ],
  },
  {
    id: "heat-illness",
    kind: "guide",
    domain: "medicine",
    title: "Heat Exhaustion & Heatstroke",
    summary:
      "Separate heat exhaustion from heatstroke, replace water and salt sensibly, and cool heatstroke immediately.",
    severity: "critical",
    tags: ["heat", "heatstroke", "dehydration", "ors"],
    minutes: 7,
    related: ["act-cold-heat", "ors-recipe", "hydration"],
    sections: [
      {
        heading: "Heat exhaustion",
        bullets: [
          "Heavy sweating, weakness, headache, nausea, dizziness, muscle cramps, normal or slightly raised temperature, mostly clear thinking.",
          "Move to shade, loosen clothing, cool the skin, and give water plus electrolytes or ORS.",
          "Rest. Do not return to heavy work the same day.",
        ],
      },
      {
        heading: "Heatstroke",
        bullets: [
          "Altered mental status is the key sign: confusion, collapse, seizures, or irrational behaviour, usually with hot skin.",
          "Cool first, then transport. Cold-water immersion is the most effective field method when safe and supervised.",
          "If immersion is impossible, drench, fan, and ice the neck, armpits, and groin.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not give fever medicines such as paracetamol or ibuprofen for heatstroke. They do not treat the cause and can worsen organ injury.",
          },
        ],
      },
      {
        heading: "Prevention numbers",
        bullets: [
          "In heat, adults doing hard work may need 0.5–1 litre of water per hour, sometimes more. Urine that is dark or scant means you are behind.",
          "Replace salt with food or ORS during prolonged sweating. Plain water alone for many hours of heavy sweat can dilute blood sodium.",
          "Work in the coolest hours. Rest in shade. Wear loose covering rather than stripping bare in strong sun.",
        ],
      },
    ],
  },
  {
    id: "bites-stings-anaphylaxis",
    kind: "guide",
    domain: "medicine",
    title: "Bites, Stings & Anaphylaxis",
    summary:
      "Field care for insect stings, snakebite, animal bites, and life-threatening allergic reactions.",
    severity: "critical",
    tags: ["anaphylaxis", "snakebite", "sting", "bite", "adrenaline"],
    minutes: 9,
    related: ["shock", "wound-care"],
    sections: [
      {
        heading: "Anaphylaxis",
        steps: [
          "Suspect anaphylaxis if breathing difficulty, throat tightness, wheeze, widespread hives, swelling of face or tongue, vomiting, or collapse follows a sting, food, or drug.",
          "Give adrenaline (epinephrine) auto-injector into the outer mid-thigh if prescribed and available. Note the time. A second dose may be given after 5–15 minutes if severe symptoms persist and help is not present.",
          "Lay the person flat with legs raised unless breathing is easier sitting up. If unconscious and breathing, use the recovery position.",
          "Antihistamines do not replace adrenaline. Evacuate even if symptoms improve; they can return.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not delay adrenaline for antihistamine or asthma inhalers when anaphylaxis is likely. If no adrenaline exists, support airway and breathing and evacuate immediately.",
          },
        ],
      },
      {
        heading: "Insect stings",
        bullets: [
          "Scrape a bee sting out sideways; do not squeeze the venom sac. Wasps may sting repeatedly.",
          "Wash, cool, and watch for allergy. Remove rings before swelling.",
          "Tick: grasp close to the skin with fine tweezers and pull steadily. Do not burn or smother the tick. Clean the site and watch for expanding rash or fever over the following days.",
        ],
      },
      {
        heading: "Adder bite",
        steps: [
          "The adder is the UK's only venomous snake. Move away. Keep the casualty still and calm. Remove rings and tight items.",
          "Immobilise the bitten limb at about heart level. Mark the edge of swelling with time.",
          "Do not cut, suck, ice, or apply a tourniquet.",
          "Call 999. Photograph the snake only if it can be done without another bite.",
        ],
      },
      {
        heading: "Animal and human bites",
        bullets: [
          "Irrigate thoroughly. Do not close most bite wounds in the field.",
          "Mammal bites carry rabies risk in many regions. Wash immediately with soap and water for 15 minutes and seek post-exposure care.",
          "Human bites, especially over knuckles, infect easily.",
        ],
      },
    ],
  },
  {
    id: "ors-recipe",
    kind: "guide",
    domain: "medicine",
    title: "Oral Rehydration Salts & Improvised Antiseptics",
    summary:
      "Exact ORS recipe, dosing by age, and realistic limits of improvised wound antiseptics.",
    severity: "high",
    tags: ["ors", "rehydration", "diarrhoea", "antiseptic", "salt"],
    minutes: 7,
    related: ["sanitation", "heat-illness", "wound-care"],
    sections: [
      {
        heading: "WHO-style homemade ORS",
        body: [
          "When commercial ORS packets are unavailable, mix the following in 1 litre of the safest drinking water you have:",
        ],
        bullets: [
          "6 level teaspoons of sugar (about 30 g).",
          "½ level teaspoon of salt (about 2.5 g).",
          "Stir until fully dissolved. Taste should be no saltier than tears. If it is saltier, discard and remake.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Wrong salt concentration is dangerous, especially for children. Do not guess heaped spoons. If you cannot measure level spoons and 1 litre, use commercial ORS or give small frequent sips of safer fluids while seeking care.",
          },
        ],
      },
      {
        heading: "How much to give",
        table: {
          headers: ["Person", "After each loose stool, approximate extra ORS"],
          rows: [
            ["Child under 2 years", "50–100 mL"],
            ["Child 2–10 years", "100–200 mL"],
            ["Older child or adult", "as much as wanted, often 200–400 mL"],
          ],
        },
        bullets: [
          "Give small sips every 1–2 minutes if vomiting. Wait 10 minutes after vomiting, then resume more slowly.",
          "Continue breastfeeding for infants.",
          "Seek urgent care for blood in stool, repeated vomiting, lethargy, sunken eyes, no urine for many hours, or diarrhoea in a young infant.",
          "Discard unused homemade ORS after 24 hours.",
        ],
      },
      {
        heading: "Improvised antiseptics",
        bullets: [
          "The best field antiseptic is copious irrigation with safe water.",
          "Povidone-iodine diluted to a weak tea colour can be used on intact surrounding skin and superficial wounds; avoid packing deep wounds with full-strength iodine.",
          "Alcohol stings and damages tissue; reserve it for instruments and intact skin.",
          "Honey has traditional wound use, but only clean food-grade honey belongs anywhere near a wound, and it is not a substitute for irrigation or drainage of infection.",
          "Boiled and cooled salt water is a rinse, not a sterilising solution. About 9 g salt per litre is roughly isotonic; stronger mixes irritate.",
        ],
        callouts: [
          {
            kind: "improvised",
            title: "IMPROVISED ALTERNATIVE",
            text: "If no antiseptic exists, irrigate, dress cleanly, change dressings, and watch for infection. Dirty 'natural' poultices on open wounds often cause infection.",
          },
        ],
      },
    ],
  },
  {
    id: "dental-emergencies",
    kind: "guide",
    domain: "medicine",
    title: "Dental Emergencies",
    summary:
      "Knocked-out teeth, severe toothache, lost fillings, and dental infection in the field.",
    severity: "routine",
    tags: ["dental", "toothache", "tooth", "infection"],
    minutes: 6,
    related: ["wound-care", "ors-recipe"],
    sections: [
      {
        heading: "Knocked-out permanent tooth",
        steps: [
          "Hold the tooth by the crown, never the root.",
          "If dirty, rinse briefly with milk or saline. Do not scrub.",
          "If the person is alert, try to reinsert it into the socket the right way round and have them bite gently on clean cloth.",
          "If reinsertion is impossible, store the tooth in milk, saliva, or saline. Do not store it dry or in plain water for long.",
          "Seek dental care within an hour if possible. Baby teeth are not reimplanted.",
        ],
      },
      {
        heading: "Toothache and infection",
        bullets: [
          "Rinse with warm salt water. Keep the area clean.",
          "Clove oil or a temporary filling material can reduce pain if available. Avoid placing aspirin directly on gum tissue; it burns.",
          "Facial swelling, fever, difficulty swallowing, or swelling that closes an eye is a spreading infection and needs urgent care.",
          "A lost filling can be covered temporarily with sugar-free gum or dental wax to protect the nerve from air and food.",
        ],
      },
    ],
  },
  {
    id: "sanitation",
    kind: "guide",
    domain: "medicine",
    title: "Emergency Sanitation & Waterborne Disease",
    summary:
      "Latrines, handwashing, dish hygiene, and prevention of diarrhoea when plumbing fails.",
    severity: "high",
    tags: ["sanitation", "latrine", "hygiene", "cholera", "diarrhoea"],
    minutes: 8,
    related: ["ors-recipe", "finding-water", "composting-sanitation"],
    sections: [
      {
        heading: "Why sanitation fails people",
        body: [
          "In grid-down and disaster settings, diarrhoea and waterborne disease often cause more illness than dramatic injuries. Hands, flies, and dirty water move pathogens from faeces to mouths.",
        ],
      },
      {
        heading: "Field latrine",
        steps: [
          "Site the latrine at least 30–50 m from water sources, downhill if possible, and away from the kitchen and sleeping area.",
          "Dig a trench or pit about 30 cm wide and deep enough for the expected use. A cat-hole for a single overnight stop should be at least 15–20 cm deep and 60 m from water.",
          "Keep a soil pile and cover each use. Add a lid or can to reduce flies.",
          "When the pit is filled to about 30 cm from the top, cover with soil and mark it. Dig a new one.",
          "Wash hands with soap and safe water after toilet use and before food. If water is scarce, use ash or sand followed by alcohol sanitiser if available.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "A tippy-tap — a hanging bottle with a small hole, operated by a foot lever or stick — saves water and keeps hands off a shared dipper.",
          },
        ],
      },
      {
        heading: "Kitchen hygiene",
        bullets: [
          "Separate raw and cooked food. Cook meat thoroughly.",
          "Wash dishes in hot water if fuel allows. A dilute bleach rinse can sanitise cleaned surfaces: about 1 tablespoon of 5–6% unscented bleach per 4 litres of water for non-food surfaces, then air dry. For food-contact surfaces use a weaker rinse and follow local public-health ratios when known.",
          "Keep treated drinking water covered and labelled.",
        ],
      },
      {
        heading: "Waterborne illness",
        bullets: [
          "Sudden watery diarrhoea, vomiting, and rapid dehydration suggest cholera or similar disease. Start ORS immediately.",
          "Isolate the sick person's toilet area. Disinfect soiled clothing with hot water or bleach solution.",
          "Fever with bloody diarrhoea needs medical care when it exists.",
        ],
      },
    ],
  },
];
