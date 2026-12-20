import type { Article } from "./types";

export const sanitationGuides: Article[] = [
  {
    id: "twin-bucket-toilet",
    kind: "guide",
    domain: "sanitation",
    title: "Twin-Bucket Toilet, Latrines & Composting",
    summary:
      "Separate urine from solids, cover waste to stop flies and smell, and site an emergency pit so it cannot poison the water you drink.",
    severity: "high",
    tags: ["toilet", "twin bucket", "latrine", "slit trench", "composting", "sawdust", "sanitation", "hygiene"],
    minutes: 12,
    related: ["sanitation", "diy-ash-soap", "offgrid-hygiene-care", "pest-proof-food-stores", "composting-sanitation"],
    sections: [
      {
        heading: "Why separation works",
        body: [
          "Most of the smell and fly problem in a failed toilet comes from urine mixing with faeces. Keep them apart and cover the solids, and a household can stay usable for weeks without mains drainage.",
          "Urine from a healthy person is usually low-risk if it is kept away from drinking water. Faeces carry the diseases that cause diarrhoea outbreaks. Treat the solids bucket as the dangerous one.",
        ],
        diagram: "twin-bucket",
      },
      {
        heading: "Build the twin-bucket system",
        steps: [
          "Use two sturdy buckets with lids. Mark one URINE and one SOLIDS. A toilet seat that sits on the solids bucket makes it usable for children and older people.",
          "Put a layer of dry cover material in the solids bucket: sawdust, wood ash, peat, dry soil, or shredded paper. After each use, cover the solids completely. You should not be able to see or smell them.",
          "Urinate into the urine bucket, or into a separate bottle or jug if that is easier. Keep the urine bucket lidded. Empty it daily onto ground well away from the house, the well, and any stream, or dilute it and put it on non-food ground if the soil can take it.",
          "When the solids bucket is about two-thirds full, close the lid, swap in a clean bucket, and move the full one to a sealed holding place outdoors, away from food and rain.",
          "Wash hands with soap and water after every visit. Keep a tippy-tap or a jug and basin beside the toilet, not in the kitchen.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "Wood ash and sawdust both dry the waste and cut smell. Peat works the same way. Do not use kitchen scraps or wet garden waste as cover; they feed flies.",
          },
          {
            kind: "warning",
            title: "WARNING",
            text: "Do not put faeces on a vegetable bed. Do not empty a solids bucket into a street drain, a stream, or a neighbour’s garden. Bagged waste still needs a safe burial or a sealed store until collection returns.",
          },
        ],
      },
      {
        heading: "Emergency pit latrine or slit trench",
        body: [
          "A pit is for a group that will stay put for more than a few days and has ground that can be dug. In a town terrace, buckets are usually safer than digging beside the house.",
        ],
        diagram: "pit-latrine",
        steps: [
          "Site the pit at least 30 m downhill from any well, spring, stream, or rainwater butt, and well away from the kitchen and the sleeping area. Do not dig where flood water or a high water table will fill the hole.",
          "Dig a slit trench about 60 cm deep, or a deeper pit if the ground is firm and you can shore the sides. Keep the spoil beside the hole so each use can be covered.",
          "After each use, cover the waste with a layer of soil. Add ash or sawdust if you have it. Keep a lid, board, or sack over the opening so flies cannot land.",
          "When the waste is within about 30 cm of the surface, fill the pit with soil, mound it, and mark it. Dig a new pit. Do not reopen an old one.",
          "Build a simple screen for privacy and a handwashing point at the exit, not inside the trench.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "A latrine uphill of a water source, or closer than 30 m, can put sewage into the water everyone drinks. If you cannot meet the distance and the downhill rule, use sealed buckets.",
          },
        ],
      },
      {
        heading: "Composting toilet basics",
        body: [
          "A composting toilet is a managed system, not a garden heap with a seat on it. Solids need carbon cover, air, time, and a second chamber so fresh waste is never mixed with finished material.",
        ],
        bullets: [
          "Divert urine. A wet pile smells, breeds flies, and composts badly.",
          "Cover every deposit with sawdust, wood shavings, or dry leaves. The pile should look and smell like a forest floor, not like a toilet.",
          "Use two chambers or two bins. Fill one, seal it, and leave it for a long rest while the second is in use. A short household crisis is not long enough to call the result safe compost.",
          "Keep rain out and leachate in. Liquid running from a compost toilet is sewage.",
          "Until you have a proven long retention and a safe disposal route, treat the output as human waste and bury it away from food and water.",
        ],
      },
      {
        heading: "Flies, smell, and the daily round",
        checklist: [
          "Lids on both buckets whenever they are not in use.",
          "Cover material kept dry in a sack or bin with a scoop that never goes in the kitchen.",
          "Urine emptied daily.",
          "Solids bucket swapped before it is full.",
          "Floor and seat wiped with a bleach solution kept only for the toilet area.",
          "Handwashing water and soap at the exit.",
          "A torch or lamp so nobody walks the route in the dark.",
        ],
      },
    ],
  },
  {
    id: "diy-ash-soap",
    kind: "guide",
    domain: "sanitation",
    title: "Wood-Ash Soap, Off-Grid Laundry & Handwashing",
    summary:
      "Make a simple soap from wood-ash lye and fat, wash clothes and bodies without mains water, and set up a tippy-tap so dirty hands do not undo the work.",
    severity: "high",
    tags: ["soap", "lye", "wood ash", "laundry", "tippy-tap", "handwashing", "hygiene"],
    minutes: 11,
    related: ["twin-bucket-toilet", "offgrid-hygiene-care", "sanitation", "boiling-water"],
    sections: [
      {
        heading: "Handwashing comes before soap-making",
        body: [
          "Soap matters because plain water does not lift grease and faecal contamination well. If you already have shop soap, use that. Make ash soap only when the shop supply is gone.",
          "Wash hands after the toilet, after handling waste or raw meat, before cooking, and before eating. A 20-second wash with soap beats a quick rinse.",
        ],
        diagram: "tippy-tap",
      },
      {
        heading: "Build a tippy-tap",
        steps: [
          "Hang a clean plastic bottle or jerrycan with a small hole or a loose cap, above a basin, so a foot pedal or a stick tips it and water runs over the hands.",
          "Put soap in a stocking, a drilled tin, or a soap dish tied beside the tap so it is not dropped in mud.",
          "Catch the waste water in the basin and empty it away from the kitchen and the drinking-water store.",
          "Refill from treated water. Do not use flood water or ditch water for handwashing if you have any cleaner supply.",
        ],
      },
      {
        heading: "Wood-ash lye",
        body: [
          "Hardwood ash, from oak, ash, beech, or similar, gives a stronger lye than softwood ash. The liquid is caustic. It burns skin and eyes.",
        ],
        steps: [
          "Collect clean white and grey ash from a wood fire. Avoid coal ash, painted wood, and treated timber.",
          "Put the ash in a plastic or wooden tub with a hole and a filter of straw or cloth. Do not use aluminium; lye attacks it.",
          "Pour rainwater slowly through the ash and catch the brown liquid. That liquid is lye. Wear eye protection and gloves, or at least keep your face back and wash any splash at once with plenty of water.",
          "A traditional strength test is that a fresh egg or a potato just floats. This is rough. If the lye is weak, boil it down carefully outdoors. If it is very strong, it will burn.",
          "Store lye in a marked, lidded container out of reach of children. Label it. Never store it in a drinks bottle.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Lye is not a drink, a cleaner for skin, or a wound wash. If it splashes an eye, rinse with clean water for at least 15 minutes and get medical help. Keep vinegar nearby only for the work surface, not as a treatment you rely on for eyes.",
          },
        ],
      },
      {
        heading: "Soap from fat or oil",
        steps: [
          "Render clean fat: simmer beef or mutton fat, or use saved cooking oil that is not rancid. Strain out the solids.",
          "Warm the fat until it is liquid. Warm the lye separately to a similar heat. Work outdoors or in a very well ventilated place.",
          "Stir the lye into the fat, slowly, in one direction. Keep stirring as it thickens. This can take a long time with ash lye.",
          "When the mix looks like thin custard and a cooled drop no longer separates into oil and water, pour it into a mould or a lined box.",
          "Leave it to harden for days to weeks. Fresh ash soap is soft and harsh. Cure it, then test a small wash. If it stings, it still holds free lye; leave it longer or use it only for laundry.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Homemade soap is a hygiene tool, not a cosmetic. If it burns, stop using it on skin. Do not give it to infants.",
          },
        ],
      },
      {
        heading: "Laundry and sanitising without mains water",
        bullets: [
          "Wash bodies and clothes in separate water. Do not wash nappies in the cooking pot.",
          "Soak, then wash the dirtiest items last. Rinse in the cleanest water you have.",
          "Boil underwear, tea towels, and cloths used on wounds or babies if illness is in the house. A rolling boil is the reliable sanitiser when you have fuel.",
          "Sun and wind dry clothes and reduce germs. Hang washing where it cannot drip onto food or drinking water.",
          "A little bleach, used at the dose in the water calculator and kept off skin, can sanitise hard surfaces. Rinse food-contact surfaces with clean water afterwards.",
          "Save grey water for the toilet flush or for ground well away from vegetables you eat raw.",
        ],
      },
    ],
  },
  {
    id: "offgrid-hygiene-care",
    kind: "guide",
    domain: "sanitation",
    title: "Menstrual, Infant & Elderly Hygiene Without Mains Water",
    summary:
      "Keep periods, babies, and older people clean and safe when taps, nappies, and laundry services have stopped.",
    severity: "high",
    tags: ["menstrual", "infant", "elderly", "hygiene", "nappies", "no mains water", "care"],
    minutes: 9,
    related: ["diy-ash-soap", "twin-bucket-toilet", "sanitation", "ors-recipe"],
    sections: [
      {
        heading: "Water budget for care",
        body: [
          "Care hygiene fails when the household spends the drinking water on washing. Set aside a washing ration after drinking and cooking water are secured. The ration calculator on the Tools page includes sanitation water.",
          "Use the cleanest water for drinking, infant feeds, and wound care. Use the next cleanest for face, hands, and period care. Use wash water last for floors and the toilet area.",
        ],
      },
      {
        heading: "Periods without a shop",
        bullets: [
          "Washable cloth pads, folded clean cotton, or a boiled and dried cloth are the practical fallback. Change them often.",
          "Rinse used cloths in cold water first, then wash with soap, then boil if you can. Dry them fully in sun or moving air.",
          "Store clean cloths in a closed bag. Keep a separate wash bag for used ones.",
          "A menstrual cup can be boiled between cycles if you have one and clean water. Do not improvise a cup from unknown plastic.",
          "Period pain relief is ordinary paracetamol or ibuprofen if you have it and can take it. Heavy bleeding, fever, or severe pain still needs medical help if any route exists.",
        ],
        callouts: [
          {
            kind: "note",
            title: "NOTE",
            text: "Do not put period waste in the solids compost as if it were garden material. Bag or wrap it and put it with other sanitary waste, away from flies and water.",
          },
        ],
      },
      {
        heading: "Infants",
        steps: [
          "Wash your hands before every feed and every nappy change.",
          "If formula is the feed, use boiled water cooled to the right temperature, and sterilise bottles and teats by boiling. Do not stretch formula with extra water.",
          "Breast milk remains the safer feed when water and fuel are uncertain, if the mother can feed and is not advised otherwise by a clinician.",
          "Clean the nappy area with clean water and a cloth. Pat dry. Change wet cloths promptly so the skin does not break down.",
          "Wash cloth nappies separately from kitchen cloths. Soak, wash, rinse, and dry fully.",
          "A baby with fewer wet nappies, a dry mouth, sunken eyes, or unusual sleepiness needs fluids and urgent help. Use oral rehydration only as directed for the child’s age.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Never give a baby untreated water, and never make up feed with less powder to “save” formula. Both cause harm. If a baby is floppy, not feeding, or hard to wake, get emergency help.",
          },
        ],
      },
      {
        heading: "Older people and anyone who cannot wash themselves",
        bullets: [
          "Wash the face, hands, armpits, groin, and feet daily if full bathing is impossible. Dry skin folds well.",
          "Change bedding and clothing when they are wet or soiled. Damp skin in a cold house leads to sores and chest infections.",
          "Help with the toilet early. Waiting causes falls and skin damage.",
          "Watch for confusion, which in an older person can be infection, dehydration, cold, or low blood sugar rather than “just age”.",
          "Keep medicines, glasses, hearing aids, and a written list of conditions with the person, and copy them onto the family emergency card.",
        ],
      },
    ],
  },
  {
    id: "pest-proof-food-stores",
    kind: "guide",
    domain: "sanitation",
    title: "Protect Food Stores from Rats, Mice, Flies & Weevils",
    summary:
      "Keep a winter store edible: metal tins, dry grain, baitless traps, and a kitchen that does not feed rodents.",
    severity: "high",
    tags: ["rats", "mice", "flies", "weevils", "food store", "diatomaceous earth", "bay leaves", "traps"],
    minutes: 9,
    related: ["twin-bucket-toilet", "long-life-foods", "sanitation", "food-preservation"],
    sections: [
      {
        heading: "What actually protects food",
        body: [
          "Rats and mice chew paper, thin plastic, and wood. Grain weevils arrive inside grain and multiply in warmth. Flies breed on uncovered waste and wet food. The store has to defeat all four.",
        ],
        bullets: [
          "Decant rice, oats, flour, and pasta into metal tins or glass jars with tight lids. A sack on the floor is a feeding station.",
          "Keep the store cool, dry, and off the ground. Inspect jars weekly for silk, dust, or live insects.",
          "Bay leaves in a grain tin are a traditional deterrent, not a guarantee. They help most when the grain was clean and dry to start with.",
          "Food-grade diatomaceous earth, used as the packet directs and kept out of the air you breathe, can be dusted in dry voids where insects crawl. Do not mix an unknown powder into food.",
          "Freeze suspect grain for several days if you still have a freezer, or heat it in an oven until the centre is hot, then cool and reseal. Weevils and eggs die with heat; the grain must be dry afterwards.",
        ],
      },
      {
        heading: "Rats and mice",
        steps: [
          "Block holes wider than a pencil for mice, and wider than a thumb for rats. Use metal mesh, not foam alone.",
          "Clear spilled grain, pet food, and compost scraps every night. A fed rodent stays.",
          "Set snap traps on the runs, along walls, baited with a smear of food. Check them daily. Keep traps away from children and pets.",
          "A bucket trap can work without poison: a ramp, a bait, and a deep bucket the animal cannot jump from. Check it and deal with a trapped animal promptly and humanely.",
          "Do not use loose rodent bait where children, dogs, cats, or hens can reach it. Poisoned rodents also poison whatever eats them.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Rat urine and droppings can carry disease. Do not sweep dry droppings into the air. Wet them with disinfectant or soapy water, wipe, and wash your hands.",
          },
        ],
      },
      {
        heading: "Flies and zero-waste kitchen hygiene",
        bullets: [
          "Cover every open food. A cloth, a lid, or a net is enough.",
          "Empty the food-waste bucket daily into a lidded compost or a buried pit away from the door.",
          "Wash dishes soon after eating. Dried food on a plate is a fly nursery.",
          "Keep the twin-bucket toilet lidded and covered. Flies move from faeces to food.",
          "Hang a simple bottle trap for flies away from the table if numbers rise: sweet bait, a funnel, and no escape.",
        ],
      },
      {
        heading: "Weekly store check",
        checklist: [
          "No droppings, gnaw marks, or grease smears on walls.",
          "All grain in sealed metal or glass.",
          "No damp, mould, or burst bags.",
          "Traps checked and reset.",
          "Bins and toilet buckets emptied and lids closed.",
          "First-in, first-out: older food eaten before newer stock.",
        ],
      },
    ],
  },
];
