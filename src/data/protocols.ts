import type { Article } from "./types";

export const protocols: Article[] = [
  {
    id: "act-severe-bleeding",
    kind: "protocol",
    domain: "emergency",
    title: "Severe Bleeding & Tourniquet",
    summary:
      "Stop life-threatening bleeding immediately with direct pressure, wound packing, and a tourniquet when the bleed is on a limb.",
    severity: "critical",
    tags: ["bleeding", "tourniquet", "hemorrhage", "march", "trauma"],
    minutes: 4,
    related: ["hemorrhage-control", "march-assessment", "shock"],
    sections: [
      {
        heading: "Decide in seconds",
        body: [
          "Life-threatening bleeding is blood that is spurting, pooling quickly, soaking clothing, or continuing after firm pressure. Treat it before airway fine-tuning if the scene is safe. A person can die from extremity hemorrhage in a few minutes.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not remove an embedded object. Do not pack a chest, abdominal, or head wound the way you pack a limb wound. Do not loosen a tourniquet in the field to 'restore circulation' if bleeding was life-threatening.",
          },
        ],
      },
      {
        heading: "Limb bleeding protocol",
        steps: [
          "Expose the wound. Cut or rip clothing so you can see the source.",
          "Apply firm direct pressure with a dressing, cloth, or your palm on the exact bleeding point. Press hard enough to hurt.",
          "If blood soaks through, add more material on top. Do not lift the first dressing to look.",
          "If the wound is deep in a limb, axilla, groin, or neck junction and pressure alone fails, pack the wound: push gauze or clean cloth into the wound cavity down to the bleeding vessel, then hold continuous pressure for at least 3 minutes (10 minutes if using plain gauze without hemostatic dressing).",
          "If the bleed is on an arm or leg and remains life-threatening, or you must move the casualty and cannot hold pressure, apply a tourniquet 5–8 cm (2–3 inches) above the wound, not on a joint. Tighten until bleeding stops and the distal pulse is gone.",
          "Write the time of application on the tourniquet, tape, or the casualty's forehead as TK plus the time.",
          "Keep the casualty warm, still, and lying down. Reassess every few minutes. Treat for shock.",
        ],
      },
      {
        heading: "Improvised tourniquet",
        body: [
          "A usable improvised tourniquet needs a band at least 4–5 cm (1.5–2 inches) wide and a windlass. Narrow cord, wire, or shoelaces cut into tissue and fail.",
        ],
        steps: [
          "Wrap a folded triangular bandage, shirt sleeve, or strip of cloth twice around the limb above the wound.",
          "Tie a half-knot, place a rigid stick, tool handle, or tent peg on the knot, and tie a second knot over it.",
          "Twist the windlass until bleeding stops. Secure the windlass so it cannot unwind.",
          "If one improvised tourniquet fails, place a second one just above the first. Do not stack them on the same spot loosely.",
        ],
        callouts: [
          {
            kind: "improvised",
            title: "IMPROVISED ALTERNATIVE",
            text: "A ratcheting cargo strap or a blood-pressure cuff inflated above arterial pressure can work as a short-term tourniquet if it is wide enough and stays locked. Recheck constantly.",
          },
        ],
      },
      {
        heading: "After bleeding stops",
        bullets: [
          "Keep the tourniquet visible. Never cover it with a blanket or clothing.",
          "Note mental status, skin colour, and breathing. Pale, clammy, confused, or agitated means shock.",
          "Give nothing by mouth if surgery may be needed or the casualty is not fully alert.",
          "Evacuate urgently. Tourniquet time matters, but uncontrolled bleeding matters more.",
        ],
      },
    ],
  },
  {
    id: "act-cpr-choking",
    kind: "protocol",
    domain: "emergency",
    title: "CPR & Choking",
    summary:
      "Open the airway, start compressions for unresponsive casualties who are not breathing normally, and clear a severe airway obstruction.",
    severity: "critical",
    tags: ["cpr", "choking", "airway", "heimlich", "resuscitation"],
    minutes: 5,
    related: ["cpr-airway", "march-assessment"],
    sections: [
      {
        heading: "Unresponsive and not breathing normally",
        steps: [
          "Check response: tap the shoulders and shout. If there is no response, shout for help and send someone for an AED and emergency services if any exist.",
          "Open the airway with a head-tilt chin-lift. If you suspect spinal injury, use a jaw thrust while keeping the head still, but airway comes first.",
          "Look, listen, and feel for normal breathing for no more than 10 seconds. Occasional gasps are not normal breathing.",
          "If not breathing normally, start CPR on a firm surface. Place the heel of one hand on the centre of the chest, other hand on top, arms straight.",
          "Compress at 100–120 per minute, 5–6 cm deep in an adult, allowing full recoil. Give 30 compressions.",
          "If trained and willing, give 2 rescue breaths after opening the airway, each over about 1 second, watching for chest rise. If unwilling or unable, continue hands-only compressions.",
          "Use an AED as soon as it arrives. Follow the prompts. Resume compressions immediately after any shock.",
          "Continue until the person shows signs of life, trained help takes over, you are exhausted, or the scene becomes unsafe.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not delay compressions to search for a pulse unless you are trained and can do it in under 10 seconds. Do not stop CPR to 'see if it worked' for more than a few seconds.",
          },
        ],
      },
      {
        heading: "Child and infant differences",
        bullets: [
          "Child about 1 year to puberty: compress about 5 cm, one or two hands. Prefer 15:2 if two trained rescuers are present; otherwise 30:2.",
          "Infant under 1 year: two fingers or two-thumb encircling technique on the breastbone, about 4 cm deep. Cover mouth and nose for breaths.",
          "If alone with a child or infant, give about 2 minutes of CPR before leaving to get help, unless you can carry the child to a phone.",
        ],
      },
      {
        heading: "Severe choking",
        body: [
          "Mild choking: the person can cough or speak. Encourage coughing. Do not slap the back yet.",
          "Severe choking: cannot speak, cough, or breathe, or the cough is silent. Universal distress sign is clutching the throat.",
        ],
        steps: [
          "Stand behind the person. Give up to 5 sharp back blows between the shoulder blades with the heel of your hand, leaning them forward.",
          "If that fails, give up to 5 abdominal thrusts: fist above the navel, other hand over it, inward and upward.",
          "Alternate 5 back blows and 5 abdominal thrusts until the object clears or the person becomes unresponsive.",
          "If unresponsive, lower them to the ground and start CPR. Look in the mouth before breaths and remove an object only if you can see it and pick it out. Do not blind-sweep.",
          "Pregnant or very obese casualty: use chest thrusts instead of abdominal thrusts.",
          "Infant: 5 back blows face-down along your forearm, then 5 chest thrusts with two fingers on the breastbone. Never abdominal thrusts on an infant.",
        ],
      },
    ],
  },
  {
    id: "act-cold-heat",
    kind: "protocol",
    domain: "emergency",
    title: "Hypothermia & Heatstroke",
    summary:
      "Recognise life-threatening cold and heat illness and start field treatment immediately.",
    severity: "critical",
    tags: ["hypothermia", "heatstroke", "frostbite", "cooling", "rewarming"],
    minutes: 5,
    related: ["hypothermia-frostbite", "heat-illness"],
    sections: [
      {
        heading: "Hypothermia — theumbles",
        body: [
          "Suspect hypothermia with shivering, stumbling, mumbling, fumbling, or later apathy and collapse. Mild cases still shiver. Severe cases may stop shivering, become rigid, or appear dead. Handle gently: a cold heart is irritable.",
        ],
        steps: [
          "Get the person out of wind, water, and wet ground. Replace wet clothing with dry insulation, including a hat.",
          "Insulate from the ground. Wrap in a vapour barrier or sleeping bag. Add heat packs or warm water bottles to armpits, groin, and chest, with a cloth barrier so you do not burn numb skin.",
          "If fully alert and able to swallow, give warm sweet drinks and calories. No alcohol.",
          "If confused, drowsy, or not shivering, treat as severe: keep horizontal, minimise movement, do not give food or drink, and evacuate. Do not put them in a hot bath in the field.",
          "Check breathing. If not breathing normally, start CPR. Continue longer than usual; hypothermic casualties have survived prolonged resuscitation.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not rub frostbitten or hypothermic limbs. Do not give alcohol. Do not assume death until the casualty is warm and still unresponsive, unless injuries are obviously incompatible with life.",
          },
        ],
      },
      {
        heading: "Heatstroke — cool first",
        body: [
          "Heatstroke is a core-temperature emergency: hot skin, altered mental status, collapse, seizures, or stopped sweating. Heat exhaustion is milder: heavy sweating, weakness, nausea, headache, still mostly clear thinking.",
        ],
        steps: [
          "Move to shade. Strip excess clothing.",
          "Cool aggressively: immerse in cool water if safe, or drench skin and fan vigorously. Ice packs to neck, armpits, and groin help. Target rapid cooling; do not wait for a thermometer if the person is confused.",
          "If fully alert, give cool water or oral rehydration. If confused or vomiting, give nothing by mouth.",
          "Stop cooling immersion once mental status improves and the person is no longer burning hot, to avoid overshooting into hypothermia.",
          "Evacuate. Heatstroke can damage brain, kidneys, and clotting even after the person seems better.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "Heat exhaustion usually improves with rest, shade, and fluids within about 30 minutes. If it does not, or mental status changes, treat as heatstroke.",
          },
        ],
      },
    ],
  },
  {
    id: "act-fallout",
    kind: "protocol",
    domain: "emergency",
    title: "Fallout Shelter & the 7-10 Rule",
    summary:
      "After a nuclear detonation, fallout radiation falls quickly. Shelter immediately, stay shielded, and use the 7-10 rule to judge when exposure drops.",
    severity: "critical",
    tags: ["fallout", "nuclear", "7-10", "shelter", "radiation"],
    minutes: 4,
    related: ["nuclear-fallout", "cbrn-basics"],
    sections: [
      {
        heading: "Immediate actions",
        steps: [
          "If you see a brilliant flash, drop flat, face down, cover exposed skin, and stay down until the blast wave passes. Do not look at the fireball.",
          "Get inside the heaviest building available within minutes. Fallout begins arriving after a delay that depends on distance and wind; you may have minutes to tens of minutes.",
          "Go to the centre of the middle floors of a large masonry or concrete building, or a basement corner with the most mass between you and the roof and outside walls. Stay away from windows.",
          "Seal obvious gaps only after you are shielded. Bring water, radio, sanitation bags, and any potassium iodide you already have. Do not go back outside for supplies once fallout is arriving.",
          "Remove outer clothing if you were outside after fallout arrived. Bag it. Wipe or wash exposed skin and hair with water. Do not scrub harshly.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "The first hours and first day carry the highest fallout dose rate. A poor shelter entered immediately beats a perfect shelter reached after an hour outdoors in heavy fallout.",
          },
        ],
      },
      {
        heading: "The 7-10 rule",
        body: [
          "For fallout from a nuclear detonation, radiation intensity falls roughly by a factor of 10 for every 7-fold increase in time after the explosion. If the dose rate at 1 hour after detonation is taken as the reference:",
        ],
        table: {
          headers: ["Time after detonation", "Approximate dose rate remaining"],
          rows: [
            ["1 hour", "100% (reference)"],
            ["7 hours", "about 10%"],
            ["49 hours (about 2 days)", "about 1%"],
            ["2 weeks", "about 0.1%"],
          ],
        },
        bullets: [
          "This is a rule of thumb for mixed fission fallout, not a personal dosimeter. Local hot spots, rain-out, and shelter quality change the actual dose.",
          "Stay sheltered at least 24 hours, and preferably 48–72 hours or longer if official advice or a meter says the outside rate is still high.",
          "Short, necessary trips are less dangerous after the first two days than in the first hours, but minimise time outside and brush dust off before re-entering.",
        ],
      },
      {
        heading: "Protection factor basics",
        body: [
          "Protection factor (PF) is how much a shelter reduces dose compared with standing unprotected outside. A PF of 40 means you receive about 1/40th of the outside dose. Mass and distance are what matter: packed earth, concrete, brick, books, and water containers all count. Windows and light wood walls do not.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "A basement corner with earth against the walls, plus extra mass overhead from furniture, soil, or books on the floor above, is a practical expedient shelter. Keep ventilation; sealing is secondary to shielding for fallout.",
          },
        ],
      },
    ],
  },
  {
    id: "act-water",
    kind: "protocol",
    domain: "emergency",
    title: "Emergency Water Purification",
    summary:
      "Make the clearest available water safer with settling, filtration, boiling, or unscented bleach when no other treatment is available.",
    severity: "critical",
    tags: ["water", "bleach", "boiling", "purification", "hydration"],
    minutes: 4,
    related: ["chemical-purification", "boiling-water", "filtration"],
    sections: [
      {
        heading: "Priority order",
        steps: [
          "Choose the clearest source you can: spring, rain, fast stream mid-channel, or stored building water. Avoid water with chemical films, fuel smell, dead animals, or algal scum.",
          "Settle cloudy water for 30–60 minutes, then pour off the clear top through a cloth, coffee filter, or sand-and-charcoal filter.",
          "Disinfect. Boiling is the most reliable field method for pathogens. Chemical treatment or SODIS is the backup when fuel is scarce.",
          "Store treated water in a clean, covered container. Use a dedicated dipper or pour spout so hands do not recontaminate it.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Boiling and bleach do not remove fuel, pesticides, heavy metals, or radioactive fallout dissolved or suspended in water. Distillation or a known safe stored supply is required for chemical or radiological contamination.",
          },
        ],
      },
      {
        heading: "Boil",
        bullets: [
          "Bring water to a rolling boil for 1 minute.",
          "At altitudes above about 2,000 m (6,500 ft), boil for 3 minutes.",
          "If fuel is short, a rolling boil is still better than no treatment. Cover and cool without dipping dirty cups.",
        ],
      },
      {
        heading: "Unscented household bleach",
        body: [
          "Use only regular, unscented sodium hypochlorite bleach. Do not use splash-less, scented, or colour-safe products. The label percentage matters. After dosing, mix and wait at least 30 minutes. The water should have a slight chlorine smell; if not, repeat the dose and wait another 15 minutes.",
        ],
        table: {
          headers: ["Water volume", "6% bleach, clear", "6% bleach, cloudy", "8.25% bleach, clear", "8.25% bleach, cloudy"],
          rows: [
            ["1 litre / 1 quart", "2 drops", "4 drops", "2 drops", "4 drops"],
            ["4 litres / 1 gallon", "8 drops (⅛ tsp)", "16 drops (¼ tsp)", "6 drops", "12 drops"],
            ["20 litres / 5 gallons", "½ tsp", "1 tsp", "⅓ tsp", "⅔ tsp"],
          ],
        },
        callouts: [
          {
            kind: "note",
            title: "NOTE",
            text: "Household droppers vary. When a measuring spoon is available, prefer the teaspoon measures for larger volumes. Use the Water tool in this app for exact drops by volume and clarity.",
          },
        ],
      },
    ],
  },
  {
    id: "act-storm-quake",
    kind: "protocol",
    domain: "emergency",
    title: "Immediate Storm & Earthquake Action",
    summary:
      "Protect life in the first minutes of an earthquake, tsunami warning, tornado, flood, or violent storm.",
    severity: "critical",
    tags: ["earthquake", "tsunami", "tornado", "flood", "storm"],
    minutes: 4,
    related: ["earthquake", "tsunami", "hurricane-tornado", "flood"],
    sections: [
      {
        heading: "Earthquake",
        steps: [
          "Drop, Cover, and Hold On. Get under a sturdy table if you can, protect head and neck, and hold on until shaking stops.",
          "If in bed, stay there and cover your head with a pillow. If outdoors, move away from buildings, trees, and power lines, then drop.",
          "If driving, pull over away from overpasses and wires, and stay in the vehicle.",
          "After shaking, expect aftershocks. Check for injuries and fire. If you smell gas or hear hissing, shut the gas off only if you know how and it is safe. Leave damaged buildings.",
          "If you are near the coast and shaking is strong or lasts long, move inland or to high ground immediately. Do not wait for an official siren.",
        ],
      },
      {
        heading: "Tsunami",
        steps: [
          "Natural warning signs are strong or long shaking, a sudden rise or fall of the sea, or a loud roar from the ocean. Treat any of these as a warning.",
          "Move to high ground or as far inland as possible on foot if roads are jammed. A multi-storey reinforced concrete building may be a vertical evacuation option only if high ground is unreachable.",
          "Stay away until authorities or repeated observations confirm the threat has passed. The first wave is often not the largest, and dangerous waves can continue for hours.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Never go to the shore to watch a tsunami. The water can arrive faster than you can run back.",
          },
        ],
      },
      {
        heading: "Tornado, flood, and violent storm",
        bullets: [
          "Tornado: go to a basement or an interior room on the lowest floor, away from windows. Cover your head. Do not shelter under a highway overpass. If caught in a vehicle and you cannot reach a building, lie flat in a low ditch only if flood and traffic risk allow; otherwise keep the belt on and duck below the windows.",
          "Flash flood: move to higher ground immediately. Do not walk or drive through moving water. About 15 cm (6 inches) of fast water can knock an adult down; about 30–60 cm (1–2 feet) can float many vehicles.",
          "Thunderstorm: if you hear thunder, go indoors or into a hard-topped vehicle. Avoid lone trees, open ridges, and water.",
          "After any of these events, stay clear of downed lines, damaged structures, and contaminated floodwater.",
        ],
      },
    ],
  },
];
