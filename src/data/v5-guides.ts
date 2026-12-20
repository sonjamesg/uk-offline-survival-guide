import type { Article } from "./types";

export const v5Guides: Article[] = [
  {
    id: "emergency-childbirth",
    kind: "guide",
    domain: "medicine",
    title: "Emergency Childbirth & Infant Care Off-Grid",
    summary:
      "What to do if a baby arrives before help does: a calm delivery, the cord, the placenta, heavy bleeding, and keeping a newborn warm. Call 999 or 112 as soon as you can.",
    severity: "critical",
    tags: ["childbirth", "newborn", "placenta", "postpartum", "infant", "oral rehydration", "bottles"],
    minutes: 14,
    related: ["ors-recipe", "offgrid-hygiene-care", "sanitation", "uk-emergency-help"],
    sections: [
      {
        heading: "Get help, then prepare",
        steps: [
          "Call 999 or 112 and say a baby is coming. Follow the call handler. If phones are dead, send someone for a midwife, neighbour, or any clinician who can reach you.",
          "Wash hands. Lay clean cloths, a hat for the baby, two clean ties or clamps, and a clean blade that has been boiled if you have fuel.",
          "Keep the room warm. A newborn loses heat fast, especially in a British or Irish winter.",
          "Do not give the mother food if she may need an operation. Small sips of water are fine if she wants them.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "This is emergency self-help when no midwife can arrive. It is not a home-birth plan. Bleeding that soaks pads, a baby who does not breathe, a cord coming before the baby, or a baby coming bottom-first needs emergency help now.",
          },
        ],
      },
      {
        heading: "Birth",
        diagram: "birth-support",
        steps: [
          "When the head crowns, support it gently. Do not pull the baby out. Ask the mother to pant rather than push hard for a moment if the head is coming very fast.",
          "Feel once for a cord around the neck. If it is loose, ease it over the head. If it is tight and you cannot slip it, get the baby out promptly and deal with the cord immediately after. Do not cut a cord that is still the baby’s only oxygen until the baby is born, unless a clinician on the phone tells you to.",
          "The shoulders usually follow with the next contraction. Support the baby’s head and body. A newborn is slippery. Dry the baby at once and put the baby skin-to-skin on the mother’s chest, then cover both.",
          "If the baby does not cry or breathe, dry and rub the back firmly. Open the airway by keeping the head in a neutral position, not tipped far back. If there is still no breathing, start newborn resuscitation only if you are trained, and keep calling for help.",
          "Wipe the mouth and nose only if they are blocked. Routine deep suction is not needed for a baby who is breathing.",
        ],
      },
      {
        heading: "Cord and placenta",
        steps: [
          "Wait until the cord stops pulsing if you can, often a few minutes, unless the baby needs immediate help.",
          "Tie or clamp the cord in two places: about 15 cm from the baby, and a second tie about 5 cm further along. Cut between the ties with a clean blade. Check the stump is not bleeding.",
          "The placenta usually delivers within 30 to 60 minutes. Do not pull the cord. Ask the mother to push gently when she feels the urge, and keep the placenta for the midwife to check.",
          "After the placenta is out, rub the top of the womb firmly through the abdomen so it stays hard. A soft, boggy womb bleeds.",
        ],
      },
      {
        heading: "Heavy bleeding after birth",
        steps: [
          "Heavy bleeding is an emergency. Call 999. Keep rubbing the womb until it is firm.",
          "Put the baby to the breast if the mother can. Suckling helps the womb contract.",
          "Keep the mother warm and lying down. Save soaked cloths so helpers can see how much blood was lost.",
          "Do not pack the vagina with cloth.",
        ],
      },
      {
        heading: "Newborn warmth, feeds, and bottles",
        bullets: [
          "Skin-to-skin, a hat, and dry covers. Check the baby stays pink and warm, not blue or floppy.",
          "Breast milk is the safest feed when water and fuel are uncertain, if the mother can feed.",
          "If formula is used, make it with water that has been boiled and cooled as the tin directs. Do not dilute it to make it last.",
          "Sterilise bottles and teats by boiling for 10 minutes when you have fuel. If you cannot boil, wash in the cleanest hot soapy water, rinse with boiled water, and use immediately.",
          "Oral rehydration is for a baby or child with diarrhoea, and only in the strength meant for their age. A baby who is not feeding, has fewer wet nappies, or is hard to wake needs urgent help.",
        ],
      },
    ],
  },
  {
    id: "emergency-dental-care",
    kind: "guide",
    domain: "medicine",
    title: "Emergency Dental Care Without a Dentist",
    summary:
      "Ease severe toothache, spot an abscess that is becoming sepsis, protect a broken tooth, and re-implant a knocked-out adult tooth within 30 minutes.",
    severity: "high",
    tags: ["toothache", "abscess", "dental", "clove oil", "knocked-out tooth", "filling"],
    minutes: 10,
    related: ["dental-emergencies", "wound-care", "ors-recipe"],
    sections: [
      {
        heading: "When toothache is an emergency",
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Facial swelling, fever, difficulty swallowing or breathing, swelling that closes an eye, or a person who is confused or very unwell is a spreading dental infection. Call 999. Do not wait for a temporary filling.",
          },
        ],
        bullets: [
          "Rinse with warm salt water: half a teaspoon of salt in a cup of warm water that has been boiled and cooled.",
          "Paracetamol or ibuprofen can help if the person can take them. Do not put aspirin on the gum; it burns the tissue.",
          "Keep the mouth clean. Avoid very hot, cold, or sweet food on the sore side.",
        ],
      },
      {
        heading: "Temporary cover",
        bullets: [
          "Clove oil on a tiny piece of cotton can dull pain for a short time. Keep it off the tongue and out of children’s reach. It is not a cure.",
          "A lost filling can be covered with dental wax, sugar-free gum, or a clean temporary filling paste if you have one.",
          "Zinc oxide powder mixed with a drop of clove oil, or plain beeswax softened in the hand, can cover a cavity for a short time. Keep the mix clean and replace it when it falls out.",
          "A broken tooth with a sharp edge can cut the tongue. Cover the edge with wax. Save any large fragment in milk.",
        ],
      },
      {
        heading: "Knocked-out adult tooth",
        steps: [
          "Hold the tooth by the crown, not the root.",
          "If it is dirty, rinse briefly with milk or saline. Do not scrub and do not use soap.",
          "Re-implant it within 30 minutes if you can, the right way round, and have the person bite gently on clean cloth.",
          "If you cannot put it back, store it in milk, saliva, or saline. Do not store it dry or in plain water.",
          "Baby teeth are not re-implanted. Get dental care as soon as any route exists. After 30 minutes the chance of success falls, but the tooth is still worth keeping moist.",
        ],
      },
    ],
  },
  {
    id: "vet-first-aid",
    kind: "guide",
    domain: "medicine",
    title: "Pet, Working-Dog & Livestock First Aid",
    summary:
      "UK adder bites, ticks, wounds, poisoning, choking, bloat, and dehydration in dogs, cats, hens, and rabbits. Human medicines can kill animals.",
    severity: "high",
    tags: ["dog", "cat", "adder", "tick", "poison", "bloat", "livestock", "veterinary"],
    minutes: 11,
    related: ["garden-livestock-pets", "ticks-lyme-adder", "wound-care"],
    sections: [
      {
        heading: "Adder bite in a dog",
        steps: [
          "Keep the dog still and carry it if you can. Movement spreads venom.",
          "Do not cut the bite, suck it, or put on a tourniquet.",
          "Remove a collar if the face or neck is swelling.",
          "Get to a vet if any route exists. Adder bites can kill dogs, especially small dogs bitten on the face.",
          "Cats are bitten less often but still need urgent care.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not give a dog or cat paracetamol, ibuprofen, or aspirin unless a vet has said so. Paracetamol kills cats.",
          },
        ],
      },
      {
        heading: "Ticks, cuts, and bandages",
        bullets: [
          "Remove a tick with a tick tool or fine tweezers, close to the skin, pulling straight out. Do not burn it or cover it in oil.",
          "Wash a cut with clean water. Press to stop bleeding. Cover with a clean bandage that is firm, not tight enough to swell the paw.",
          "Check toes and the bandage twice a day. A cold, swollen paw means the bandage is too tight.",
          "Stop a dog licking a wound with a loose cover or a cone if you have one.",
        ],
      },
      {
        heading: "Poisoning, choking, bloat, and thirst",
        bullets: [
          "Rat bait, antifreeze, slug pellets, chocolate, grapes, raisins, onions, garlic, and xylitol are common pet poisons. Note what was eaten and when. Do not make the animal vomit unless a vet tells you to.",
          "If a dog is choking and you can see the object, try to remove it only if you can do so without pushing it deeper. If the dog collapses, start animal first aid only if trained, and get help.",
          "A dog with a swollen, hard belly, restlessness, and unproductive retching may have bloat. This is an emergency. Do not wait.",
          "Dehydration: dry gums, skin that stays tented, weakness. Offer clean water in small amounts. A collapsed animal needs urgent care.",
          "Hens and rabbits: isolate a sick animal, give water and shade, and do not add it back to the flock until it is well. A rabbit that stops eating for a day is seriously ill.",
        ],
      },
    ],
  },
  {
    id: "vehicle-survival-12v",
    kind: "guide",
    domain: "scenarios",
    title: "Vehicle Survival, Recovery & 12V Salvage",
    summary:
      "Stay alive in a stranded car in winter, recover from mud or snow, store fuel safely, and use a 12V battery without starting a fire.",
    severity: "high",
    tags: ["car", "stranded", "12v", "battery", "siphon", "snow", "recovery", "alternator"],
    minutes: 12,
    related: ["stranded-vehicle", "winter-room-heat", "offgrid-power-devices", "indoor-heating-carbon-monoxide"],
    sections: [
      {
        heading: "Stranded in a car in winter",
        steps: [
          "Stay with the vehicle unless help is clearly closer on foot and the route is safe. A car is easier to find than a person in a ditch.",
          "Clear snow from the exhaust before running the engine. A blocked exhaust fills the car with carbon monoxide.",
          "Run the engine only long enough to warm the cabin, then switch it off. Crack a downwind window slightly.",
          "Use blankets, spare clothes, and shared body heat. Huddle. Keep hands and feet dry.",
          "A candle is a poor heater and a fire risk. If you use one for light, keep it stable, watched, and away from seats. Never leave it burning while you sleep. Never use a camping stove or barbecue in the car.",
          "Tie a bright cloth to the aerial so searchers can see the car.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Headache, dizziness, or several people becoming drowsy in a running car is carbon monoxide. Switch off, get fresh air, and clear the exhaust.",
          },
        ],
      },
      {
        heading: "Fuel",
        bullets: [
          "Do not siphon petrol by mouth. Use a proper siphon pump. Petrol vapour ignites easily. No smoking, no sparks.",
          "Store petrol and diesel in approved containers, outside living rooms, away from the house if you can.",
          "Fuel goes stale. In a long crisis, use older fuel first and keep containers full and sealed to reduce condensation.",
          "Diesel can wax in a hard freeze. Keep vehicles sheltered if you still need them.",
        ],
      },
      {
        heading: "Mud and snow recovery",
        steps: [
          "Straighten the wheels. Clear snow or mud from in front of the driven wheels.",
          "Put grit, gravel, a mat, or branches under the driving wheels.",
          "Move off gently. Spinning wheels dig deeper.",
          "A second vehicle can tow only with a proper tow rope and a clear pull. Keep people out of the line of a snapping rope.",
        ],
      },
      {
        heading: "12V salvage",
        diagram: "car-12v",
        bullets: [
          "A car battery can run 12V LED lights, a radio, or a USB adapter made for 12V. Fuse the positive lead close to the battery.",
          "Red or marked positive, black negative. A short circuit can weld metal and start a fire. Remove rings and watches.",
          "Do not charge a car battery indoors without ventilation. Charging can release hydrogen.",
          "An alternator only charges when the engine runs. It is not a free generator once the engine has stopped.",
          "Useful parts from a vehicle that is truly abandoned: mirrors for signalling, seatbelts for lashing, copper wire, hoses, and engine oil for a simple lamp. Do not strip a vehicle that someone may still need, and do not take parts from a crashed vehicle until it is safe.",
        ],
      },
    ],
  },
  {
    id: "long-term-water-engineering",
    kind: "guide",
    domain: "water",
    title: "Long-Term Water: Rain, Filters & Springs",
    summary:
      "Harvest roof water with a first-flush diverter, store it, dose bleach, build a slow-sand filter, and find springs without drinking untreated groundwater.",
    severity: "high",
    tags: ["rainwater", "first flush", "IBC", "slow sand", "spring", "bleach", "filter"],
    minutes: 12,
    related: ["rainwater", "filtration", "chemical-purification", "water-storage", "boiling-water"],
    sections: [
      {
        heading: "How much roof water you can catch",
        body: [
          "One millimetre of rain on one square metre of roof is about 1 litre, before losses. A 50 m² roof in 10 mm of rain can yield about 500 litres if the gutters and tank can take it.",
          "Bird droppings, moss, and roof dust wash off in the first minutes of rain. Throw that first flush away.",
        ],
        diagram: "first-flush",
      },
      {
        heading: "First-flush diverter and storage",
        steps: [
          "Take the downpipe into a vertical chamber or a capped pipe that fills first. Size it at about 0.5 to 1 litre for each square metre of roof, more if the roof is dirty.",
          "When the chamber is full, later rain overflows into the tank. A small weep hole lets the chamber empty slowly between showers.",
          "Store water in a covered water butt or a food-grade IBC, out of sunlight, with a tap above the sediment.",
          "Keep the tank screened against mosquitoes and animals.",
          "Treat stored rainwater before drinking. Use the bleach dose in the water calculator, or boil it. Roof water is not automatically safe.",
        ],
      },
      {
        heading: "Slow-sand and charcoal filter",
        diagram: "slow-sand",
        steps: [
          "Use a clean barrel with a tap near the bottom. Lay gravel, then coarse sand, then fine sand. A cloth under the gravel stops sand blocking the tap.",
          "Keep several centimetres of water above the sand at all times. The living layer on the sand surface does the fine cleaning, and it dies if the filter dries out.",
          "Run water slowly. A fast pour punches through and does little.",
          "Charcoal from clean wood can sit in a middle layer to improve taste. It does not replace boiling or bleach.",
          "A new slow-sand filter needs time to ripen. Until the water is reliably clear and you have a treatment step, boil the output.",
        ],
      },
      {
        heading: "Springs and groundwater",
        bullets: [
          "A spring is where groundwater comes to the surface, often at a slope change, a clay layer, or a green flush in dry weather.",
          "Collect from the point where the water emerges, not from a stagnant pool below a field or a road.",
          "In Britain and Ireland, farmland springs can carry slurry, fertiliser, and animal waste. Treat the water.",
          "Do not dig a well beside a latrine, a graveyard, or a flooded ditch.",
        ],
      },
    ],
  },
  {
    id: "zero-power-preservation",
    kind: "guide",
    domain: "storage",
    title: "Zero-Power Food Preservation",
    summary:
      "Ferment vegetables, clamp roots, smoke or salt-cure meat, and water-glass eggs when there is no fridge.",
    severity: "high",
    tags: ["fermentation", "sauerkraut", "root cellar", "smoking", "jerky", "water glass", "eggs"],
    minutes: 12,
    related: ["food-preservation", "long-life-foods", "home-canning-uk", "garden-livestock-pets"],
    sections: [
      {
        heading: "Lacto-fermentation",
        body: [
          "Salt draws water from cabbage or other vegetables and lets lactic acid bacteria sour the food. The acid preserves it and keeps some vitamin C through winter.",
        ],
        steps: [
          "Weigh the shredded cabbage. Add 2 percent salt by weight: 20 g salt per 1 kg cabbage.",
          "Massage until the cabbage weeps. Pack it tightly into a clean jar so the brine covers the shreds.",
          "Keep the cabbage under the brine with a weight. Cover so dust stays out but gas can escape.",
          "Leave it cool, around 15 to 20°C, for one to four weeks. Taste when it is pleasantly sour.",
          "If it smells rotten, grows pink or black mould, or the brine is slimy and foul, throw it out. A white film can be skimmed if the food underneath smells clean and sour.",
        ],
      },
      {
        heading: "Earth clamp and sand store",
        diagram: "earth-clamp",
        bullets: [
          "Potatoes, carrots, beetroot, and turnips keep for months in a clamp: a heap on straw, covered with more straw, then soil, with a little ventilation at the top.",
          "Keep the clamp drained. A wet clamp rots.",
          "Apples keep in a cool shed, not touching, and checked weekly. Remove any that soften.",
          "Onions and garlic need dry air and a net or tray, not a sealed bag.",
          "Do not store potatoes with apples. Apples speed potato sprouting.",
        ],
      },
      {
        heading: "Smoke and salt cure",
        bullets: [
          "Jerky needs lean meat, salt, and thorough drying. A simple cure is about 25 to 30 g salt per kg of meat, kept cold while it cures, then dried until it is hard and does not feel damp in the middle.",
          "A cold smoker flavours food. It does not cook it and does not make unsafe meat safe. Hot smoking must cook the food through.",
          "Fish and meat from unknown sources can carry parasites. Cook thoroughly unless the preservation method is one you know is safe.",
          "Keep smoked food dry and covered. Damp British air moulds it quickly.",
        ],
      },
      {
        heading: "Water-glassing eggs",
        steps: [
          "Use fresh, clean, unwashed eggs with intact shells. Do not wash them first; washing removes the natural bloom.",
          "Traditional water glass is a solution of sodium silicate. If you have it, follow the packet ratio, often about 1 part water glass to 9 parts boiled and cooled water.",
          "Submerge the eggs fully in a clean crock and keep them cool and covered.",
          "Discard any egg that floats, cracks, or smells wrong when opened.",
          "If you have no sodium silicate, do not invent a substitute from washing soda and call it safe for a year. Eat fresh eggs first and preserve only what you can check.",
        ],
      },
    ],
  },
  {
    id: "seed-saving-calendar",
    kind: "guide",
    domain: "growing",
    title: "Seed Saving, Soil Fertility & the UK Year",
    summary:
      "Save wet and dry seed, feed soil with nettle and compost, protect plants with cloches, and follow a month-by-month sowing and harvest calendar for Britain and Ireland.",
    severity: "routine",
    tags: ["seed saving", "compost", "nettle fertiliser", "comfrey", "cloche", "sowing calendar"],
    minutes: 12,
    related: ["survival-gardening", "cornwall-fast-crops", "cornwall-growing-tactics", "rainwater"],
    sections: [
      {
        heading: "Saving seed",
        bullets: [
          "Save seed from healthy, open-pollinated plants, not from hybrids if you want the same crop next year.",
          "Dry seed: beans, peas, brassicas, and lettuce. Leave pods or heads on the plant until they rattle, then dry them further indoors and store cool and dry.",
          "Wet seed: tomatoes and squash. Scoop the seed into a jar with a little water, leave it two or three days until a mould film forms, then rinse, dry, and store.",
          "Label every packet with the crop and the year. Damp seed dies.",
        ],
      },
      {
        heading: "Fertility without a garden centre",
        bullets: [
          "Nettle liquid feed: pack a bucket with nettles, cover with water, weigh the lid, and leave for two to four weeks. Dilute the stinking liquid to the colour of weak tea before watering hungry crops. Keep it away from children.",
          "Comfrey leaves make a similar feed and are rich in potash, useful for fruiting crops.",
          "Hot compost: mix greens and browns, keep it damp, and turn it so the heap heats. Do not put meat, dairy, or dog waste on a simple heap.",
          "Cold frames and cloches buy weeks at each end of the season, which matters more in Scotland, the uplands, and exposed Irish and Welsh gardens than on a mild south-west coast.",
        ],
      },
      {
        heading: "Month by month",
        table: {
          headers: ["Month", "Sow or plant", "Harvest or do"],
          rows: [
            ["January", "Plan seed, chit early potatoes late in the month in mild areas", "Force rhubarb, check stored roots"],
            ["February", "Broad beans and garlic in mild districts; onions under cover", "Prune fruit, prepare beds"],
            ["March", "Peas, spinach, lettuce, early potatoes", "Harvest purple sprouting broccoli and spring greens"],
            ["April", "Beetroot, carrots, salad, brassicas for later", "Earth up potatoes, watch late frost"],
            ["May", "Beans, courgettes, squash after frost risk", "First salads and radish"],
            ["June", "Succession salads, French beans", "Soft fruit begins; water in dry spells"],
            ["July", "Spring cabbage, turnips, late lettuce", "Peas, beans, potatoes, currants"],
            ["August", "Spring cabbage, overwinter onions in some areas", "Main potato and bean harvest starts"],
            ["September", "Winter lettuce and hardy leaves under cover", "Apples, maincrop potatoes, dry beans"],
            ["October", "Garlic, broad beans in mild areas", "Clamp roots, clear spent crops"],
            ["November", "Last garlic if soil is workable", "Store squash, check clamps"],
            ["December", "Order or sort seed", "Use stored crops, protect brassicas from pigeons"],
          ],
        },
        callouts: [
          {
            kind: "note",
            title: "NOTE",
            text: "Scotland, northern England, and upland Wales and Ireland run later in spring and earlier in autumn. The south-west and sheltered Irish coasts run longer. Use the region switcher and your own frost dates.",
          },
        ],
      },
    ],
  },
  {
    id: "uk-weather-forecasting",
    kind: "guide",
    domain: "navigation",
    title: "UK & Ireland Weather Without the Internet",
    summary:
      "Read cloud, wind, pressure, and frost signs to judge the next 12 to 24 hours. This supports a decision. It does not replace an official warning when one can still be heard.",
    severity: "routine",
    tags: ["weather", "clouds", "cirrus", "barometer", "frost", "storm", "wind"],
    minutes: 10,
    related: ["uk-terrain-hazards", "natural-navigation", "flood", "blizzard"],
    sections: [
      {
        heading: "Clouds",
        diagram: "cloud-types",
        bullets: [
          "Cirrus, the high mare’s tails, often arrives 12 to 24 hours before a warm front and rain, especially if the tails thicken.",
          "A mackerel sky of small high cloud can mean change within a day.",
          "Altostratus is a grey sheet that hides the sun. Rain often follows within hours.",
          "Cumulonimbus is the tall storm cloud with a dark base and a spreading top. Expect heavy rain, hail, gusts, and thunder. Get off high ground and open water.",
          "Fair-weather cumulus stays small and separate. Growing towers in the afternoon can still turn stormy.",
        ],
      },
      {
        heading: "Wind and pressure",
        bullets: [
          "In Britain and Ireland, a backing wind toward the south or south-west, with falling pressure and thickening cloud, often means an Atlantic front and rain.",
          "A veering wind toward the west or north-west after rain often means the front has passed and brighter, showery air is coming.",
          "An east or north-east wind in winter often brings colder, drier air, and sometimes snow on the east of Britain. Ireland and the west can stay milder and wetter.",
          "Pressure falling quickly means wind and rain are more likely. Pressure rising steadily often means a quieter spell. A cheap barometer is useful if you note the trend, not a single reading.",
        ],
      },
      {
        heading: "Frost and the next day",
        bullets: [
          "A clear, still evening after a cold day often brings frost by dawn. Valley bottoms frost harder than slopes.",
          "A heavy dew or frost that burns off slowly can mean a settled day. A red sky is not a reliable forecast on its own.",
          "If cloud thickens from the west, the wind freshens, and pressure falls, plan for rain and wind within 12 to 24 hours. Secure loose kit, fill water, and stay off exposed ridges.",
          "Listen to BBC Radio 4, local BBC stations, or RTÉ if any broadcast remains. An official warning beats a cloud guess.",
        ],
      },
    ],
  },
  {
    id: "zero-gps-navigation",
    kind: "guide",
    domain: "navigation",
    title: "Zero-GPS Navigation & OS Map Mastery",
    summary:
      "Find south with a stick or a watch, find north at night, count paces, and read contours and symbols on UK 1:25,000 and 1:50,000 maps.",
    severity: "high",
    tags: ["navigation", "shadow stick", "polaris", "pace count", "contours", "os map", "1:25000"],
    minutes: 12,
    related: ["natural-navigation", "map-compass", "os-grid-references", "uk-terrain-hazards"],
    sections: [
      {
        heading: "Shadow stick and watch",
        diagram: "shadow-stick",
        steps: [
          "Push a straight stick into level ground. Mark the tip of its shadow. Wait 15 to 20 minutes and mark the new tip.",
          "The line from the first mark to the second runs roughly west to east. The first mark is west.",
          "A line at right angles to that gives north and south. In Britain and Ireland the noon shadow points north.",
          "With an analogue watch set to local time, point the hour hand at the sun. Halfway between the hour hand and 12 is roughly south. In British Summer Time, use the point halfway to 1 instead of 12. This is approximate.",
          "The sun calculator on the Tools page gives solar noon for your region, which is the better moment to use a noon shadow.",
        ],
      },
      {
        heading: "Night sky and paces",
        diagram: "polaris",
        bullets: [
          "Find the Plough, or Saucepan. The two stars at the end of the bowl point to Polaris, the Pole Star, which sits almost due north.",
          "Orion’s belt rises roughly east and sets roughly west. It is a direction check, not a precise bearing.",
          "Count double paces: every time the same foot hits the ground. On flat ground many adults cover about 100 m in 60 to 70 double paces. Measure your own count on a known distance.",
          "Shorten the count on steep, boggy, or broken ground.",
        ],
      },
      {
        heading: "Contours and symbols",
        diagram: "contour-shapes",
        bullets: [
          "On OS 1:25,000 maps, contours are usually 5 m or 10 m apart. On 1:50,000 maps they are usually 10 m apart. Check the map margin.",
          "Close contours mean steep ground. Wide spacing means gentle ground.",
          "A ridge has contours pointing downhill in a V or U away from the high ground. A valley has contours pointing uphill toward the high ground.",
          "A ring of contours with no exit is a hill or a hollow. Look for the spot heights.",
          "Blue is water, green often woodland on 1:25,000 maps, and black or brown lines are boundaries, paths, and contours depending on the sheet. Read the legend on the map you actually have.",
          "Irish Discovery maps use their own legend. Do not assume every symbol matches an OS sheet.",
        ],
      },
    ],
  },
  {
    id: "electrics-machines-fire",
    kind: "guide",
    domain: "selfsufficiency",
    title: "12V Electrics, Simple Machines & House Fires",
    summary:
      "Wire batteries in series or parallel, fuse a circuit, lift with levers and pulleys, survive a house fire, and use phonetic and ground-to-air signals.",
    severity: "high",
    tags: ["12v", "series", "parallel", "fuse", "pulley", "lever", "house fire", "phonetic", "ground to air"],
    minutes: 12,
    related: ["offgrid-power", "offgrid-power-devices", "vehicle-survival-12v", "signaling", "fire-safety"],
    sections: [
      {
        heading: "Series and parallel",
        diagram: "series-parallel",
        bullets: [
          "Parallel: join positive to positive and negative to negative. Voltage stays the same and capacity adds. Two 12V batteries in parallel stay 12V.",
          "Series: join the positive of one battery to the negative of the next. Voltage adds. Two 12V batteries in series make 24V, which will destroy 12V kit.",
          "Use batteries of the same type and similar age. A weak battery drags a good one down.",
          "Fuse every positive feed close to the battery. A short without a fuse can start a fire.",
          "Thicker cable for higher current and longer runs. A thin cable that gets warm is too small. If you cannot size it properly, keep loads small and cables short.",
        ],
      },
      {
        heading: "Levers and pulleys",
        diagram: "pulley-advantage",
        bullets: [
          "A lever trades distance for force. A longer handle lifts a heavier load.",
          "A fixed pulley changes direction. A moving pulley can halve the effort and double the rope you must pull.",
          "Check the rope, the anchor, and what happens if the load drops. Keep people out from under it.",
        ],
      },
      {
        heading: "House fire",
        steps: [
          "Get everyone out. Close doors behind you if you can do it without delay. Call 999.",
          "Do not go back for belongings.",
          "If smoke is in the room, stay low. A closed door buys time.",
          "A water extinguisher is for ordinary combustibles such as wood and paper, not for electrical or cooking-oil fires.",
          "A foam or powder extinguisher covers more fire types. A fire blanket can smother a pan fire if you can do it without leaning over the flame. Turn off the heat if it is safe.",
          "Never throw water on burning oil or a live electrical fire.",
        ],
      },
      {
        heading: "Phonetic alphabet and ground signals",
        table: {
          headers: ["Letter", "Word", "Letter", "Word"],
          rows: [
            ["A", "Alpha", "N", "November"],
            ["B", "Bravo", "O", "Oscar"],
            ["C", "Charlie", "P", "Papa"],
            ["D", "Delta", "Q", "Quebec"],
            ["E", "Echo", "R", "Romeo"],
            ["F", "Foxtrot", "S", "Sierra"],
            ["G", "Golf", "T", "Tango"],
            ["H", "Hotel", "U", "Uniform"],
            ["I", "India", "V", "Victor"],
            ["J", "Juliet", "W", "Whiskey"],
            ["K", "Kilo", "X", "X-ray"],
            ["L", "Lima", "Y", "Yankee"],
            ["M", "Mike", "Z", "Zulu"],
          ],
        },
        bullets: [
          "Ground-to-air: a large V means assistance is needed. An X means medical help is needed. An arrow shows the direction of travel.",
          "Make signals big, with contrast against the ground, and keep them clear of trees.",
          "Three of anything — fires, blasts, shouts — is a common distress signal.",
        ],
      },
    ],
  },
  {
    id: "crisis-psychology-morale",
    kind: "guide",
    domain: "scenarios",
    title: "Crisis Psychology, Morale & Children Offline",
    summary:
      "Ground panic, keep a household steady over weeks, protect sleep, settle conflict, and give children a predictable day when screens are gone.",
    severity: "high",
    tags: ["panic", "morale", "children", "sleep", "grounding", "psychological first aid"],
    minutes: 10,
    related: ["bug-in-bug-out", "uk-barter-community", "community-resilience"],
    sections: [
      {
        heading: "Acute panic or shock",
        steps: [
          "Move the person to a quieter, safer spot if you can. Speak slowly. Give one simple instruction at a time.",
          "Box breathing: breathe in for 4, hold for 4, out for 4, hold for 4. Repeat for a few minutes.",
          "5-4-3-2-1: name 5 things you can see, 4 you can feel, 3 you can hear, 2 you can smell, and 1 you can taste.",
          "Offer water, warmth, and a familiar person. Do not force a detailed account of what happened.",
          "If someone is suicidal, psychotic, or a danger to themselves or others, stay with them if it is safe and get emergency help.",
        ],
      },
      {
        heading: "Weeks of strain",
        bullets: [
          "Keep a daily rhythm: wake, work, meal, rest, and a short check-in. Uncertainty grows when the day has no shape.",
          "Protect sleep. Share night watches so one person is not awake every night. Darkness and a quiet room matter.",
          "Name the jobs. Conflict rises when everyone thinks someone else fetched the water.",
          "Hold a short evening meeting. One person speaks at a time. Decide the next day’s three tasks.",
          "Watch for withdrawal, anger that does not settle, or a person who stops eating. Those are care needs, not laziness.",
        ],
      },
      {
        heading: "Children with no screens",
        bullets: [
          "Tell children the truth in short, age-fit sentences. Do not invent a rescue time you cannot keep.",
          "Give them a job they can finish: sorting socks, counting tins, reading to a younger child.",
          "Keep meals, washing, and bedtime as regular as the crisis allows.",
          "Play does not waste the day. Games, stories, and drawing are how children settle. The entertainment reference has rules that need no equipment.",
          "Limit adult talk about danger in front of children who cannot leave the room.",
        ],
      },
    ],
  },
];
