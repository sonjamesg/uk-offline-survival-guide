import type { Article } from "./types";

export const v6FoodGuides: Article[] = [
  {
    id: "sourdough-hearth-bread",
    kind: "guide",
    domain: "cooking",
    title: "Wild-Yeast Sourdough Starter & Hearth Bread",
    summary:
      "Raise a flour-and-water starter with no commercial yeast, then bake bannock, ash cakes, or a covered-pot loaf on a hearth.",
    severity: "routine",
    tags: ["sourdough", "starter", "bread", "bannock", "hearth", "flour"],
    minutes: 12,
    related: ["clay-pit-bbq", "zero-fire-cold-eating", "grain-milling-acorn-flour", "long-life-foods"],
    sections: [
      {
        heading: "Start the culture",
        steps: [
          "Mix 50 g wholemeal flour with 50 g water in a clean jar. Cover loosely. Leave at cool room temperature, about 18 to 22°C.",
          "Each day, discard half and feed with another 50 g flour and 50 g water. Use clean hands or a clean spoon.",
          "In 5 to 10 days the mix should smell sharp, show bubbles, and rise after a feed. A pink, orange, or hairy mould means throw it out and start again.",
          "A starter that only smells of acetone is hungry. Feed it more often. Do not bake with a starter that smells rotten.",
        ],
      },
      {
        heading: "A simple loaf",
        steps: [
          "When the starter doubles after a feed, mix 100 g starter, 400 g flour, about 280 g water, and 8 g salt.",
          "Rest 30 minutes, then stretch and fold the dough a few times. Leave it until it looks aerated, often 4 to 8 hours in a cool kitchen.",
          "Shape, rest again, and bake in a covered pot in a hot oven or a well-managed clay oven. Uncover for the last part so the crust browns.",
          "The loaf is done when the base sounds hollow and the middle is not wet dough. Cool before slicing.",
        ],
      },
      {
        heading: "Bannock and ash cakes",
        bullets: [
          "Bannock: mix flour, a pinch of salt, and water or milk to a soft dough. Pat flat and cook on a dry griddle or flat stone beside the fire until both sides are browned and the middle is cooked.",
          "Ash cake: a small dough cake can be baked in clean hardwood ash, then brushed free of ash. Do not use coal ash or ash from painted wood.",
          "Unleavened bread keeps you fed when the starter fails. It is denser. Chew it well.",
        ],
      },
      {
        heading: "Keep the starter alive",
        bullets: [
          "In a cold house, feed less often and keep the jar off a freezing sill.",
          "A thick paste keeps longer than a wet batter.",
          "Do not eat raw flour. It can carry bacteria.",
        ],
      },
    ],
  },
  {
    id: "home-cheese-butter-yoghurt",
    kind: "guide",
    domain: "food",
    title: "Home Cheese, Butter & Yoghurt Making",
    summary:
      "Make acid-set cheese, churn butter, and culture yoghurt from milk, with the hygiene rules that matter when there is no dairy.",
    severity: "routine",
    tags: ["cheese", "paneer", "butter", "yoghurt", "milk", "dairy"],
    minutes: 11,
    related: ["zero-power-preservation", "pest-proof-food-stores", "ors-recipe", "beekeeping-honey-beeswax"],
    sections: [
      {
        heading: "Milk safety",
        callouts: [
          {
            kind: "warning",
            title: "RAW MILK",
            text: "Raw milk can carry serious infection. If the milk is not from a trusted, clean source, heat it until it steams and small bubbles form, then cool it before yoghurt or butter. Acid cheese made from heated milk is the safer emergency cheese.",
          },
        ],
        bullets: [
          "Use the freshest milk you have. Sour milk can still make cheese, but milk that smells rotten or looks stringy should be thrown out.",
          "Scald jars and cloths. Dairy spoils fast in a warm kitchen.",
        ],
      },
      {
        heading: "Acid-set paneer or ricotta-style cheese",
        steps: [
          "Heat 2 litres of milk to just below a boil, stirring so it does not catch.",
          "Take it off the heat and stir in 2 to 3 tablespoons of lemon juice or vinegar. The curds should separate from pale whey.",
          "If it does not separate, add a little more acid and wait. Do not boil hard after the acid goes in.",
          "Drain through clean cloth. Rinse lightly if the cheese tastes too sharp. Salt to taste.",
          "Eat within a day or two unless it is kept very cold. Whey can go into bread or soup the same day.",
        ],
      },
      {
        heading: "Butter",
        steps: [
          "Let cream rise on cool milk and skim it, or use bought cream while any remains.",
          "Shake or beat the cream in a clean jar. It will thicken, then suddenly separate into butter grains and buttermilk.",
          "Pour off the buttermilk. Wash the butter in cool clean water, pressing out the cloudy liquid. Leftover buttermilk makes butter go rancid.",
          "Salt lightly if you want it to keep a little longer. Keep it cool and covered.",
        ],
      },
      {
        heading: "Yoghurt",
        steps: [
          "Heat milk until it is too hot to hold a finger in comfortably, then cool to about 43 to 46°C. A drop on the wrist should feel warm, not hot.",
          "Stir in a spoon of live yoghurt from a previous batch or a remaining pot. Keep the kit warm, wrapped in cloth, for 6 to 10 hours. Do not stir while it sets.",
          "If the kitchen is cold, the yoghurt stays thin. If it is too hot, the culture dies.",
          "A batch that smells putrid, or grows mould, is not food.",
        ],
      },
    ],
  },
  {
    id: "vinegar-cider-wine",
    kind: "guide",
    domain: "food",
    title: "Vinegar, Cider & Country Wine from Scrap Fruit",
    summary:
      "Ferment UK apples, blackberries, and cooked elderberries towards cider or vinegar, and know when a brew has gone mouldy rather than usefully sour.",
    severity: "routine",
    tags: ["vinegar", "cider", "wine", "apples", "elderberry", "fermentation"],
    minutes: 12,
    related: ["zero-power-preservation", "wild-edibles", "uk-coastal-foraging", "sourdough-hearth-bread"],
    sections: [
      {
        heading: "Fruit that is safe to brew",
        bullets: [
          "Use sound apples, blackberries, or other known fruit. Cut out rot.",
          "Elderberries must be cooked. Raw elderberries, leaves, and bark can cause vomiting. Strip berries from the stalks.",
          "Do not brew ornamental berries, cherry laurel, or any fruit you cannot name.",
          "Wash fruit. Wild fruit can carry dirt and animal contamination.",
        ],
      },
      {
        heading: "Cider or country wine",
        steps: [
          "Crush apples or berries. A clean cloth press is enough for a small batch.",
          "Put the juice in a clean jar with a cloth cover so flies stay out and gas can escape. A sealed bottle can burst.",
          "Wild yeast on the fruit usually starts the ferment. Bubbles and a cidery smell are normal. A thick, dry, fuzzy mould is not.",
          "When bubbling slows, the drink is a rough cider or wine. Keep it cool. It will not keep like a commercial bottled cider.",
          "This is a preservation and calorie drink, not a reason to get drunk when water, warmth, and judgement matter more.",
        ],
      },
      {
        heading: "Vinegar",
        steps: [
          "Vinegar is cider or wine left open to air so bacteria turn alcohol into acetic acid.",
          "Cover with cloth, not a lid. Keep it warmish, around 20°C, and out of sun.",
          "A thin jelly-like mother on the surface can be normal. Fuzzy mould, a putrid smell, or pink slime means discard the batch.",
          "Taste after several weeks. Useful vinegar smells sharp and clean. It should not taste merely rotten.",
          "Use finished vinegar for pickles, cleaning, and food. It is not a wound antiseptic you can trust for deep injuries.",
        ],
      },
      {
        heading: "Storage",
        bullets: [
          "Store vinegar in glass or food-grade plastic, away from metal lids that corrode.",
          "Label the jar with the date and the fruit.",
          "Keep brewing jars where a burst or a spill will not ruin the dry food store.",
        ],
      },
    ],
  },
  {
    id: "pemmican-biltong-hardtack",
    kind: "guide",
    domain: "storage",
    title: "Pemmican, Biltong & Hardtack",
    summary:
      "Make dense emergency rations: rendered-fat pemmican, salted dried biltong, and hardtack, and store them only when they are truly dry.",
    severity: "routine",
    tags: ["pemmican", "biltong", "hardtack", "rations", "jerky", "shelf stable"],
    minutes: 12,
    related: ["zero-power-preservation", "solar-food-dehydrator", "long-life-foods", "emergency-nutrition"],
    sections: [
      {
        heading: "Dryness decides the shelf life",
        body: [
          "These foods keep for a long time only if the meat is fully dried, the fat is clean, and the store stays cool, dark, and dry. Damp British air will spoil a half-dry batch. Do not promise yourself a fixed number of years.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "MEAT SAFETY",
            text: "Use lean meat that was handled cleanly and cooked or dried thoroughly. Pork and wild boar need particular care because of parasites. If a ration smells rancid, sour, or mouldy, do not eat it.",
          },
        ],
      },
      {
        heading: "Pemmican",
        steps: [
          "Dry lean meat until it snaps, with no soft centre. Pound it to a coarse powder.",
          "Render fat slowly, strain it, and let it cool until it is just liquid.",
          "Mix roughly equal weights of powdered meat and rendered fat. Some recipes add dried berries. Berries must be fully dry or they bring moisture.",
          "Press into a tin or cloth and cool hard. The fat should seal the meat from air.",
          "A 100 g piece is a dense meal, not a snack to eat without water. Fat-heavy food needs drinking water.",
        ],
      },
      {
        heading: "Biltong",
        steps: [
          "Cut lean beef or venison with the grain into strips about 1 to 2 cm thick.",
          "For each kilogram of meat, a common cure is about 20 to 25 g salt, plus vinegar to wet the surface, and pepper or coriander if you have them. Salt is the preservative; spices are flavour.",
          "Leave the strips in the cure for several hours in a cool place, then hang them in moving air, not in a sealed damp room.",
          "Biltong is ready when the outside is dry and the inside is firm, often darker but not wet. Wet centres mould.",
          "UK humidity often needs a fan, a warm dry room, or a dehydrator. A cold shed is not enough.",
        ],
      },
      {
        heading: "Hardtack",
        steps: [
          "Mix 500 g flour, about 250 ml water, and 10 g salt into a stiff dough. No yeast.",
          "Roll about 1 cm thick, cut squares, and prick holes so the biscuit dries through.",
          "Bake at a moderate heat until hard and dry, then dry further in a cooling oven or warm airing cupboard if the centres are still pale and soft.",
          "Hardtack is meant to be hard. Soak it in soup. Store in a tin with a tight lid.",
        ],
      },
    ],
  },
  {
    id: "grain-milling-acorn-flour",
    kind: "guide",
    domain: "food",
    title: "Grain Milling & Acorn or Chestnut Flour",
    summary:
      "Grind oats or wheat by hand, and leach tannin from oak acorns without confusing them with poisonous horse chestnuts.",
    severity: "high",
    tags: ["acorn", "flour", "tannin", "leaching", "oats", "wheat", "sweet chestnut"],
    minutes: 12,
    related: ["wild-edibles", "uk-tree-wood-properties", "sourdough-hearth-bread", "universal-edibility-test"],
    sections: [
      {
        heading: "Name the nut",
        callouts: [
          {
            kind: "critical",
            title: "HORSE CHESTNUT IS NOT FOOD",
            text: "Sweet chestnuts have a pointed tuft and sit in a very spiny case, often several nuts together. Horse chestnuts, the conkers, are larger, smoother, and poisonous. Oak acorns are not chestnuts. If you are unsure, do not eat the nut.",
          },
        ],
        bullets: [
          "Acorns come from oak trees. They are bitter with tannin until leached.",
          "Sweet chestnuts can be roasted or dried and ground. They do not need the same tannin leach as acorns, but they must be true sweet chestnuts.",
          "Collect nuts that are not mouldy, holed, or sprouting into slime.",
        ],
      },
      {
        heading: "Cold leach and hot leach",
        steps: [
          "Shell the acorns. Discard black or wormy kernels.",
          "Cold leach: grind or chop the kernels, cover with cold water, and change the water several times a day until the bitterness has gone. This can take days. Cold leaching keeps more of the starch.",
          "Hot leach: boil the chopped kernels, pour off the brown water, and repeat with fresh water until the bitterness is gone. Hot leaching is faster and loses more starch.",
          "Taste a cooled piece. If it still puckers the mouth, keep leaching. Tannin is the bitterness, not a flavour to ignore.",
          "Dry the meal if you need flour that will keep. Damp meal moulds.",
        ],
      },
      {
        heading: "Hand milling grain",
        steps: [
          "Pick stones, husks, and ergot, the dark hard spurs that can replace a grain. Ergot is poisonous.",
          "Crack grain on a clean stone or in a stout mortar. Sieve and regrind the coarse bits.",
          "Oats can be toasted lightly after hulling to improve keeping. Wheat grinds into a usable wholemeal.",
          "Fresh flour goes rancid faster than whole dry grain. Grind what you will use soon.",
        ],
      },
      {
        heading: "Using the flour",
        bullets: [
          "Acorn flour is low in gluten. Mix it with wheat flour for bread, or use it for porridge and flat cakes.",
          "Start with a small meal. Nuts and coarse flour can upset a stomach unused to them.",
        ],
      },
    ],
  },
  {
    id: "microgreens-sprouts-mushroom-logs",
    kind: "guide",
    domain: "growing",
    title: "Indoor Microgreens, Jar Sprouts & Mushroom Logs",
    summary:
      "Grow jar sprouts and microgreens for winter greens, and inoculate oak or beech logs only with known mushroom spawn.",
    severity: "routine",
    tags: ["sprouts", "microgreens", "mushroom logs", "vitamin c", "oak", "beech"],
    minutes: 11,
    related: ["uk-mushroom-safety", "survival-gardening", "seed-saving-calendar", "emergency-nutrition"],
    sections: [
      {
        heading: "Jar sprouts",
        steps: [
          "Use seed sold for sprouting, or clean wheat, mung, or lentil seed that is meant to be eaten. Do not sprout seed treated with dressing.",
          "Soak a tablespoon of seed overnight in a jar. Drain, cover with clean cloth, and lay the jar on its side.",
          "Rinse and drain two or three times a day. Sprouts sitting in stale water rot.",
          "Eat when tails are short, usually in 2 to 5 days. Rinse again before eating.",
          "Throw out sprouts that smell rotten, feel slimy, or grow mould. Home sprouts have caused food poisoning when hygiene is poor.",
        ],
      },
      {
        heading: "Microgreens",
        steps: [
          "Sow salad, mustard, pea, or radish seed thickly on a tray of clean compost or damp cloth.",
          "Keep moist, in daylight once the shoots appear. Cut above the compost when the first true leaves show.",
          "A sunny windowsill in winter gives a small crop. It does not replace stored calories.",
          "Pea shoots are filling. Mustard and radish are sharp and useful in small amounts.",
        ],
      },
      {
        heading: "Mushroom logs",
        callouts: [
          {
            kind: "warning",
            title: "KNOWN SPAWN ONLY",
            text: "Inoculate logs only with spawn you can identify, such as oyster or shiitake from a supplier. A wild mushroom appearing on a log still has to be identified with the mushroom library. Never eat a log fungus because it looks familiar.",
          },
        ],
        steps: [
          "Use freshly cut oak, beech, or other suitable hardwood, about 10 to 15 cm thick and 1 m long. Leave the bark on.",
          "Drill holes, insert plug or sawdust spawn, and seal with wax.",
          "Stack the logs in shade, off wet ground, and keep them from drying out completely. Fruiting often takes many months, sometimes a year.",
          "Do not expect logs to feed a household through the first winter.",
        ],
      },
    ],
  },
  {
    id: "beekeeping-honey-beeswax",
    kind: "guide",
    domain: "food",
    title: "Beekeeping Basics & Raw Honey or Beeswax",
    summary:
      "Understand a UK honeybee colony, store raw honey, and render beeswax, without robbing a hive you cannot handle safely.",
    severity: "routine",
    tags: ["bees", "honey", "beeswax", "hive", "swarm"],
    minutes: 11,
    related: ["candles-tallow-lamps", "bites-stings-anaphylaxis", "natural-dyes-waterproofing", "garden-livestock-pets"],
    sections: [
      {
        heading: "What a colony needs",
        bullets: [
          "A UK honeybee colony needs a dry cavity, stores of honey, and forage. Winter losses usually come from damp, starvation, or disease, not from cold alone.",
          "Do not open a hive in cold, wet, or windy weather. Bees cannot fly well to defend or recover, and the brood chills.",
          "A swarm hanging on a branch is a colony looking for a home. Leave it to a beekeeper if one can come. Disturbed swarms sting.",
          "Report foulbrood and other notifiable bee diseases to the relevant agriculture authority while those services exist. Do not move infected kit to another apiary.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "STINGS",
            text: "Anyone who develops breathing difficulty, swelling of the face or throat, or collapse after a sting needs 999. Use a prescribed adrenaline auto-injector if one is available.",
          },
        ],
      },
      {
        heading: "Honey",
        steps: [
          "Take honey only from capped comb, which is ripe enough to store. Uncapped nectar ferments.",
          "Cut or crush the comb and strain through clean cloth. Do not boil honey if you want it to keep its usual character; gentle warming only helps straining.",
          "Store in clean, dry, sealed jars. Honey draws water from damp air and can ferment if it is thin or the jar is wet.",
          "Honey is not safe for babies under 12 months because of botulism spores.",
          "Crystallised honey is still food. Warm the jar gently in water if you need it liquid. Do not scorch it.",
        ],
      },
      {
        heading: "Rendering wax",
        steps: [
          "Melt old comb in a water bath, never in a dry pan over a flame. Wax burns.",
          "Strain through cloth into a mould. Dirt and cocoon skins stay behind.",
          "Remelt and strain again for cleaner wax for candles, waterproofing, or salves.",
          "Keep wax work away from children. Hot wax sticks and burns.",
        ],
      },
    ],
  },
  {
    id: "uk-edible-seaweeds",
    kind: "guide",
    domain: "coastal",
    title: "UK Edible Seaweeds & Intertidal Harvest",
    summary:
      "Identify dulse, sea lettuce, laver, sugar kelp, bladderwrack, and rock samphire, and harvest only clean shore weed with iodine and tide caution.",
    severity: "high",
    tags: ["seaweed", "dulse", "laver", "kelp", "bladderwrack", "samphire", "iodine"],
    minutes: 13,
    related: ["uk-coastal-foraging", "north-cornwall-tides", "seawater-still-salt", "uk-dangerous-wildlife"],
    sections: [
      {
        heading: "Where and when",
        callouts: [
          {
            kind: "critical",
            title: "TIDES AND DIRTY WATER",
            text: "Harvest on a falling or low tide with a planned exit. Do not cut weed near sewage outfalls, harbours, or stagnant scum. A rising tide cuts off rocks from Cornwall to Donegal.",
          },
        ],
        bullets: [
          "Take a little from several plants. Leave the holdfast so the weed can regrow. Do not strip a shore bare.",
          "While ordinary rules still apply, check local byelaws and protected shores. In Ireland the foreshore is generally State-owned; do not assume commercial harvest is free.",
          "Rinse grit and small creatures in clean seawater, then in fresh water if you have it.",
        ],
      },
      {
        heading: "Six useful species",
        table: {
          headers: ["Name", "Look", "Use", "Caution"],
          rows: [
            ["Dulse", "Flat red-purple fronds, often hand-shaped", "Eat raw if clean, or dry", "Confirm it is dulse, not a random red weed"],
            ["Sea lettuce", "Thin green sheets", "Rinse well, eat raw or dry", "Avoid weed from polluted water"],
            ["Laver", "Thin dark purple-brown sheets on rock", "Boil for a long time; traditional laverbread", "Must be thoroughly cooked"],
            ["Sugar kelp", "Long brown blade with a frilly edge", "Dry, or simmer as stock", "Iodine; do not eat large amounts daily"],
            ["Bladderwrack", "Olive-brown straps with paired air bladders", "Small amounts, often as a stock or dried", "High iodine; avoid in thyroid disease and pregnancy unless a clinician agrees"],
            ["Rock samphire", "Fleshy green fingers on cliffs and rocks", "Eat young shoots raw or pickled", "Cliff falls; do not confuse with poisonous plants inland"],
          ],
        },
        body: [
          "The plant library has photographs and lookalike notes for bladderwrack, dulse, sea lettuce, laver, kelp, and marsh samphire. Marsh samphire grows on mudflats and is a different plant from rock samphire.",
        ],
      },
      {
        heading: "Drying and iodine",
        steps: [
          "Shake off water and dry weed in moving air, out of rain. Finish until it snaps.",
          "Store dry in a closed tin. Damp seaweed moulds.",
          "Kelp and wracks can hold a lot of iodine. A garnish is different from eating a bowl every day. People with thyroid disease should treat these weeds as a medicine-strength food, not a free salad.",
          "If a weed is slimy, bleached white in a foul way, or coated in oil or scum, leave it.",
        ],
      },
    ],
  },
  {
    id: "small-game-fish-butchery",
    kind: "guide",
    domain: "food",
    title: "Small-Game & Fish Field Dressing and Butchery",
    summary:
      "Bleed, gut, and joint rabbit, pigeon, pheasant, trout, and mackerel cleanly, and check organs for signs that the animal should not be eaten.",
    severity: "high",
    tags: ["butchery", "rabbit", "pigeon", "pheasant", "trout", "mackerel", "field dressing"],
    minutes: 13,
    related: ["field-dressing", "improvised-fishing", "uk-freshwater-fishing", "food-preservation"],
    sections: [
      {
        heading: "Clean hands, clean cuts",
        body: [
          "The shorter field-dressing page covers the general order. This page is the practical butchery for the animals and fish people actually meet in Britain and Ireland.",
        ],
        steps: [
          "Work on a clean board or washed rock, away from the sleeping place and the water source.",
          "Bleed the animal soon after death if you can. Hang a rabbit head-down and open the throat vessels, or cut the throat of a bird.",
          "Keep guts away from the meat. A punctured bowel taints the carcass. If that happens, wash the meat at once with clean water and cook it thoroughly.",
          "Wash hands, knife, and board before handling food that will not be cooked again.",
        ],
      },
      {
        heading: "Rabbit, pigeon, and pheasant",
        steps: [
          "Rabbit: remove the head and feet, slit the belly skin, and pull the guts down and out. Keep the liver, heart, and kidneys only if they look normal. Joint into shoulders, saddle, and legs.",
          "Pigeon: pluck or skin. Skinning is faster and loses some fat. Remove the crop at the neck, then the guts from a small belly opening.",
          "Pheasant: hang and pluck if you want the skin. Draw the bird, and keep the shot-damaged meat only after cutting out bruised tissue and shot.",
          "Cook game thoroughly. Pink meat near bone is a risk you do not need.",
        ],
      },
      {
        heading: "Trout and mackerel",
        steps: [
          "Kill the fish promptly. Trout: slit the belly from vent to gills, remove guts and the dark kidney line under the backbone, and rinse.",
          "Mackerel spoils fast. Gut it soon after landing, keep it cool, and eat or preserve it the same day.",
          "Scale only if the recipe needs it. Trout and mackerel can be cooked with scales on and the skin eaten or lifted after cooking.",
          "Check the belly. A fish with a sour smell, milky eyes that are sunken and dry, or flesh that does not spring back is not worth the risk.",
        ],
      },
      {
        heading: "Organs and parasites",
        bullets: [
          "A healthy liver is even in colour. White spots, cysts, unusual swelling, or a foul smell mean discard the liver and be cautious with the whole carcass.",
          "White threads or cysts in flesh are a reason to cook thoroughly or discard that portion.",
          "Do not eat an animal found dead, or one that behaved strangely before death.",
          "Bury or burn guts away from camp. They draw foxes, rats, and flies.",
        ],
      },
    ],
  },
  {
    id: "solar-food-dehydrator",
    kind: "guide",
    domain: "cooking",
    title: "Solar Food Dehydrator Build",
    summary:
      "Build a passive solar dryer for UK summer fruit, herbs, and greens, and know why meat jerky needs controlled heat rather than a cardboard box.",
    severity: "routine",
    tags: ["dehydrator", "solar dryer", "drying", "fruit", "herbs", "jerky"],
    minutes: 11,
    related: ["zero-power-preservation", "pemmican-biltong-hardtack", "clay-pit-bbq", "uk-weather-forecasting"],
    sections: [
      {
        heading: "What a UK solar dryer can do",
        body: [
          "A passive dryer uses a dark absorber, a clear cover, and a chimney effect to move warm air over food. In a bright British summer it can dry apple rings, herbs, beans, and leafy greens. It is unreliable for meat. Meat needs a controlled temperature that a cardboard box cannot promise on a cloudy day.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "DO NOT SOLAR-DRY MEAT CASUALLY",
            text: "Half-dry meat grows bacteria and mould. Use the biltong or pemmican methods with proper salt, air, and dryness checks. If you cannot keep meat safely dry, cook and eat it, or preserve it another way.",
          },
        ],
      },
      {
        heading: "Build",
        diagram: "solar-dryer",
        steps: [
          "Make a box or a stacked set of trays with mesh or clean cloth shelves so air can pass through the food.",
          "Paint or line the sun-facing absorber dark. Cover the face with glass, clear plastic, or a clean PET sheet, leaving a lower inlet and an upper outlet.",
          "Angle the face towards the midday sun. In the UK that is roughly south. Raise the back so rain runs off.",
          "Keep insects out with fine mesh. A dryer that fills with flies is not preserving food.",
          "Bring the dryer in, or cover it, if rain is coming. One wet night undoes a day’s drying.",
        ],
      },
      {
        heading: "Drying food",
        steps: [
          "Slice fruit thin and even. Dip apple in lemon water if you want less browning.",
          "Herbs dry faster in shade and moving air than in fierce sun, which bleaches flavour. Use the dryer on a mild setting, or hang bunches indoors.",
          "Greens should be washed, shaken dry, and dried until crisp.",
          "Food is done when it is leathery or crisp as the type requires, with no cool damp centre. Cool it before packing, or trapped steam wets the batch.",
          "Store in dry jars. Check after two days. If moisture beads inside the jar, dry the food again.",
        ],
      },
    ],
  },
];
