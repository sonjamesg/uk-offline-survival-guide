import type { Article } from "./types";

export const prolongedCareGuide: Article = {
  id: "prolonged-field-care",
  kind: "guide",
  domain: "medicine",
  title: "Prolonged Field Care & Vital Signs Checklist",
  summary:
    "How to watch a casualty for hours or days when no ambulance is coming: pulse, breathing, capillary refill, AVPU, urine, oral rehydration, wound irrigation, and an improvised stretcher.",
  severity: "critical",
  tags: ["prolonged field care", "vital signs", "ors", "avpu", "stretcher", "grid down"],
  minutes: 8,
  related: ["shock", "ors-recipe", "march-assessment"],
  sections: [
    {
      heading: "If a signal returns",
      body: [
        "Call 999 or 112 as soon as any phone or radio can reach help. Give the location first, then what happened and what you have already done. The checks below are for the hours when no ambulance is coming.",
      ],
    },
    {
      heading: "Pulse",
      steps: [
        "Use two fingers, not your thumb. On a conscious adult, feel the radial pulse at the thumb side of the wrist.",
        "If the wrist pulse is weak, feel the carotid pulse at the side of the neck, one side at a time, for no more than 10 seconds.",
        "Count beats for 30 seconds and double the number. A normal adult resting pulse is often about 60–100. A fast, weak pulse with pale clammy skin suggests shock.",
        "Write the number and the time.",
      ],
    },
    {
      heading: "Breathing rate",
      steps: [
        "Watch the chest rise. Count for 30 seconds and double it. Do not tell the person you are counting, or they may change their breathing.",
        "A normal adult at rest is often about 12–20 breaths a minute. Fast breathing, noisy breathing, or breathing that is getting harder is a danger sign.",
        "Occasional gasps are not normal breathing. If there is no normal breathing, start CPR.",
      ],
    },
    {
      heading: "Capillary refill",
      steps: [
        "Press a fingernail or the centre of the breastbone for 5 seconds, then release.",
        "Colour should return within 2 seconds. A slower refill, with cold pale skin, supports shock or poor circulation.",
        "Cold weather alone can slow refill. Read it together with pulse, breathing, and alertness.",
      ],
    },
    {
      heading: "AVPU alertness",
      bullets: [
        "A — Alert. The person is awake and aware.",
        "V — Voice. They respond only when you speak.",
        "P — Pain. They respond only to a painful stimulus, such as a firm trap squeeze.",
        "U — Unresponsive. They do not respond. Open the airway and check breathing.",
        "Any fall from Alert toward Unresponsive is an emergency. Write the letter and the time.",
      ],
    },
    {
      heading: "Urine and hydration",
      steps: [
        "Ask when they last passed urine, and look at the colour if you can do so decently.",
        "Pale urine every few hours is reassuring. Dark urine, very little urine, or no urine for many hours means dehydration, shock, or kidney stress.",
        "If they are fully alert and the condition allows drinking, give oral rehydration in small frequent sips.",
        "Nil by mouth if they are drowsy, vomiting repeatedly, have severe abdominal pain, a head injury with drowsiness, or a suspected stroke.",
      ],
      callouts: [
        {
          kind: "improvised",
          title: "ORAL REHYDRATION",
          text: "1 litre of clean water, 6 level teaspoons of sugar, and ½ level teaspoon of salt. Stir until dissolved. Taste should be no saltier than tears. A packaged oral rehydration sachet is better if you have one.",
        },
      ],
    },
    {
      heading: "Wound irrigation saline",
      steps: [
        "Boil clean water and let it cool until it is comfortable on your wrist.",
        "Add 1 level teaspoon of salt per litre. This is a wound rinse, not a drink.",
        "Pour or squirt the fluid through the wound until grit is gone. Do not use this mix as an intravenous fluid.",
      ],
    },
    {
      heading: "What to write every 15–30 minutes",
      checklist: [
        "Time",
        "Pulse",
        "Breaths per minute",
        "AVPU",
        "Skin warmth and colour",
        "Capillary refill",
        "Urine colour and whether they passed urine",
        "What you gave: pressure, tourniquet time, sugar, oral rehydration, cooling, or rewarming",
        "Any change: new confusion, bleeding, vomiting, or breathing difficulty",
      ],
    },
    {
      heading: "Turning and warmth",
      bullets: [
        "Keep the casualty off cold ground. Hypothermia kills injured people even indoors.",
        "If they are bedbound and the spine is not injured, turn them every 2 hours and pad heels, hips, and the base of the spine.",
        "Keep the airway clear after every turn. Recheck a splint, tourniquet, or chest seal after moving.",
      ],
    },
    {
      heading: "Improvised stretcher carry",
      steps: [
        "Use a door, shutter, or two poles threaded through a blanket or coats. Test the carry with a healthy person first if you can.",
        "Pad the head and bony points. Strap or wrap the casualty so they cannot roll off. Leave a tourniquet or wound visible.",
        "Carry feet first going uphill and head first going downhill, unless the injury requires otherwise. Keep the airway visible to one carrier.",
        "For a suspected spinal injury, log-roll onto the stretcher as a unit and keep the head in line.",
        "Stop every few minutes to recheck breathing, bleeding, and warmth.",
      ],
    },
  ],
};
