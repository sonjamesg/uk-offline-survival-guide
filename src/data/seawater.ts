import type { Article } from "./types";

export const seawaterGuides: Article[] = [
  {
    id: "seawater-still-salt",
    kind: "guide",
    domain: "water",
    title: "DIY Seawater Distillation & Cornish Sea Salt",
    summary:
      "Why seawater is not drinking water, three still designs, how to harvest Cornish sea salt, and how to remineralise distilled water.",
    severity: "high",
    tags: ["seawater", "distillation", "sea salt", "newquay", "cornwall", "desalination"],
    minutes: 14,
    related: ["sodis", "solar-still", "finding-water", "north-cornwall-tides", "ors-recipe"],
    sections: [
      {
        heading: "Why drinking seawater kills",
        body: [
          "Seawater is saltier than body fluid. Drinking it pulls water out of your tissues to dilute the salt load. You become more dehydrated, not less. The kidneys cannot keep up, and the result can be kidney failure and death. Boiling seawater does not remove the salt.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not drink seawater, and do not mix it into drinking water to 'stretch' a supply. Only distilled or properly desalinated water is safe to drink.",
          },
        ],
      },
      {
        heading: "Pot-in-pot inverted-lid still",
        steps: [
          "Put clean seawater in a large pot, but do not fill it to the brim. Set stones or a metal stand in the pot.",
          "Stand a smaller collection bowl on the stones, above the seawater, so boiling water cannot splash into it.",
          "Invert the pot lid so the handle or knob points down over the bowl. Steam condenses on the cool underside and drips into the bowl.",
          "Cool the lid with a cold wet cloth or a little cold water, replaced as it warms. Keep the heat steady, not violent.",
          "Taste the collected water. If it is salty, spray from the boil has contaminated the bowl. Start again with a gentler boil and more freeboard.",
        ],
        diagram: "pot-still",
      },
      {
        heading: "Kettle and coil condenser",
        steps: [
          "Boil seawater in a kettle or covered pot with a spout.",
          "Lead the steam through a copper or food-grade silicone coil submerged in a bucket of cold water.",
          "Collect the drips in a clean container. Keep the coil outlet above the collected water so condensate cannot be sucked back.",
          "Top up the cooling bucket as it warms. A cold coil yields more fresh water.",
          "This setup usually yields more than a lid still, but it still costs fuel. Do not let the kettle boil dry.",
        ],
        diagram: "coil-still",
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Use only clean copper or food-grade silicone for the steam path. Do not use unknown plastic that can melt or taint the water. Work outdoors or with strong ventilation; a boiling still is a burn and steam hazard.",
          },
        ],
      },
      {
        heading: "Coastal solar evaporator still",
        body: [
          "On a clear Cornish day a solar still can make fresh water with no fuel. Yield is modest. A small ground or basin still often produces well under 1 litre a day, and less in cloud or wind. Treat it as a supplement, not as the only water plan.",
        ],
        steps: [
          "Put seawater or wet salty ground in a shallow basin. Set a clean collection cup in the centre, above the water line.",
          "Cover the basin with clear plastic, sealed at the edges, and weight the centre so condensate runs down into the cup.",
          "Place it in full sun, out of spray. Empty the cup before the plastic sags into it.",
          "Taste the water. Salt means the sheet touched the brine or the cup overflowed.",
        ],
        diagram: "solar-seawater-still",
      },
      {
        heading: "Harvesting sea salt from Cornish seawater",
        steps: [
          "Collect water from a clean open coast on a rising or high tide, away from harbours, estuaries, and sewage outfalls. Do not collect for at least 48 hours after heavy rain or a known combined-sewer overflow.",
          "Settle the water, then filter it through cloth and a little charcoal to remove grit and weed.",
          "Evaporate in a shallow tray in sun, or boil down to a strong brine. Stop before the pan boils dry and scorches.",
          "Finish the last of the brine over low heat, or leave it to crystallise slowly. Lift the crystals and dry them fully.",
          "Store dry salt in a sealed jar. Use it for cooking, preserving fish, and a carefully measured pinch in water. Homemade sea salt is not a substitute for a tested oral rehydration recipe unless you measure it properly.",
        ],
        diagram: "sea-salt-pan",
      },
      {
        heading: "Remineralising distilled water",
        body: [
          "Distilled water is safe to drink, but it contains almost no minerals and can taste flat. For long-term use, add a tiny pinch of the sea salt you harvested, about 0.1–0.2 g per litre, or a small amount of a mineral source you trust. The water should not taste salty. Do not add a spoonful of salt; that recreates the problem seawater causes.",
        ],
      },
    ],
  },
];
