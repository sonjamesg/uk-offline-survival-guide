import type { Article } from "./types";

export const cookingGuides: Article[] = [
  {
    id: "fuel-stockpile",
    kind: "guide",
    domain: "cooking",
    title: "Stage 1 — Buy & Stockpile Cooking Fuel Now",
    summary:
      "Camping gas, Calor bottles, Trangia spirit, hexamine, and dual-fuel stoves, with cold-weather and carbon monoxide rules for a British winter.",
    severity: "high",
    tags: ["camping gas", "propane", "butane", "trangia", "hexamine", "calor", "carbon monoxide"],
    minutes: 11,
    related: ["treeless-cornwall-fuel", "zero-fire-cold-eating", "fire-safety", "uk-home-water-heat"],
    sections: [
      {
        heading: "What to store while shops still work",
        bullets: [
          "A stove you already know how to light, plus spare fuel for the length of outage you are planning for.",
          "Matches, a lighter, and a ferro rod kept dry.",
          "A pot with a lid. A lid cuts fuel use sharply.",
          "A carbon monoxide alarm if you live in a house. It does not make indoor burning safe.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Never use a camping stove, barbecue, or generator indoors, in a tent, or in a garage. Carbon monoxide kills in ordinary British blackouts.",
          },
        ],
      },
      {
        heading: "Camping gas: propane, butane, and EN417",
        bullets: [
          "Most backpacking canisters are EN417 threaded or pierceable cartridges. Check that your stove matches the canister before you buy a stock.",
          "Butane struggles in cold weather. On a Cornish winter night a butane canister can barely feed a stove.",
          "Propane and propane-butane mixes work better in the cold. Winter gas is the practical choice from late autumn to spring.",
          "Store canisters upright, cool, and away from flame. Do not keep them in a hot car or beside a heater.",
          "A leaking canister smells of gas. Move it outside. Do not light a match to look for the leak.",
        ],
      },
      {
        heading: "Calor-style bottles, regulators, and ventilation",
        bullets: [
          "Larger propane bottles need the correct regulator and hose for the appliance. Do not bodge a fitting.",
          "Change bottles outdoors. Check joints with soapy water, never a flame.",
          "Keep the bottle upright and the regulator protected from rain.",
          "Even a patio or porch is not indoors, but it still needs open air. A closed porch fills with carbon monoxide.",
        ],
      },
      {
        heading: "Trangia, methylated spirits, hexamine, and dual-fuel",
        bullets: [
          "A Trangia or similar spirit stove burns methylated spirits. It is quiet, has no canister thread to fail, and the fuel stores for a long time if the bottle is sealed.",
          "Meths flames can be hard to see in daylight. Keep a lid nearby and never refuel a hot burner.",
          "Hexamine or Esbit tablets are light and simple. They smell, leave residue, and are poor for long boils. Useful as a backup, not as the only plan.",
          "Dual-fuel petrol or paraffin stoves are powerful and field-serviceable. They need priming, maintenance, and outdoor use. Store fuel in approved containers, away from the house.",
        ],
      },
    ],
  },
  {
    id: "treeless-cornwall-fuel",
    kind: "guide",
    domain: "cooking",
    title: "Stage 2 — Cooking When Gas Runs Out in Treeless Cornwall",
    summary:
      "Rocket stoves, gorse, driftwood, hedgerow fuel, hayboxes, and a cardboard solar oven for a county with little woodland.",
    severity: "high",
    tags: ["rocket stove", "gorse", "furze", "driftwood", "haybox", "solar oven", "cornwall"],
    minutes: 16,
    related: ["fuel-stockpile", "zero-fire-cold-eating", "wet-weather-fire", "fire-safety"],
    sections: [
      {
        heading: "Cornwall’s fuel problem",
        body: [
          "Much of Cornwall is hedge, cliff, moor, and pasture, not deep woodland. Waiting for a pile of dry logs is a poor plan. The practical fuels are small, local, and used in efficient stoves.",
        ],
        bullets: [
          "Gorse, also called furze, grows across cliffs, hedges, and rough ground. Dead dry gorse burns fiercely hot and fast.",
          "Driftwood is common after storms. Dry it thoroughly; salt-laden wet wood spits and corrodes. Do not burn painted, tarred, or oily timber.",
          "Hedgerow trimmings and dry bramble stems make kindling and rocket-stove fuel. Ask before cutting a living hedge that is not yours.",
          "Dried peat or turf from Bodmin Moor is a traditional fuel, but cutting peat damages habitat and may be restricted. Use only legally gathered dry material, and treat it as a last store, not a daily habit.",
          "Dried bracken and heather light easily and burn fast. They are tinder and kindling, not a long fire.",
          "Compressed paper and cardboard briquettes, made by soaking, pulping, and pressing waste paper, burn in a rocket stove once fully dry.",
        ],
      },
      {
        heading: "Rocket stove and biomass gasifier",
        body: [
          "A rocket stove burns a small feed of twigs in an insulated chimney. The hot gases rise hard, so a handful of fuel can boil a pot. A well-built stove can use far less wood than an open fire.",
        ],
        steps: [
          "Build an L-shaped burn tunnel: a short horizontal feed and a vertical chimney. Bricks, clay, or a large tin inside a larger tin packed with ash or dry earth all work.",
          "Make the chimney taller than the feed opening so the draught pulls.",
          "Insulate the riser. Bare metal loses heat and wastes fuel.",
          "Feed pencil-thin dry sticks, gorse tips, or cardboard strips a few at a time. Do not stuff the tunnel.",
          "Set the pot so flame and hot gas lick the base and sides. A pot skirt helps.",
          "Cook outdoors, on bare ground, away from hedges and buildings. Gorse fire throws sparks.",
        ],
        diagram: "rocket-stove",
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "Prepare a pile of dry thumb-thin fuel before you light up. A rocket stove fails when you feed damp sticks or walk off to look for more.",
          },
        ],
      },
      {
        heading: "Buddy burners and other small flames",
        bullets: [
          "A buddy burner is a tin of corrugated cardboard soaked in leftover cooking oil, rendered fat, or wax from candle stubs. Light the cardboard wick and set a pot above it on a stable stand.",
          "Use only food oil, clean fat, or plain candle wax. Do not burn petrol, paraffin in an open tin, or scented oils indoors.",
          "These flames are small. They suit a haybox plan: boil, then finish without fire.",
        ],
      },
      {
        heading: "Haybox or thermal fireless cooker",
        body: [
          "Bring food to a boil for about 5 minutes, lid on, then bury the pot in insulation. The retained heat finishes the cooking for hours with no more fuel.",
        ],
        steps: [
          "Use a pot with a tight lid. Bring the food to a rolling boil.",
          "Boil rice, lentils, and similar grains for about 5 minutes. Potatoes and stews need the same short boil once they are already hot through.",
          "Put the lid on immediately. Wrap the pot in a towel, then bury it in a box of hay, wool, duvets, or screwed-up dry clothing.",
          "Leave it closed. Opening the box dumps the heat.",
          "Typical haybox times after the short boil: rice 1–2 hours, lentils 2–3 hours, peeled potatoes 2–3 hours, a stew 3–4 hours. Check that food is piping hot before eating.",
        ],
        diagram: "haybox",
        table: {
          headers: ["Food", "Boil first", "Then leave wrapped"],
          rows: [
            ["White rice", "5 minutes", "1–2 hours"],
            ["Lentils", "5 minutes", "2–3 hours"],
            ["Peeled potatoes", "5 minutes", "2–3 hours"],
            ["Stew or beans already soaked", "5 minutes", "3–4 hours"],
          ],
        },
      },
      {
        heading: "DIY solar box oven",
        steps: [
          "Take a cardboard box that can hold a smaller box with a gap all round. Fill the gap with screwed paper or dry insulation.",
          "Line the inner box with foil, shiny side out. Paint or cover the cooking pot black if you can.",
          "Cover the top with glass or a taut clear oven film so sunlight enters and heat stays in.",
          "Add a foil-covered cardboard reflector lid to bounce extra sun into the box.",
          "Face the oven south on a clear Cornish summer day and turn it as the sun moves. Expect slow cooking: often 2–4 hours for rice or a stew.",
          "Use a thermometer if you have one. Do not rely on a solar oven for meat or fish unless the food reaches a safe temperature throughout.",
        ],
        diagram: "solar-oven",
      },
    ],
  },
  {
    id: "zero-fire-cold-eating",
    kind: "guide",
    domain: "cooking",
    title: "Stage 3 — Zero-Fire Cooking & Cold Eating",
    summary:
      "Cold-soak times, a no-cook calorie pantry, jar sprouting, and the raw-fish parasite rule for the Cornish coast.",
    severity: "high",
    tags: ["cold soak", "no cook", "sprouting", "anisakis", "pemmican", "pantry"],
    minutes: 12,
    related: ["fuel-stockpile", "treeless-cornwall-fuel", "fish-preservation", "cornwall-fast-crops"],
    sections: [
      {
        heading: "Cold-soaking matrix",
        body: [
          "If fuel is gone, some foods soften in cold water. Use clean treated water, a covered jar, and the times below. Cold soaking does not make dirty water safe.",
        ],
        table: {
          headers: ["Food", "Water to food", "Cold soak"],
          rows: [
            ["Rolled oats", "1 : 1 to 1.5 : 1", "20–40 minutes, or overnight"],
            ["Couscous", "1 : 1", "10–20 minutes"],
            ["Bulgur wheat", "1.5 : 1", "30–60 minutes"],
            ["Instant noodles", "just to cover", "15–30 minutes"],
            ["Rice noodles", "just to cover", "20–40 minutes"],
            ["Dehydrated veg", "to cover", "30–60 minutes"],
          ],
        },
        callouts: [
          {
            kind: "note",
            title: "NOTE",
            text: "Ordinary dried rice and dried beans do not cold-soak well. Beans also need cooking to destroy natural toxins. Do not eat raw kidney beans.",
          },
        ],
      },
      {
        heading: "No-cook high-calorie pantry",
        bullets: [
          "Tinned mackerel, sardines, and salmon: open, eat, and use the oil.",
          "Tinned beans and pulses are already cooked. Drain if you wish; the liquid is food.",
          "Nut butters, olive oil, and rapeseed oil add calories fast. A spoon of oil is a serious energy boost.",
          "Hard cheeses and properly cured meats keep better than fresh meat, but watch for mould and heat.",
          "Lacto-fermented vegetables give flavour and some vitamins. They are not a calorie staple.",
          "Pemmican and no-bake oat, honey, and nut bars travel well and need no fire.",
        ],
      },
      {
        heading: "Jar sprouting in 4–6 days",
        steps: [
          "Use a clean jar and seeds sold for sprouting: mung beans, lentils, radish, broccoli, or alfalfa.",
          "Rinse, then soak mung beans or lentils for 8–12 hours. Smaller seeds need a shorter soak, about 4–6 hours.",
          "Drain fully. A wet, airless jar grows mould, not sprouts.",
          "Rinse and drain two or three times a day. Keep the jar on its side, out of hot sun.",
          "Most sprouts are ready in 4–6 days, when the tails are short and the smell is fresh.",
          "Discard any batch that smells sour, looks slimy, or grows fuzzy mould. Rinse sprouts before eating.",
        ],
      },
      {
        heading: "What is safe raw on the coast",
        bullets: [
          "Fresh seaweeds that you have identified, such as dulse, laver, and sea lettuce from clean water, can be eaten after washing. Avoid weed from harbour scum and outfalls.",
          "Rock samphire and sea beet are coastal plants, not fish. Identify them from the plant library and wash off salt and grit.",
          "Wild sea fish is not safe raw in this plan. Anisakis parasites are common. Freeze at −20°C for at least 24 hours, or cook thoroughly.",
          "Shellfish should be cooked. Raw wild mussels and cockles are a poor survival risk even when the bed is open.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not eat wild-caught sea fish raw, lightly cured, or cold-smoked unless it has been properly frozen first. Cooking until the flesh is opaque throughout is the reliable field method.",
          },
        ],
      },
    ],
  },
];
