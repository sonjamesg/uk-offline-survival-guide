import type { Article } from "./types";

export const growingGuides: Article[] = [
  {
    id: "cornwall-fast-crops",
    kind: "guide",
    domain: "growing",
    title: "Ultra-Fast & No-Cook Crops for Mild Coasts",
    summary:
      "Sprouts, microgreens, radishes, salad leaves, spinach, sea beet, spring onions, and peas that crop quickly in a mild maritime garden.",
    severity: "routine",
    tags: ["cornwall", "radish", "microgreens", "sprouts", "salad", "peas", "sea beet"],
    minutes: 10,
    related: ["cornwall-staple-crops", "cornwall-growing-tactics", "zero-fire-cold-eating", "survival-gardening"],
    sections: [
      {
        heading: "Why fast crops matter here",
        body: [
          "Mild Atlantic and Irish Sea coasts can grow hardy leaves for much of the year, but a survival garden still needs food that arrives in days and weeks, not next autumn. Cornwall is one mild example. Start with crops you can eat raw if fuel is short.",
        ],
      },
      {
        heading: "Days to the plate",
        table: {
          headers: ["Crop", "Typical time", "How to eat"],
          rows: [
            ["Jar sprouts: mung, lentil, radish, broccoli, alfalfa", "4–6 days", "Raw after rinsing"],
            ["Microgreens", "7–14 days", "Raw, cut above the compost"],
            ["Radish", "21–28 days", "Roots and young leaves raw"],
            ["Rocket, mustard, mizuna, pak choi", "25–35 days", "Leaves raw or wilted"],
            ["Spinach, perpetual spinach, sea beet", "30–45 days", "Leaves; sea beet is salt-tolerant"],
            ["Spring onions and chives", "from sets or seed, weeks", "Raw flavour and greens"],
            ["Sugar snap and mangetout", "about 10–12 weeks", "Pods raw from the plant"],
          ],
        },
      },
      {
        heading: "Practical sowing",
        steps: [
          "Sow little and often. A 1 m strip of radish every two weeks beats one huge sowing that bolts.",
          "Use trays, buckets, or a sheltered bed. Wind shreds unprotected seedlings.",
          "Keep compost damp, not sodden. Coastal rain helps, but pots still dry in a salt wind.",
          "Harvest outer leaves so the plant keeps growing.",
          "Sea beet can be gathered from the plant library rules if you are not growing it; cultivated perpetual spinach is the garden stand-in.",
        ],
      },
    ],
  },
  {
    id: "cornwall-staple-crops",
    kind: "guide",
    domain: "growing",
    title: "High-Calorie & Year-Round Staples for Mild Coasts",
    summary:
      "Early potatoes, turnips, kohl rabi, beans, courgettes, kale, sprouting broccoli, and Jerusalem artichokes for calories through a mild coastal year.",
    severity: "routine",
    tags: ["potatoes", "kale", "beans", "artichokes", "cornwall", "calories"],
    minutes: 10,
    related: ["cornwall-fast-crops", "cornwall-growing-tactics", "survival-gardening", "food-preservation"],
    sections: [
      {
        heading: "Calories first",
        table: {
          headers: ["Crop", "Why it earns space", "Coastal note"],
          rows: [
            ["Early potatoes", "High calories per square metre", "Grow in ground, sacks, or buckets; earth up"],
            ["Turnips and kohl rabi", "Roots and tops", "Fast enough for a hungry gap"],
            ["Runner and French beans", "Protein and repeated picking", "Need a windproof support"],
            ["Courgettes", "Heavy summer yield", "Pick small; plants hate cold wind"],
            ["Kale and cavolo nero", "Winter leaves", "Stand through mild coastal winters"],
            ["Purple sprouting broccoli", "Late winter and spring spears", "A hungry-gap crop"],
            ["Jerusalem artichokes", "Perennial tubers", "Almost zero maintenance once established"],
          ],
        },
      },
      {
        heading: "Potatoes in sacks or ground",
        steps: [
          "Chit seed potatoes in a cool light place until short green shoots show.",
          "Plant in a trench, a sack, or a deep bucket with drainage holes.",
          "Cover shoots as they grow. Keep tubers buried so they do not green.",
          "Water in dry spells. A sack dries faster than open ground.",
          "Harvest earlies when the tops flower or when you need the food. Do not eat green tubers or sprouts.",
        ],
      },
      {
        heading: "Winter greens",
        bullets: [
          "Kale, cavolo nero, and purple sprouting broccoli are the reliable outdoor winter crops on mild British and Irish coasts.",
          "Net against pigeons. A hungry bird flock can strip a bed in a morning.",
          "Jerusalem artichokes spread. Give them a corner you can leave alone, and lift tubers as needed.",
        ],
      },
    ],
  },
  {
    id: "cornwall-growing-tactics",
    kind: "guide",
    domain: "growing",
    title: "Growing Tactics for Wind, Salt Spray & Wet Coasts",
    summary:
      "Windbreaks, salt-spray protection, rainwater, container calorie planning, and seed saving without power.",
    severity: "routine",
    tags: ["windbreak", "salt spray", "rainwater", "containers", "seed saving", "cornwall"],
    minutes: 9,
    related: ["cornwall-fast-crops", "cornwall-staple-crops", "rainwater", "survival-gardening"],
    sections: [
      {
        heading: "Wind and salt",
        bullets: [
          "A solid wall makes wind swirl. A permeable windbreak of mesh, willow, or a hedge slows wind without the turbulence.",
          "Salt spray burns soft leaves. Grow the tender crops on the sheltered side of a fence, hedge, or building.",
          "After a gale, rinse salt from leaves with stored rainwater if the plants look scorched.",
          "Stake beans and tall brassicas early. A coastal gale will flatten an unstaked row. Cornwall example: Newquay.",
        ],
      },
      {
        heading: "Water and small spaces",
        bullets: [
          "Atlantic coasts are wet, then suddenly dry in a spring wind. Store roof water in covered butts.",
          "Mulch beds to hold moisture. Water pots in the morning.",
          "A small garden should prioritise potatoes, beans, and cut-and-come-again leaves over novelty crops.",
          "Buckets and sacks let a yard or balcony grow potatoes and salad. Drainage holes are essential.",
        ],
      },
      {
        heading: "Seed saving without power",
        steps: [
          "Save seed from open-pollinated plants, not from F1 hybrids if you want the same crop next year.",
          "Let a few of the best plants flower and dry. Peas, beans, lettuce, and many brassicas can be saved with care.",
          "Dry seed fully on a plate indoors, then store it cool, dark, and dry in a labelled jar or paper packet.",
          "Potatoes are saved as tubers, not true seed. Keep a few healthy, unblemished tubers back for the next planting.",
        ],
      },
    ],
  },
  {
    id: "uk-mushroom-safety",
    kind: "guide",
    domain: "food",
    title: "UK Mushroom Safety",
    summary:
      "How to use the photographed fungi library, why the plant edibility test never applies to mushrooms, and which deadly lookalikes matter in Britain.",
    severity: "critical",
    tags: ["mushrooms", "fungi", "death cap", "foraging", "lookalikes"],
    minutes: 7,
    related: ["wild-edibles", "universal-edibility-test", "uk-coastal-foraging"],
    sections: [
      {
        heading: "The rule",
        body: [
          "Eat a wild mushroom only when you have identified it and its deadly lookalikes with certainty. There is no safe shortcut test. Cooking does not destroy amatoxins in a death cap, destroying angel, or funeral bell.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "If a meal of wild mushrooms is followed by vomiting, diarrhoea, or later jaundice, call 999. Keep a sample of the meal. Do not wait to see if symptoms pass.",
          },
        ],
      },
      {
        heading: "How to use the library",
        steps: [
          "Open the Fungi library and compare the photograph, habitat, gills or pores, stem base, and spore print.",
          "Dig up the whole stem. A volva sack points to a dangerous Amanita.",
          "Use the side-by-side comparison for field mushroom, yellow stainer, and death cap.",
          "If any feature disagrees, leave the mushroom.",
        ],
      },
    ],
  },
];
