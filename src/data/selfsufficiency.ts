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
    related: ["offgrid-power-devices", "grid-down", "emergency-radio"],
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
    id: "offgrid-power-devices",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Off-Grid Power, Portable Solar & Long-Battery Devices",
    summary:
      "Keep a phone or tablet alive for weeks with small solar, a power bank or LiFePO4 station, and devices that sip power. A laptop costs far more energy.",
    severity: "high",
    tags: ["solar", "power bank", "lifepo4", "usb-c", "phone battery", "macbook", "ipad", "kindle"],
    minutes: 16,
    related: ["offgrid-power", "offgrid-comms", "emergency-radio", "grid-down"],
    sections: [
      {
        heading: "Phone versus laptop energy",
        body: [
          "A phone is the practical offline computer when the grid is down. Survival-DB is built to live on a phone, and a phone battery is small enough to refill from a compact panel and a power bank. A laptop is useful, but it spends several times more energy for the same reading.",
        ],
        table: {
          headers: ["Device", "Typical battery", "What that means off-grid"],
          rows: [
            ["Smartphone", "About 15–20 Wh", "A 20,000 mAh bank can refill it several times"],
            ["iPad", "About 20–30 Wh", "Still a small refill from compact solar"],
            ["Laptop", "About 50–70 Wh", "Needs a larger bank or a power station, and more sun"],
          ],
        },
        bullets: [
          "Watt-hours, not marketing watts, tell you how long a device lasts. A 20 Wh phone battery is roughly a third of a 60 Wh laptop battery.",
          "Keep one charged phone as the guide, map, and torch. Use a second device only if you can charge it.",
          "A laptop earns its keep for long writing or a large imported manual. For daily Survival-DB use, the phone or tablet is easier to keep alive.",
        ],
      },
      {
        heading: "Portable solar in UK weather",
        body: [
          "Panel ratings are measured in bright laboratory sun. A British winter day is often grey, low, and short. A 100 W panel often yields only about 15–35 W on a grey UK day, and about 60–80 W in summer sun if it is aimed well and not shaded. Plan on the grey-day figure.",
        ],
        bullets: [
          "A 28–40 W foldable monocrystalline panel is the right size for phones and a 20,000 mAh power bank.",
          "A 100–200 W foldable panel with USB-C PD, MC4, or XT60 is the size that can feed a MacBook Air and a portable power station.",
          "Apple Silicon MacBook Air models, M1 to M4, can trickle-charge from about 20–30 W USB-C PD. 45–65 W is the more comfortable range.",
          "Angle the panel toward the bright part of the sky, keep it out of shade, and wipe off rain film and dirt. A panel flat on wet grass wastes most of a weak day.",
          "Do not leave a panel where wind can flip it into a road, a greenhouse, or a person.",
        ],
        callouts: [
          {
            kind: "note",
            title: "NOTE",
            text: "These watt figures are planning ranges for UK weather, not a promise. Cloud, season, panel angle, cable loss, and heat all change the result. Watch the bank’s input reading rather than the number printed on the panel.",
          },
        ],
      },
      {
        heading: "Charge the bank first, then the device",
        body: [
          "The reliable chain is solar panel, then power bank or LiFePO4 power station, then phone or laptop. A battery holds a steady voltage. A panel does not.",
        ],
        steps: [
          "Plug the panel into the power bank or power station, not straight into the phone or MacBook.",
          "Let the bank take whatever the cloud allows. A few watts still add up across a long grey day.",
          "Charge the phone or laptop from the bank, where the USB-C supply stays steady.",
          "If you must use a panel’s own USB port, expect the phone to start and stop charging whenever a cloud passes.",
        ],
        diagram: "solar-chain",
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Plugging a phone or MacBook straight into a solar panel often fails when a UK cloud passes. The voltage drops, the USB-C handshake resets, and charging stops. The battery in the middle is what keeps the device charging.",
          },
        ],
      },
      {
        heading: "Power stations and power banks worth carrying",
        bullets: [
          "A LiFePO4 portable power station, roughly 256–1024 Wh, is the household store. Units in the EcoFlow River and Delta, Anker SOLIX, and Jackery LiFePO4 ranges are examples of this class: about 3,000 or more charge cycles, a long service life, a built-in MPPT solar input, and 60–100 W USB-C PD ports.",
          "A high-capacity USB-C PD power bank, about 20,000–27,000 mAh with 65–100 W output, is the pocket store for a phone, tablet, or MacBook Air. Pass-through charging lets the bank charge from solar while it feeds a device, if the maker allows it.",
          "Check that the bank’s USB-C port can both take a charge and deliver the wattage your laptop needs. A phone-only bank will not run a laptop.",
          "A hand-crank or dynamo radio is useful for radio and an LED torch. It is not a practical charger for a modern smartphone. The crank makes tiny amounts of power, and the phone wastes much of that negotiating a charge.",
          "Keep lithium banks dry, out of a hot car, and away from a crushing pack. Stop using a swollen, hissing, or very hot battery.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Do not open, crush, or improvise a charger for a lithium power bank or power station. A damaged lithium battery can burn fiercely. Use the maker’s ports and cables.",
          },
        ],
      },
      {
        heading: "Long-battery devices for carrying Survival-DB",
        bullets: [
          "Apple Silicon MacBook Air, M1 to M4: often about 15–18 hours of real battery, fanless, and able to charge over USB-C PD, including from a 30 W bank or station, though 45–65 W is more comfortable.",
          "iPad, iPad Air, or iPad mini: often about 10–12 hours, with a small battery of about 20–30 Wh that a compact solar kit can refill.",
          "A rugged Android phone or tablet with a 10,000–20,000 mAh battery, or any modern OLED phone, can be stretched to 5–7 days or more if Survival-DB stays in Tactical Dark or Red-Light mode and the radios stay off.",
          "An e-ink reader such as a Kindle, Kobo, or Boox can last weeks per charge. Use it for exported text or PDF manuals. It is a poor substitute for the interactive map and search, but it saves the phone.",
        ],
      },
      {
        heading: "Phone battery-stretching checklist",
        checklist: [
          "Turn on Airplane Mode. This is the biggest saving when masts are down, because the phone stops hunting for a tower.",
          "Turn on Low Power Mode or the Android battery saver.",
          "Use Tactical Dark or Red-Light Night. An OLED screen uses less power on a dark page.",
          "Set brightness to about 10%, and raise it only while you are reading a map or a label.",
          "Turn off Wi-Fi, Bluetooth, GPS, and background refresh unless you are using that radio.",
          "Keep the phone warm inside a coat in cold UK weather. Lithium capacity falls sharply near 0°C, and a cold phone can shut down while it still shows charge.",
          "Charge in short sessions from the bank. Do not leave the phone on a panel in full sun, where heat ages the battery.",
          "Download nothing you already have. Survival-DB is meant to run from the copy already on the phone.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "If a mast is still up and someone needs 999, turn Airplane Mode off for that call, then turn it back on. A dead phone cannot call, and a phone hunting for a dead network will be dead sooner.",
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
    related: ["field-tools-blades", "cordage", "fire-fundamentals"],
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
    id: "field-tools-blades",
    kind: "guide",
    domain: "selfsufficiency",
    title: "DIY Field Tools, Blades & Sharpening",
    summary:
      "Make cutting edges from flint, scrap metal, glass, and bone, haft a simple axe, and sharpen a blade without a shop stone.",
    severity: "high",
    tags: ["flint", "knapping", "knife", "axe", "hafting", "sharpening", "mug hone"],
    minutes: 20,
    related: ["improvised-tools", "cordage", "clay-pit-bbq", "fire-fundamentals"],
    sections: [
      {
        heading: "A cutting edge is a tool and a hazard",
        body: [
          "A sharp flake or scrap blade earns its keep only if it is sheathed, pointed away from people, and used with the cut travelling away from the body. Most improvised edges fail by snapping, not by being too blunt.",
        ],
        bullets: [
          "Wrap or sheath every edge before it goes in a pocket or pack.",
          "Cut away from yourself and from anyone nearby. Kneel or sit so a slip does not land in a thigh.",
          "Do not baton, pry, or throw an improvised blade. Those jobs break stone, glass, and brittle steel.",
          "Wash grit off food tools. A dirty cut is a medical problem.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Knapping, grinding, and snapping steel throw chips. Wear eye protection if you have it, and keep other people out of the chip line.",
          },
        ],
      },
      {
        heading: "Flint and chert: finding stone that flakes",
        body: [
          "Flint and chert break with a glassy, shell-like fracture and leave a very sharp edge. In Britain they turn up on chalk downs, in gravel beds, in river gravels, and on many beaches as nodules or broken pebbles. Irish flint and chert occur in gravels and some coastal deposits too. A dull, sugary stone will not make a blade.",
        ],
        steps: [
          "Look for a stone with a smooth, slightly waxy or glassy face where it is already broken. Chalk-coated flint is fine if the inside is dark and glassy.",
          "Tap two stones lightly. Flint gives a sharp click. Soft sandstone gives a dull thud.",
          "Choose a piece you can hold, with a ridge or platform you can strike. Avoid stones that are already a nest of cracks.",
          "Test one firm strike. If it powders or crumbles, put it back and look for glassier stone.",
        ],
      },
      {
        heading: "Percussion flaking and instant flake blades",
        body: [
          "A hammerstone is a tough, rounded pebble, often quartzite or a dense flint. You strike a glancing blow near the edge of the core so a flake peels off. The flake, not the core, is the first knife.",
        ],
        steps: [
          "Sit down. Pad the hand that holds the core with leather, cloth, or a folded leaf wad.",
          "Hold the core so the striking edge faces away from your legs.",
          "Strike a glancing blow just in from the edge, not straight down onto the middle. A good flake leaves with a sharp rim and a bulb on the inner face.",
          "Use the fresh flake at once for skinning, scraping, or cutting cordage. The edge is sharper than most steel and just as ready to cut fingers.",
          "Keep the best flakes. Blunt ones become scrapers. Do not knap over food, bedding, or bare feet.",
        ],
        diagram: "flint-flake",
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Flint and glass chips can blind. Turn your face aside, keep onlookers back, and do not knap in wind that blows chips toward anyone. Stop if you have no way to protect your eyes and the work is throwing sharp waste.",
          },
        ],
      },
      {
        heading: "Scrap-metal blades from hacksaw, mower, file, or spring",
        body: [
          "Hard scrap steel can take a better working edge than a thin flint flake, if you shape it slowly. Concrete, a kerbstone, and sandstone are the usual grinders when no file is left.",
        ],
        steps: [
          "Hacksaw blade: score a line with another hard edge or the corner of a file, clamp or hold the blade flat, and snap the short piece away from your face. Wrap one end as a handle. Grind the broken end on concrete to a single bevel.",
          "Lawnmower blade: only if it is sound steel, not cracked. Grind a short working edge on one end. Do not try to snap a mower blade.",
          "File: a worn file is already hard and brittle. Grind a chisel or scraper edge. Do not use a file as a pry bar; it can shatter.",
          "Car leaf spring: heavy, high-carbon steel. Grind patiently on coarse stone or concrete. Heat-treating spring steel is a workshop job; a field edge can still be ground without it, then honed.",
          "Make a handle from a split stick, or wrap the tang with cordage, cloth, and resin or tape. Leave no bare sharp corner where the hand grips.",
          "Test on wood or cord, not on your hand. If the edge chips, grind a slightly steeper bevel.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Snapping hardened steel throws splinters. Point the break away from your eyes and hands. Do not grind painted or plated mystery metal into a food blade if you cannot identify the steel.",
          },
        ],
      },
      {
        heading: "Bottle glass, bone, and hardwood tools",
        bullets: [
          "Thick bottle glass can be flaked like poor flint. Score, pad the hand, and take small flakes. A glass edge cuts well and breaks into dangerous crumbs. Wrap a handle and retire any piece that starts to crumble.",
          "A bone splinter, ground on sandstone, makes an awl for leather, cordage, and bark. A thinner bone needle needs a drilled or ground eye and patient smoothing.",
          "A hardwood digging stick, fire-hardened at the tip, turns soil and lifts roots. Ash, hazel, and oak are good. Do not use yew.",
          "A wooden mallet is a short hardwood head on a handle, or a stout branch with the stub left as the head. Use it to drive wedges and to knap only if you accept that wood is gentler than stone.",
          "Fire-harden by drying the tip, then rotating it near embers until the surface browns and hardens. Do not let it catch flame and burn away.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Never leave glass flakes loose in a camp. One bare foot will find them. Collect the waste and bury or tin it.",
          },
        ],
      },
      {
        heading: "Haft a stone or scrap-metal axe or adze",
        body: [
          "A hafted head multiplies a small edge. The joint must be tight before you swing it. A loose head flies off.",
        ],
        steps: [
          "Choose a straight hardwood haft: ash, hazel, or oak, about forearm length for a hand axe, longer for a two-hand haft. No deep cracks.",
          "For a socketed or split haft, split the head end for a short distance, or cut a slot that matches the head. An adze head sits across the haft; an axe head sits in line with it.",
          "Shape a stone wedge head, or a scrap-metal head, so it seats fully. The back of the head should bear on the wood, not rock in the slot.",
          "Bind with wet rawhide if you have it. Rawhide shrinks as it dries and pulls the joint tight. Paracord, or twisted nettle or bramble cordage, also works if the turns are tight and locked.",
          "Drive a wooden wedge into the split above or beside the head so the slot cannot close and spit the head out.",
          "Let rawhide dry fully before hard use. Then swing gently at first, into a log, and check the lashing. Re-bind anything that shifts.",
        ],
        diagram: "axe-haft",
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not swing a newly hafted axe near anyone. If the head moves, stop and re-haft it. An improvised axe is for wood, not for people, and not for striking stone unless the head was made for that.",
          },
        ],
      },
      {
        heading: "Bevel angles: knives and axes are not the same",
        body: [
          "A thin edge cuts easily and chips easily. A thicker edge lasts longer on wood and bone. Match the angle to the job, and keep that angle the same on every stroke.",
        ],
        bullets: [
          "Kitchen and general knives: about 15–20 degrees on each side. This is a low, keen edge for food, cord, and light carving.",
          "Axes, adzes, and hard bushcraft blades: about 25–30 degrees. The edge is stronger for chopping and batoning wood.",
          "If a fine edge chips, raise the angle a little rather than grinding the whole blade away.",
          "Count the bevel by the spine height: for a 20 degree edge, the spine sits lower than for a 30 degree edge. A matchstick or a folded card can be a rough gauge until your eye learns the angle.",
        ],
        diagram: "bevel-angle",
      },
      {
        heading: "Sharpen without a sharpening stone",
        body: [
          "Several household and field surfaces are hard enough to hone steel. The best improvised fine hone is often the unglazed ring on the bottom of a ceramic mug or plate.",
        ],
        steps: [
          "Mug or plate: turn a ceramic mug or plate over. The rough, unglazed ring on the base is a ceramic hone. Hold the blade at the chosen angle and draw the edge across the ring, heel to tip, as if slicing a thin layer from the ceramic. Do both sides evenly, lighter on the last strokes.",
          "Car window: the smooth top edge of a car side window can hone a dull blade. Keep fingers below the edge, use light strokes, and stop if the glass chips. Do not smash glass to make a hone.",
          "River stone, fine slate, or sandstone: choose a flat stone with a fine, even grit. Wet it with water or spit. Rub the blade at a steady angle. If the stone sheds grit or feels coarse, keep looking. A coarse stone shapes; a fine stone finishes.",
          "Raise a burr: hone one side until you can feel a tiny wire edge on the other side, then hone the second side until that burr moves back. Then strop.",
        ],
        diagram: "mug-hone",
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "Mark the bevel with a marker pen. After a few strokes, look at where the mark has worn. If it wears only at the shoulder, the angle is too low. If it wears only at the very edge, the angle is too high.",
          },
        ],
      },
      {
        heading: "Strop, then test the edge safely",
        steps: [
          "Strop on a leather belt, a piece of cardboard, or denim. A smear of fine wood ash or a thin clay paste gives the strop a little bite.",
          "Draw the blade spine-first, edge trailing, so you do not cut the strop. Alternate sides. Ten to twenty light passes often remove the burr.",
          "Paper test: hold a scrap of paper and slice downward. A sharp edge bites and cuts cleanly. A dull edge tears or skates.",
          "Thumbnail test: rest the edge very lightly across the nail, almost flat, and feel whether it bites or slides. Do not press hard.",
          "Never draw a thumb or finger along the edge to see if it is sharp.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Never test sharpness by running a thumb across the edge. Use paper, or a gentle thumbnail check with the edge laid across the nail, not dragged along the skin.",
          },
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
