import type { Article } from "./types";

export const v6MedicalGuides: Article[] = [
  {
    id: "improvised-splints-stretchers",
    kind: "guide",
    domain: "medicine",
    title: "Improvised Splints, Slings, Stretchers & Carries",
    summary:
      "Immobilise a limb with a branch or cardboard splint, support an arm in a sling, and move a casualty on a pole-and-jacket stretcher without making the injury worse.",
    severity: "high",
    tags: ["splint", "sling", "stretcher", "carry", "fracture", "casualty"],
    minutes: 12,
    related: ["fractures-splinting", "march-assessment", "hemorrhage-control", "mountain-moorland-cliff"],
    sections: [
      {
        heading: "Before you move anyone",
        callouts: [
          {
            kind: "critical",
            title: "SPINE AND BREATHING FIRST",
            text: "Control severe bleeding and keep the airway open before you splint. If a fall, a road crash, or a head injury may have damaged the neck or back, do not sit the person up or walk them out unless they are in immediate danger. Call 999.",
          },
        ],
        steps: [
          "Check circulation beyond the injury: colour, warmth, and feeling in fingers or toes. Check again after splinting.",
          "Remove rings before swelling traps them.",
          "Pad every splint. A hard stick on bare skin causes new injuries.",
          "Splint the joint above and the joint below a suspected break.",
        ],
      },
      {
        heading: "Splints and slings",
        steps: [
          "Leg: tie the injured leg to the uninjured leg if you have nothing else, with padding between the knees and ankles. A better splint is two padded boards or folded cardboard either side, tied above and below the break, not on it.",
          "Arm: support the forearm across the chest in a triangular bandage or a shirt. A folded magazine or a stick can steady the forearm.",
          "Do not try to straighten a deformed joint. Splint it in the position you find it.",
          "If fingers or toes become pale, blue, numb, or cold after tying, loosen the ties. The splint must not cut off blood.",
        ],
      },
      {
        heading: "Pole-and-jacket stretcher",
        diagram: "pole-stretcher",
        steps: [
          "Use two strong poles about 2 m long. Turn two or three jackets inside out, push the poles through the sleeves, and zip or button the jackets so the cloth forms a bed.",
          "Test the stretcher with a healthy person before you lift the casualty.",
          "Lift together, keep the casualty level, and walk in step. The person at the feet usually walks first so the casualty can see where they are going, unless the slope makes the head-end person the guide.",
          "On a slope, keep the casualty’s head uphill where possible, unless a clinician or rescue team directs otherwise.",
        ],
      },
      {
        heading: "Carries",
        bullets: [
          "One-person drag: only for a short move out of immediate danger, pulling along the line of the body, supporting the head.",
          "One-person carry: a conscious lighter casualty may be carried on the back. This is exhausting and risks a fall.",
          "Two-person seat: four hands locked under the thighs and behind the back, only if the casualty can hold on and has no suspected spine injury.",
          "Stop often. A dropped casualty is a second emergency.",
        ],
      },
    ],
  },
  {
    id: "eye-ear-nose-emergencies",
    kind: "guide",
    domain: "medicine",
    title: "Eye, Ear & Nose Emergencies",
    summary:
      "Irrigate a chemical splash, recognise snow blindness, stop a nosebleed, and know when a foreign body in the ear or nose needs a clinician rather than tweezers.",
    severity: "high",
    tags: ["eye", "chemical splash", "snow blindness", "nosebleed", "ear", "foreign body"],
    minutes: 11,
    related: ["wound-care", "uk-dangerous-wildlife", "uk-emergency-help", "burns"],
    sections: [
      {
        heading: "Eyes",
        callouts: [
          {
            kind: "critical",
            title: "CHEMICAL IN THE EYE",
            text: "Start rinsing immediately with clean water and keep rinsing for at least 20 minutes. Hold the lids open. Call 999. Do not wait to find a special eyewash. Do not put herbal washes in the eye.",
          },
        ],
        steps: [
          "Loose grit: blink, or rinse with clean water from the inner corner outward. Do not rub.",
          "An object stuck in the eyeball must not be pulled out. Cover both eyes loosely so the injured eye moves less, and get emergency help.",
          "Snow blindness and welder’s flash: gritty, watering, light-hating eyes hours after bright snow or arc light. Rest in a dark place, use cool compresses, and seek medical advice. Wear eye protection on snow and when welding.",
          "Covering both eyes leaves the person dependent on a guide. Explain each step.",
        ],
      },
      {
        heading: "Nosebleeds",
        steps: [
          "Sit the person up and lean them forward, not back. Pinch the soft part of the nose for 10 to 15 minutes without releasing to check.",
          "A cold compress on the nose can help. Do not pack the nose with tissue and leave it there.",
          "Seek help if bleeding lasts more than 20 to 30 minutes, follows a blow to the head, or the person takes blood-thinning medicine.",
          "A clear watery fluid from the nose after a head injury may be spinal fluid. That is a 999 emergency.",
        ],
      },
      {
        heading: "Ears and a blocked nose",
        bullets: [
          "Do not poke cotton buds, pins, or tweezers into an ear. You can drive an object deeper or pierce the drum.",
          "An insect in the ear: if the person is calm, a little olive oil may float it out. Get help if pain is severe.",
          "A child with a bead in the nose may be helped by blowing the other nostril only if they understand and the object is visible. If not, seek help. Do not push it further.",
          "Sudden hearing loss, a blow to the ear with dizziness, or fluid from the ear after a head injury needs urgent medical care.",
        ],
      },
    ],
  },
  {
    id: "burns-frostbite-trench-foot",
    kind: "guide",
    domain: "medicine",
    title: "Burns, Frostbite & UK Trench or Immersion Foot",
    summary:
      "Cool burns, estimate area with the rule of nines, rewarm frostbite without rubbing, and prevent the wet-cold foot injuries common in British winters.",
    severity: "critical",
    tags: ["burns", "rule of nines", "frostbite", "trench foot", "immersion foot", "rewarming"],
    minutes: 12,
    related: ["burns", "hypothermia-frostbite", "wound-care", "clothing-layering"],
    sections: [
      {
        heading: "Burns",
        diagram: "rule-of-nines",
        steps: [
          "Stop the burning. Cool the burn with cool running water for 20 minutes. Do not use ice, butter, or toothpaste.",
          "Remove jewellery near the burn before swelling starts, unless it is stuck to the skin.",
          "Cover loosely with clean cling film or a clean non-fluffy cloth.",
          "The rule of nines estimates adult burn area: each arm 9%, each leg 18%, front of the trunk 18%, back 18%, head 9%, groin 1%. A child’s head is a larger share.",
          "Call 999 for burns to the face, hands, feet, or genitals, burns that go all the way round a limb, electrical or chemical burns, smoke inhalation, and any burn larger than the casualty’s palm.",
        ],
      },
      {
        heading: "Frostbite",
        steps: [
          "Frostbitten skin is pale, waxy, hard, or numb. Get the person out of the wind.",
          "Rewarm only if the tissue will not freeze again. A thaw that refreezes does more damage.",
          "Use body heat or warm water around 37 to 39°C, not a fire, radiator, or boiling water. The numb part cannot feel a burn.",
          "Do not rub, massage, or walk on frostbitten feet if you can avoid it.",
          "Blisters and black skin need medical care. Frostbite and hypothermia often arrive together.",
        ],
      },
      {
        heading: "Trench foot and immersion foot",
        body: [
          "Trench foot comes from days of cold, wet feet, even above freezing. It is a British winter injury, not only a wartime story. Immersion foot is the same family of injury after long wet exposure.",
        ],
        steps: [
          "Prevent it: keep spare dry socks, change them, dry boots overnight if you can, and do not sleep in soaked footwear.",
          "Early signs are numb, pale, or mottled feet that then swell and hurt as they warm.",
          "Dry the feet gently, warm them gradually, and elevate them. Do not rub hard or burst blisters.",
          "Do not put the casualty straight back into wet boots if any dry option exists.",
          "Severe pain, black skin, or infection needs medical care.",
        ],
      },
    ],
  },
  {
    id: "infectious-isolation-sickroom",
    kind: "guide",
    domain: "medicine",
    title: "Infectious Disease Isolation & a Home Sickroom",
    summary:
      "Set up a quarantine room, nurse with barriers, dilute household bleach for surfaces, and keep a fever and hydration log.",
    severity: "high",
    tags: ["isolation", "quarantine", "sickroom", "bleach", "fever", "infection"],
    minutes: 12,
    related: ["pandemic", "offgrid-hygiene-care", "ors-recipe", "sanitation"],
    sections: [
      {
        heading: "The room",
        diagram: "sickroom",
        steps: [
          "Choose one room with a door, ideally with a window that can open. Move the sick person there if they can be moved safely.",
          "Keep one carer if you can. Other people stay out unless they are relieving that carer.",
          "Put a wash station, tissues, a lidded bin, and spare bedding in or just outside the room.",
          "Ventilate. Open the window when weather allows, without chilling the patient.",
        ],
      },
      {
        heading: "Barrier nursing",
        steps: [
          "Wash hands before and after care, and after handling bedding or a mask.",
          "Wear gloves if you have them for body fluids. A cloth mask reduces droplets. Neither replaces handwashing.",
          "Keep the patient’s cups, plates, and towels separate. Wash them in hot soapy water.",
          "Bag laundry and wash it hot if fuel allows. Do not shake dirty bedding.",
          "The carer watches their own health. A sick carer needs a replacement.",
        ],
      },
      {
        heading: "Bleach dilutions",
        body: [
          "Household bleach strength varies. Read the bottle. The figures below assume about 5% sodium hypochlorite. If the bottle is weaker, use more bleach. Mix fresh each day. Never mix bleach with vinegar, ammonia, or other cleaners.",
        ],
        table: {
          headers: ["Job", "Target", "If bleach is 5%", "Notes"],
          rows: [
            ["Ordinary surfaces", "About 0.1% chlorine", "20 ml bleach in 1 litre of water", "Clean dirt off first, then wipe and leave wet briefly"],
            ["Blood or body-fluid spill", "About 1% chlorine", "200 ml bleach in 1 litre of water", "Wear gloves. Cover the spill, then clean"],
            ["Hand rinse", "Do not use bleach on skin", "Soap and water", "Bleach burns skin and eyes"],
          ],
        },
        callouts: [
          {
            kind: "critical",
            title: "NEVER MIX BLEACH",
            text: "Bleach plus vinegar, descaler, or ammonia releases toxic gas. Use bleach on its own, in a ventilated room, and keep it away from children.",
          },
        ],
      },
      {
        heading: "Fever and fluid log",
        bullets: [
          "Write the time, temperature if you have a thermometer, drinks taken, urine passed, medicines given, and any new symptom.",
          "Oral rehydration is for diarrhoea and vomiting. The ORS recipe is the drinking mix. Do not invent a stronger salt drink.",
          "Call for medical help for a stiff neck, a rash that does not fade under a glass, breathing difficulty, confusion, a seizure, or a baby who is hard to wake.",
          "In the UK use NHS 111, or 999 for an emergency. In Ireland use the HSE urgent routes or 112 / 999.",
        ],
      },
    ],
  },
  {
    id: "chronic-conditions-no-pharmacy",
    kind: "guide",
    domain: "medicine",
    title: "Managing Chronic Conditions Without Pharmacies",
    summary:
      "Emergency actions for asthma, diabetes, epilepsy, anaphylaxis, and high blood pressure when the usual pharmacy is shut, without inventing substitute medicines.",
    severity: "critical",
    tags: ["asthma", "diabetes", "insulin", "epilepsy", "anaphylaxis", "hypertension"],
    minutes: 14,
    related: ["medicines-no-supply", "insulin-no-supply", "critical-medicines", "bites-stings-anaphylaxis"],
    sections: [
      {
        heading: "The rule",
        callouts: [
          {
            kind: "critical",
            title: "NO HOMEMADE REPLACEMENTS",
            text: "Herbs, diets, and kitchen chemistry do not replace insulin, epilepsy medicine, heart medicine, steroids, or adrenaline. Protect the supply you have, use emergency NHS or HSE routes while they exist, and treat the crisis in front of you.",
          },
        ],
        bullets: [
          "Keep a written list of each person’s conditions, medicines, doses, and allergies.",
          "Do not stop a cannot-miss medicine suddenly just to stretch a last pack, unless a clinician has given that plan.",
          "Illness, dehydration, cold, and missed meals change how these conditions behave.",
        ],
      },
      {
        heading: "Asthma",
        steps: [
          "Sit the person upright. Help them use their reliever inhaler if they have it. A spacer, even a clean plastic bottle with a mouth hole, can help a puff reach the lungs.",
          "If there is no inhaler, keep them calm, warm, and away from smoke, cold air, and triggers. This is support, not treatment.",
          "Call 999 if they cannot speak in sentences, the lips look blue, the reliever is not helping, or they are exhausted.",
        ],
      },
      {
        heading: "Diabetes",
        steps: [
          "Type 1 diabetes needs insulin. There is no homemade insulin. Read the insulin guide before supply fails.",
          "Keep insulin from freezing and from heat. A Frio-style wallet, or a sealed container in a cool zeer pot, can slow warming. Never let insulin freeze.",
          "A hypo: if the person is conscious and can swallow, give a sugary drink or glucose, then food. If they cannot swallow, do not put food in the mouth. Call 999.",
          "Ketoacidosis signs include thirst, vomiting, abdominal pain, deep sighing breaths, fruity breath, and drowsiness. Call 999.",
        ],
      },
      {
        heading: "Epilepsy, anaphylaxis, and blood pressure",
        bullets: [
          "Seizure: move hard objects away, cushion the head, do not restrain, and do not put anything in the mouth. Time it. After the seizure, recovery position if they are breathing. Call 999 if it lasts more than 5 minutes, repeats, or they are injured or pregnant.",
          "Anaphylaxis: adrenaline auto-injector if prescribed and available, then 999. Lay the person flat with legs raised unless breathing is easier sitting up. A second dose may be needed if help is delayed and the packet allows it.",
          "High blood pressure: do not stop remaining tablets abruptly. Reduce salt if food allows, keep warm, and avoid sudden exertion. Chest pain, severe headache, weakness on one side, or confusion is a 999 call.",
          "A person on long-term steroids who is vomiting or cannot keep tablets down can become dangerously ill. Seek urgent medical help.",
        ],
      },
    ],
  },
  {
    id: "wound-closure-sterilisation",
    kind: "guide",
    domain: "medicine",
    title: "Wound Closure, Sterilisation & Antiseptics",
    summary:
      "Know when a wound must stay open, close a clean cut with strips, sterilise tools by boiling or steam, and mix 0.9% saline for irrigation.",
    severity: "high",
    tags: ["wound", "steri-strip", "saline", "sterilise", "antiseptic", "stitches"],
    minutes: 12,
    related: ["wound-care", "hemorrhage-control", "boiling-water", "fishhook-splinter-removal"],
    sections: [
      {
        heading: "When not to close a wound",
        callouts: [
          {
            kind: "critical",
            title: "LEAVE DIRTY WOUNDS OPEN",
            text: "Do not close animal bites, human bites, deep punctures, dirty farm wounds, or wounds that are already infected. Closing them traps bacteria. Irrigate, cover, and get medical help. Tetanus risk rises with dirty wounds.",
          },
        ],
        bullets: [
          "A clean, shallow cut with edges that sit together can be closed with strips after it is cleaned.",
          "A gaping wound, a wound over a joint, or a wound that will not stop bleeding needs professional closure.",
          "Do not use super glue deep inside a wound. Skin glue, if you have proper medical glue, is only for clean, dry edges.",
        ],
      },
      {
        heading: "Clean and close a simple cut",
        steps: [
          "Wash your hands. Press on the wound to stop bleeding.",
          "Irrigate with clean water or 0.9% saline. Pick out visible dirt. Do not scrub a deep wound raw.",
          "Dry the surrounding skin. Bring the edges together and place Steri-Strips or butterfly strips across the cut, not along it.",
          "Cover with a clean dressing. Change it if it soaks through or smells foul.",
          "Watch for spreading redness, swelling, pus, red lines, fever, or increasing pain.",
        ],
      },
      {
        heading: "0.9% saline",
        steps: [
          "Wash a litre measure and a container. Boil 1 litre of water and let it cool until it is safe to handle but still recently boiled.",
          "Dissolve 9 g of ordinary salt in that litre. If you have no scales, 9 g is about one and a half level teaspoons of fine salt, but spoons vary. Weighing is better.",
          "Use this mix to rinse wounds and to rinse grit from skin. Label the bottle and the date.",
          "This is not oral rehydration solution. Do not drink it as a treatment for diarrhoea. Use the ORS recipe for drinking.",
          "Make a fresh batch daily. A cloudy or dirty bottle is not sterile.",
        ],
      },
      {
        heading: "Sterilising tools",
        steps: [
          "Scrub instruments first. Sterilising does not remove dried blood and dirt.",
          "Boil metal tools for at least 10 minutes once the water is boiling, then lift them out without touching the working ends.",
          "Steam: a covered pot with a rack above the water, steaming for 20 minutes, is useful for items that should not sit in rolling water. Let them dry covered.",
          "Flame a needle only as a last resort, then let it cool. Flame does not clean off dirt.",
          "Store sterile tools wrapped in clean cloth. Once touched, they are no longer sterile.",
        ],
      },
    ],
  },
  {
    id: "poisoning-carbon-monoxide",
    kind: "guide",
    domain: "medicine",
    title: "Poisoning, Carbon Monoxide & Smoke Inhalation",
    summary:
      "What to do after a poisoning, when never to induce vomiting, and how to get someone out of carbon monoxide or smoke and into the recovery position.",
    severity: "critical",
    tags: ["poisoning", "carbon monoxide", "smoke", "activated charcoal", "recovery position"],
    minutes: 12,
    related: ["indoor-heating-carbon-monoxide", "chemical-plume-shelter", "cpr-airway", "uk-emergency-help"],
    sections: [
      {
        heading: "Poisoning",
        callouts: [
          {
            kind: "critical",
            title: "DO NOT INDUCE VOMITING",
            text: "Do not make someone vomit after bleach, petrol, acids, alkalis, or a foaming cleaner. The chemical burns again on the way up. Do not give salt water. Call 999, or NHS 111 if the person is well and you need advice.",
          },
        ],
        steps: [
          "Move the person away from the poison if it is safe for you. Keep the container or plant for identification.",
          "If they are awake and the poison was swallowed, follow the call handler. Small sips of water may be advised for some swallowed poisons. Do not invent a home antidote.",
          "Activated charcoal is a hospital and poison-service treatment for some swallowed poisons. Use it only if a clinician or poison adviser tells you to. It does not bind every poison, and it is dangerous if the person cannot protect their airway.",
          "If the person is drowsy, fit, or unconscious but breathing, recovery position and 999. If they are not breathing, start CPR.",
          "UK poisons advice for clinicians comes through the National Poisons Information Service. The public route is 999 or NHS 111. In Ireland, the public emergency number is 112 or 999.",
        ],
      },
      {
        heading: "Carbon monoxide",
        body: [
          "Carbon monoxide comes from faulty fires, BBQs, generators, and blocked flues. It has no reliable smell. Headache, dizziness, nausea, and confusion in more than one person, or in people and pets together, is a warning.",
        ],
        steps: [
          "Get everyone into fresh air at once. Do not stop to open every window if that delays escape.",
          "Call 999. Say you suspect carbon monoxide.",
          "Do not go back in for belongings. Do not relight the appliance.",
          "A person who feels better in fresh air still needs medical assessment. CO poisoning can harm after the headache fades.",
        ],
      },
      {
        heading: "Smoke inhalation",
        steps: [
          "Get the person out of the smoke. Stay low if you must pass through it, and do not enter a burning building without rescue training.",
          "Look for soot around the nose or mouth, a hoarse voice, cough, and singed nasal hair. Airway swelling can worsen after the fire.",
          "Give oxygen only if trained and equipped. Otherwise keep them sitting up if they are conscious and struggling to breathe.",
          "Call 999 for any significant smoke exposure, especially in a child, or if breathing becomes harder.",
          "Burns and smoke often come together. Cool burns while you wait for help.",
        ],
      },
    ],
  },
  {
    id: "fishhook-splinter-removal",
    kind: "guide",
    domain: "medicine",
    title: "Fishhook, Deep Splinter & Foreign-Body Removal",
    summary:
      "Remove a shallow barbed fishhook with the string-yank method, take out splinters and thorns, and recognise tetanus warning signs.",
    severity: "high",
    tags: ["fishhook", "splinter", "thorn", "tetanus", "foreign body"],
    minutes: 10,
    related: ["wound-care", "wound-closure-sterilisation", "improvised-fishing", "uk-emergency-help"],
    sections: [
      {
        heading: "When not to pull",
        callouts: [
          {
            kind: "warning",
            title: "EYE, FACE, OR DEEP HOOK",
            text: "Do not yank a hook that is in or near the eye, or deeply buried in the face, neck, or a joint. Cover it, stop it moving, and get emergency help.",
          },
        ],
      },
      {
        heading: "String-yank for a shallow barbed hook",
        steps: [
          "Use this only for a hook in skin, with the barb just under the surface, and only if help is not available.",
          "Loop fishing line or strong string around the bend of the hook, close to the skin.",
          "Press the eye of the hook down towards the skin so the barb disengages.",
          "Hold the skin steady. Yank the line sharply back along the line of the shank. The hook comes out the way it went in.",
          "Wash the wound, cover it, and watch for infection. A hook wound is dirty. Seek tetanus advice if immunisation is not up to date.",
        ],
      },
      {
        heading: "Splinters and thorns",
        steps: [
          "Wash the skin. Sterilise tweezers or a needle by boiling if you can.",
          "If the end sticks out, grip it and pull back along the angle it entered.",
          "If it is just under the skin, lift the skin over it with a sterile needle and grasp the end. Do not dig a deep hole.",
          "A deep splinter near a joint, a thorn that breaks off, or a wound that becomes hot and swollen needs medical care.",
          "Wash again and cover. Remove rings if a finger is swelling.",
        ],
      },
      {
        heading: "Tetanus signs",
        bullets: [
          "Tetanus can follow a dirty wound, a puncture, or a burn. It is prevented by immunisation, not by a herb.",
          "Warning signs include jaw stiffness, trouble swallowing, neck stiffness, muscle spasms, and spasms triggered by noise or touch.",
          "Those signs are a 999 emergency.",
          "While clinics exist, ask about a tetanus booster after a dirty wound if the last dose is old or unknown.",
        ],
      },
    ],
  },
];
