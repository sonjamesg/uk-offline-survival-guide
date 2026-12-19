import type { Article } from "./types";

export const selfSufficiencyGuides: Article[] = [
  {
    id: "survival-gardening",
    kind: "guide",
    domain: "selfsufficiency",
    title: "High-Calorie Survival Gardening & Seed Saving",
    summary:
      "Grow calories first: potatoes, beans, maize, squash, and hardy greens, then save seed from open-pollinated plants.",
    severity: "routine",
    tags: ["gardening", "seeds", "calories", "potatoes"],
    minutes: 9,
    related: ["food-preservation", "composting-sanitation", "rainwater"],
    sections: [
      {
        heading: "Calorie crops",
        table: {
          headers: ["Crop", "Why it matters", "Note"],
          rows: [
            ["Potato", "High calories per area, stores well", "Do not eat green tubers or sprouts"],
            ["Dry beans", "Protein and storage", "Need cooking; save dry seed"],
            ["Maize / sweetcorn", "Calories and grain", "Plant in blocks for pollination"],
            ["Winter squash", "Calories and long storage", "Cure skins before storage"],
            ["Cabbage and kale", "Reliable greens", "Protect from caterpillars"],
          ],
        },
      },
      {
        heading: "Start small and dense",
        bullets: [
          "Use the sunniest ground. Improve soil with compost.",
          "Mulch to hold water. Water deeply rather than often.",
          "Stagger plantings so harvest is not a single glut.",
          "Protect seedlings from birds, slugs, and frost.",
        ],
      },
      {
        heading: "Seed saving",
        steps: [
          "Save seed from open-pollinated or heirloom plants, not from hybrids if you want the same crop next year.",
          "Let beans and peas dry on the plant. Shell and store dry.",
          "Ferment tomato seed briefly in water, rinse, and dry.",
          "Label every packet with crop, variety, and year.",
          "Store seed cool, dark, and dry.",
        ],
      },
    ],
  },
  {
    id: "composting-sanitation",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Composting & Long-Term Sanitation",
    summary:
      "Turn scraps into soil and keep human waste from contaminating food and water.",
    severity: "routine",
    tags: ["compost", "sanitation", "latrine", "soil"],
    minutes: 6,
    related: ["sanitation", "survival-gardening"],
    sections: [
      {
        heading: "Compost",
        bullets: [
          "Mix nitrogen-rich greens with carbon-rich browns. Keep the pile damp like a wrung sponge.",
          "Turn or aerate to speed breakdown and reduce odour.",
          "Do not compost meat, dairy, or pet waste in a simple garden heap.",
          "Finished compost is dark, crumbly, and earthy-smelling.",
        ],
      },
      {
        heading: "Human waste",
        body: [
          "Human faeces do not belong in ordinary garden compost unless you are running a managed long-term composting toilet system with proper retention time. In a crisis, bury or contain waste away from water and gardens. See the sanitation guide.",
        ],
      },
    ],
  },
  {
    id: "rainwater",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Rainwater Harvesting & Cisterns",
    summary:
      "Catch roof water, discard the first flush, store it covered, and treat it before drinking.",
    severity: "routine",
    tags: ["rainwater", "cistern", "gutter", "storage"],
    minutes: 6,
    related: ["water-storage", "chemical-purification", "finding-water"],
    sections: [
      {
        heading: "Simple system",
        steps: [
          "Use a clean roof. Avoid asbestos, lead paint, and heavily treated surfaces for drinking water.",
          "Fit gutters and a first-flush diverter so the first dirty runoff does not enter the tank.",
          "Screen inlets against leaves and mosquitoes.",
          "Store in a covered, opaque tank. Light grows algae.",
          "Draw from a tap, not a dip bucket.",
          "Treat rainwater before drinking. Roofs are not sterile.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "A 50 m² roof can collect about 50 litres from 1 mm of rain, before losses. Catch what you can during wet weather.",
          },
        ],
      },
    ],
  },
  {
    id: "offgrid-power",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Basic 12V & Solar Off-Grid Power",
    summary:
      "A small solar system for lights, radio, and phone charging, with battery safety.",
    severity: "routine",
    tags: ["solar", "12v", "battery", "power"],
    minutes: 7,
    related: ["grid-down", "emergency-radio"],
    sections: [
      {
        heading: "Keep the load small",
        body: [
          "A practical survival solar kit is a panel, a charge controller, a deep-cycle battery, and efficient 12V or USB loads. Heating, kettles, and air conditioning are usually beyond small systems.",
        ],
        bullets: [
          "Size the battery for night and cloudy days, not just for sunny noon.",
          "Use a charge controller. Direct panel-to-battery wiring can overcharge and ruin batteries.",
          "Fuse the battery positive lead close to the battery.",
          "Lead-acid batteries vent hydrogen. Charge them in ventilated spaces, away from sparks.",
          "Lithium batteries need the correct charger and protection circuit. Do not improvise charging.",
        ],
        diagram: "solar-12v",
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Shorted batteries can cause fire and burns. Remove rings and watches before working on battery terminals.",
          },
        ],
      },
    ],
  },
  {
    id: "cordage",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Cordage from Natural Fibres",
    summary:
      "Make two-ply cord from plant fibre, and know which fibres are worth the work.",
    severity: "routine",
    tags: ["cordage", "fibre", "rope", "nettle"],
    minutes: 7,
    related: ["improvised-tools", "knots-guide", "trapping-snares"],
    sections: [
      {
        heading: "Useful fibres",
        bullets: [
          "Inner bark of willow, lime/linden, cedar, and some other trees.",
          "Nettle, dogbane, milkweed, and yucca fibres where those plants grow.",
          "Dried grass and roots are weaker but usable for light binding.",
        ],
      },
      {
        heading: "Reverse-wrap two-ply",
        steps: [
          "Prepare a bundle of fibres of similar length.",
          "Twist a small bunch clockwise until it kinks.",
          "Fold the kink so two legs lie side by side.",
          "Twist the near leg clockwise while wrapping it anticlockwise around the other leg.",
          "Continue, adding fibre by overlapping thin spots so the splice does not sit in one place.",
          "Test the cord before trusting it with body weight.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Improvised cordage is for shelter, bundles, and light lashings until tested. Do not use untested plant cord for climbing or rescue.",
          },
        ],
      },
    ],
  },
  {
    id: "improvised-tools",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Improvised Tools",
    summary:
      "Cutting, pounding, containers, and the safety rules for making tools from scavenged material.",
    severity: "routine",
    tags: ["tools", "knife", "container", "improvised"],
    minutes: 6,
    related: ["cordage", "fire-fundamentals"],
    sections: [
      {
        heading: "Priority tools",
        bullets: [
          "A cutting edge: knife, shard, or flake. Keep it sheathed.",
          "A container that holds water and can take heat if you need to boil.",
          "Cordage and a digging stick.",
          "A light source and a fire starter.",
        ],
      },
      {
        heading: "Improvisation notes",
        bullets: [
          "Glass and stone edges cut well and break badly. Wrap a handle.",
          "A tin can becomes a cup, a stove, or a scraper. Fold sharp rims.",
          "Bone and hardwood make awls, needles, and gorges.",
          "Do not use unknown metal containers for cooking if they held chemicals.",
        ],
      },
    ],
  },
  {
    id: "community-resilience",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Barter, Skills & Community Resilience",
    summary:
      "Long crises are survived by groups: skills inventories, fair exchange, and care for vulnerable people.",
    severity: "routine",
    tags: ["community", "barter", "resilience", "skills"],
    minutes: 6,
    related: ["grid-down", "urban-crisis"],
    sections: [
      {
        heading: "What holds a group together",
        bullets: [
          "A written list of skills: medical, mechanical, gardening, radio, childcare, cooking.",
          "Shared watch and shared information.",
          "Fair exchange. Hoarding that starves neighbours eventually fails.",
          "Care for people who cannot queue, carry water, or stay warm alone.",
          "Conflict rules agreed before tempers rise.",
        ],
      },
      {
        heading: "Barter sense",
        body: [
          "In a short outage, cash and ordinary shops may return. In a long outage, fuel, salt, soap, batteries, medicine, repair skill, and labour become valuable. Do not trade away the tools that keep you alive.",
        ],
      },
    ],
  },
];
