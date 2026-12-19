import type { Article } from "./types";

export const waterGuides: Article[] = [
  {
    id: "finding-water",
    kind: "guide",
    domain: "water",
    title: "Finding Water Across Biomes",
    summary:
      "Where to look for water in British hills, woodland, coast, and towns, and which sources to reject.",
    severity: "high",
    tags: ["water", "desert", "urban", "spring", "rain"],
    minutes: 10,
    related: ["filtration", "chemical-purification", "urban-crisis"],
    sections: [
      {
        heading: "Universal rules",
        bullets: [
          "Moving clear water is usually safer than stagnant water, but still needs treatment.",
          "Follow animal trails downhill, listen for frogs at dusk, and watch for greener vegetation in dry country.",
          "Collect rain from clean surfaces into clean containers. First flush from a dirty roof should be discarded.",
          "Reject water with fuel sheen, chemical odour, dead animals, heavy algae, or industrial runoff.",
        ],
      },
      {
        heading: "Temperate forest and hills",
        bullets: [
          "Springs at the base of slopes, seeps where rock layers meet, and streams in valleys.",
          "Collect from the upstream side of camps. Dig a seep well beside a stream rather than drinking cloudy bank water if the bank is sand or gravel.",
          "Morning dew on grass can be soaked up with a cloth and wrung into a container. Yield is low but useful.",
        ],
      },
      {
        heading: "Desert",
        bullets: [
          "Travel in cool hours. Do not ration sweat by refusing all water early; sip regularly and reduce exertion.",
          "Look for dry river bends, rock pockets after rain, and cottonwood or willow lines that mark shallow groundwater.",
          "A solar still can produce some water but often yields less than the labour and sweat it costs. Prefer shade and found water.",
          "Barrel cactus pulp is a last resort and can cause vomiting; it is not a reliable water source.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Do not drink urine or seawater. Both increase dehydration. Do not eat snow without melting it first; eating snow costs body heat.",
          },
        ],
      },
      {
        heading: "Mountain and alpine",
        bullets: [
          "Meltwater streams are common but often silty. Settle or filter before boiling.",
          "Snowmelt: melt snow in a pot with a little liquid water already in it to avoid scorching. White snow is better than dirty or pink snow.",
          "Glacial flour can clog filters; settle first.",
        ],
      },
      {
        heading: "Coastal",
        bullets: [
          "Rain, streams above the tide line, and solar distillation are the practical freshwater sources.",
          "Beach wells sometimes yield brackish water a short distance inland from the high-tide line. Taste a drop; if salty, do not drink it untreated.",
          "Never drink seawater.",
        ],
      },
      {
        heading: "Urban grid-down",
        bullets: [
          "Water heaters often hold 100–300 litres. Shut off power or gas first, close the inlet, open a hot tap to vent, then drain from the heater valve into clean containers.",
          "Pipes may hold water. Open the highest tap to vent and the lowest tap to drain.",
          "Toilet tanks, not bowls, may hold potable water if no chemical cleaner is present.",
          "Radiators, swimming pools, and floodwater are not drinking sources without specialised treatment. Pool water may be used for washing.",
          "Listen for official boil-water notices when communications exist.",
        ],
      },
    ],
  },
  {
    id: "solar-still",
    kind: "guide",
    domain: "water",
    title: "Solar Stills, Transpiration Bags & Dew",
    summary:
      "How to build a ground solar still and vegetation bag, and what yields to expect.",
    severity: "routine",
    tags: ["solar still", "transpiration", "dew", "desert"],
    minutes: 7,
    related: ["finding-water", "seawater-still-salt", "sodis"],
    sections: [
      {
        heading: "Ground solar still",
        steps: [
          "Dig a pit about 90 cm across and 45–60 cm deep in moist soil or where cut vegetation can be added.",
          "Place a container in the centre. Add non-poisonous green vegetation or a container of undrinkable water around it if available.",
          "Cover with a plastic sheet, seal the edges with soil, and place a small stone in the centre so the low point sits above the container.",
          "Condensate runs down the underside and drips into the cup. A drinking tube can reach the cup without dismantling the still.",
          "Expect modest yields, often well under 1 litre per day per still. Build several if this is your main source.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "A still works best with moist soil, strong sun, and a tight seal. If the plastic sags into the cup, the yield is lost.",
          },
        ],
      },
      {
        heading: "Transpiration bag",
        steps: [
          "Tie a clear plastic bag over a leafy, non-toxic branch in full sun.",
          "Put a small pebble in one corner so condensate collects there.",
          "Do not use plants with milky or irritating sap unless you are certain they are safe.",
          "Yield is often a few hundred millilitres per bag per day.",
        ],
      },
      {
        heading: "Dew and rain",
        bullets: [
          "Tie absorbent cloth around ankles and walk through dew-wet grass before sunrise, then wring into a container.",
          "Stretch a tarp or poncho with a low point into a pot for rain. Weight the centre.",
          "Treat collected water if the surface was dirty.",
        ],
      },
    ],
  },
  {
    id: "filtration",
    kind: "guide",
    domain: "water",
    title: "Multi-Stage Field Filtration",
    summary:
      "Settle, cloth-filter, and build a sand-and-charcoal filter. Filtration clarifies water; it does not replace disinfection.",
    severity: "high",
    tags: ["filter", "charcoal", "sand", "sediment"],
    minutes: 8,
    related: ["boiling-water", "chemical-purification", "finding-water"],
    sections: [
      {
        heading: "What filtration does",
        body: [
          "Cloth, sand, and charcoal remove sediment and improve taste. They reduce some microbes but do not reliably make water safe. Always disinfect after filtration unless you have a certified purifier rated for bacteria, protozoa, and, if needed, viruses.",
        ],
      },
      {
        heading: "Build a bottle filter",
        steps: [
          "Cut the bottom off a plastic bottle or use a cone of bark or cloth as the vessel.",
          "From the bottom up, place a cloth plug, then a layer of fine sand or crushed charcoal, then coarser sand, then small gravel.",
          "A practical stack is about 5 cm gravel, 5–8 cm sand, 5 cm charcoal, 5 cm sand, with cloth separators if materials mix.",
          "Pour settled water slowly through. Discard the first cloudy output.",
          "Charcoal from a hardwood fire, crushed and rinsed, improves taste and binds some chemicals. It is not activated carbon of laboratory grade.",
        ],
        diagram: "water-filter",
        callouts: [
          {
            kind: "improvised",
            title: "IMPROVISED ALTERNATIVE",
            text: "A sock, shemagh, or coffee filter removes leaves and grit. Let muddy water stand in a container for an hour and pour off the top before filtering.",
          },
        ],
      },
      {
        heading: "Maintenance",
        bullets: [
          "If flow stops, scrape or replace the top sand layer.",
          "Keep the filter vessel clean and covered.",
          "Do not use charcoal from treated lumber, painted wood, or coal briquettes.",
        ],
      },
    ],
  },
  {
    id: "boiling-water",
    kind: "guide",
    domain: "water",
    title: "Boiling Water, Including Altitude",
    summary:
      "Boiling times, fuel-saving practice, and why boiling does not fix chemical contamination.",
    severity: "high",
    tags: ["boiling", "altitude", "pathogens"],
    minutes: 5,
    related: ["chemical-purification", "filtration", "act-water"],
    sections: [
      {
        heading: "Times",
        table: {
          headers: ["Altitude", "Rolling boil time"],
          rows: [
            ["Below about 2,000 m (6,500 ft)", "1 minute"],
            ["Above about 2,000 m (6,500 ft)", "3 minutes"],
          ],
        },
        body: [
          "A rolling boil means large bubbles continuously breaking the surface, not the first small bubbles. Cover the pot to save fuel and keep debris out. Let water cool covered.",
        ],
      },
      {
        heading: "Field practice",
        bullets: [
          "Pre-filter cloudy water so heat reaches pathogens and fuel is not wasted.",
          "Boil drinking water and water used for brushing teeth, rinsing wounds if practical, and washing food that will not be cooked.",
          "At altitude, water boils below 100°C, which is why the longer time is used.",
          "Boiling kills bacteria, viruses, and protozoa. It does not remove salt, fuel, heavy metals, or many toxins.",
        ],
      },
    ],
  },
  {
    id: "chemical-purification",
    kind: "guide",
    domain: "water",
    title: "Chemical Water Purification",
    summary:
      "Exact unscented bleach dosing by concentration, plus iodine and chlorine dioxide limits.",
    severity: "high",
    tags: ["bleach", "iodine", "chlorine dioxide", "drops"],
    minutes: 8,
    related: ["act-water", "boiling-water", "sodis"],
    sections: [
      {
        heading: "Bleach rules",
        bullets: [
          "Use regular unscented sodium hypochlorite only. Read the percentage on the label.",
          "Dose clear water and cloudy or cold water differently. Cloudy water needs settling or filtration first, and a higher dose if still cloudy.",
          "Mix and wait at least 30 minutes. Cold water needs longer contact, up to several hours for some pathogens if using iodine; chlorine also works more slowly in cold water.",
          "A slight chlorine smell after waiting is expected. If none, repeat the dose and wait 15 minutes more.",
        ],
      },
      {
        heading: "Drops and millilitres",
        body: [
          "Field droppers are often counted as 20 drops per millilitre, so 1 drop is about 0.05 mL. Measuring spoons are more reliable for larger batches. Use the Water tool for a calculated dose.",
        ],
        table: {
          headers: ["Bleach", "Clear water per litre", "Cloudy water per litre"],
          rows: [
            ["5–6%", "2 drops (about 0.1 mL)", "4 drops (about 0.2 mL)"],
            ["8.25%", "2 drops for 1 litre", "4 drops for 1 litre"],
          ],
        },
        callouts: [
          {
            kind: "note",
            title: "NOTE",
            text: "For 4 litres of clear water: about 8 drops of 6% bleach or 6 drops of 8.25% bleach. Double if the water remains cloudy.",
          },
        ],
      },
      {
        heading: "Iodine and chlorine dioxide",
        bullets: [
          "Iodine tablets or 2% tincture are used according to the product label. A common tincture method is 5 drops of 2% tincture per litre of clear water, 10 drops if cloudy or cold, then wait 30 minutes or longer in cold water.",
          "Iodine is not preferred for pregnant people, people with thyroid disease, or long-term daily use.",
          "Chlorine dioxide tablets are effective against many pathogens including Cryptosporidium when used with the full labelled wait time, often 30 minutes to 4 hours.",
          "Chemical methods work poorly in very turbid water. Clarify first.",
        ],
      },
    ],
  },
  {
    id: "sodis",
    kind: "guide",
    domain: "water",
    title: "SODIS & Emergency Desalination",
    summary:
      "Solar disinfection in clear bottles, and practical limits of field desalination.",
    severity: "routine",
    tags: ["sodis", "solar", "desalination", "seawater"],
    minutes: 6,
    related: ["chemical-purification", "solar-still", "finding-water", "seawater-still-salt"],
    sections: [
      {
        heading: "SODIS method",
        steps: [
          "Use clear PET bottles, not scratched or coloured bottles. Remove labels.",
          "Fill with low-turbidity water. If you cannot read newsprint through the bottle, filter or settle first.",
          "Shake to oxygenate, fill completely, and cap.",
          "Lay bottles on a reflective or dark roof in full sun: at least 6 hours of bright sun, or 2 days if the sky is half cloudy.",
          "Do not rely on SODIS during continuous rain or heavy overcast. Store treated bottles closed.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "SODIS is for clear water and pathogens. It does not remove chemical contamination or salt.",
          },
        ],
      },
      {
        heading: "Emergency desalination",
        body: [
          "Seawater becomes drinkable only by distillation or a proper reverse-osmosis device. Boiling seawater does not remove salt.",
        ],
        steps: [
          "A simple still: boil seawater in a covered pot and condense steam through a tube into a separate cooled container. Keep the boiling vessel from boiling dry and from spitting salt water into the condensate.",
          "A solar still over seawater or a container of seawater can work slowly.",
          "Taste the product. If it is salty, the condensate was contaminated by spray or overflow.",
        ],
      },
    ],
  },
  {
    id: "water-storage",
    kind: "guide",
    domain: "water",
    title: "Water Storage, Rationing & Daily Needs",
    summary:
      "How much water to store, how to keep it safe, and how to ration work rather than only ration water.",
    severity: "high",
    tags: ["storage", "rationing", "hydration", "cistern"],
    minutes: 7,
    related: ["finding-water", "rainwater", "heat-illness"],
    sections: [
      {
        heading: "How much",
        bullets: [
          "A common preparedness minimum is 4 litres per person per day for drinking and basic hygiene. Hot climates and hard work need more.",
          "Store at least 3 days, preferably 2 weeks, in food-grade containers.",
          "Rotate stored water about every 6–12 months, or treat again before long storage if the source was not sealed commercial water.",
        ],
      },
      {
        heading: "Storage practice",
        steps: [
          "Use clean food-grade containers. Wash with soap, rinse, and sanitise with a dilute unscented bleach solution, then rinse if the bleach odour is strong.",
          "Fill, seal, label with the date, and store cool and dark.",
          "Do not store near fuel, pesticides, or solvents. Plastic can absorb vapours.",
          "Dispense by pouring or a clean spigot. Do not dip cups.",
        ],
      },
      {
        heading: "Rationing",
        bullets: [
          "Ration activity and sun exposure before you ration drinking water to dangerous levels.",
          "A resting adult in shade may survive on less water than a working adult, but cognitive failure starts early in dehydration.",
          "Do not eat large amounts of dry food if water is scarce; digestion uses water.",
          "Separate drinking water from wash water. Reuse wash water for toilet flushing.",
        ],
      },
    ],
  },
];
