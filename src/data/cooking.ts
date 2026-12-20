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
          "Butane struggles in cold weather. On a cold British or Irish winter night a butane canister can barely feed a stove.",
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
    title: "Stage 2 — Cooking When Gas Runs Out on Treeless Coasts",
    summary:
      "Rocket stoves, gorse, driftwood, hedgerow fuel, hayboxes, and a cardboard solar oven for a county with little woodland.",
    severity: "high",
    tags: ["rocket stove", "gorse", "furze", "driftwood", "haybox", "solar oven", "cornwall"],
    minutes: 16,
    related: ["fuel-stockpile", "zero-fire-cold-eating", "wet-weather-fire", "fire-safety"],
    sections: [
      {
        heading: "Fuel on treeless coasts",
        body: [
          "Much of the UK and Irish coast is hedge, cliff, moor, and pasture, not deep woodland. Cornwall is a clear example. Waiting for a pile of dry logs is a poor plan. The practical fuels are small, local, and used in efficient stoves.",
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
          "Face the oven south on a clear summer day and turn it as the sun moves. Expect slow cooking: often 2–4 hours for rice or a stew.",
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
      "Cold-soak times, a no-cook calorie pantry, jar sprouting, and the raw-fish parasite rule for British and Irish coasts.",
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
  {
    id: "clay-pit-bbq",
    kind: "guide",
    domain: "cooking",
    title: "DIY Clay Ovens, Earth Pit Ovens & Improvised BBQs",
    summary:
      "Build a cob dome oven, an earth pit steamer, and simple outdoor grills, then cook bread, fish, or meat on very little wood or gorse.",
    severity: "high",
    tags: ["clay oven", "cob", "earth oven", "hangi", "dakota pit", "bbq", "grill", "gorse"],
    minutes: 22,
    related: ["treeless-cornwall-fuel", "fire-safety", "field-tools-blades", "zero-fire-cold-eating"],
    sections: [
      {
        heading: "Cook outdoors, and keep the fire small",
        body: [
          "These ovens and grills are outdoor tools. A clay dome, a pit, or a drum grill still makes carbon monoxide and still throws sparks. Site them on bare earth or stone, away from tents, hedges, dry grass, and the house.",
        ],
        bullets: [
          "Have water or earth ready before you light anything.",
          "Use dry thumb-thin twigs, dead gorse tips, or small split wood. A roaring bonfire wastes fuel and cracks a new oven.",
          "Keep children and loose clothing back. Hot stone, cob, and metal stay dangerous long after the flame dies.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Never fire a clay oven, pit oven, barbecue, or drum grill indoors, in a tent, in a porch, or in a garage. Carbon monoxide kills with no smell you can trust.",
          },
        ],
      },
      {
        heading: "Find and test UK clay soil",
        body: [
          "Good oven clay is common in river valleys, brickearth, boulder clay, and many garden subsoils. Topsoil full of roots is a poor oven mix. Dig below the dark soil and look for earth that smears, stains the fingers, and holds a shape when damp.",
        ],
        steps: [
          "Jar test: half-fill a clear jar with crumbled soil, top up with water, shake hard, and leave it to settle. Sand drops in about a minute, silt over the next hour, and clay stays cloudy longest before settling as the finest layer. A useful oven soil shows a clear clay layer, not just sand.",
          "Ribbon test: wet a handful until it is like stiff dough. Squeeze it between thumb and finger into a ribbon. Clay that can make a ribbon several centimetres long without snapping is worth a test mix. Gritty soil that breaks at once needs more clay, or a different pit.",
          "Worm test: roll a damp snake as thick as a pencil. If you can bend it into a ring without deep cracks, the clay content is promising.",
          "Reject soil that smells of fuel, sits beside a road drain, or is full of glass, ash, or rubbish.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "Do the jar and ribbon tests on two or three spots. A clay pocket 20 metres away can be far better than the soil under your feet.",
          },
        ],
      },
      {
        heading: "Mix cob: clay, coarse sand, and straw",
        body: [
          "Cob is clay soil, sharp sand, and chopped straw or dry grass. The clay glues, the sand stops shrinkage cracks, and the straw ties the mass together. There is no single recipe, because UK clays differ. Make test balls and let the dried result choose the mix.",
        ],
        steps: [
          "Start with about 1 part clay soil to 1 or 2 parts coarse sand by volume. Add chopped straw or dry grass until the wet mix looks hairy, not soupy.",
          "Tread or knead it until it holds together and no dry pockets remain. It should be stiff enough to pile, not run.",
          "Make three balls. Dry them out of rain. A good mix dries hard, does not slump, and shows only hairline cracks. If it crumbles, add clay. If it cracks wide open, add sand and straw.",
          "Keep finished cob covered with a damp cloth or sheet. Sun and wind skin it over before you can build.",
        ],
      },
      {
        heading: "Build the sand-mound dome",
        body: [
          "The sand mound is only a form. You build the dome over it, then dig the sand out through the door. A firm, damp sand pile holds a smooth curve. Dry sand collapses.",
        ],
        steps: [
          "Make a level plinth of packed rubble, brick, or stone, wider than the oven, so ground damp does not soak the floor.",
          "Lay a dense cob or clay-sand floor on the plinth. This floor is thermal mass: it stores heat for bread and fish after the flame is gone.",
          "Pile damp sand into a dome on the floor. A useful small survival oven is about 40–50 cm across inside. Smooth the sand and check the curve by eye.",
          "Cover the sand with wet newspaper or leaves so the cob does not stick to the form.",
          "Press on the first cob layer, about 5–8 cm thick, as the dense thermal-mass shell. Do not poke holes through to the sand.",
          "Add a second, lighter layer richer in straw. That outer coat is insulation. It keeps the stored heat in the inner shell.",
          "Cut the door before the cob sets hard, or leave a sand-filled door block and cut it later. Then scoop the sand out and save it.",
        ],
        diagram: "clay-oven",
      },
      {
        heading: "Door height: about 63% of the inner dome",
        body: [
          "The door is the chimney. If it is too tall, heat pours out. If it is too short, the fire smothers and the oven fills with smoke. A practical rule for a simple dome with no separate flue is a door about 63% of the inner dome height.",
        ],
        bullets: [
          "Measure the inner height from the oven floor to the crown of the chamber, not to the outside of the cob.",
          "Cut the door height to roughly two-thirds of that inner height. For a 30 cm inner dome, the door is about 19 cm tall.",
          "Keep the door narrower than the chamber so the dome can hold a pocket of hot air above the opening.",
          "During firing, leave the door open enough for flame and smoke to leave. During baking, close most of the door with a board, flat stone, or cob plug, and leave a small gap if the food needs a little draft.",
        ],
        callouts: [
          {
            kind: "note",
            title: "NOTE",
            text: "The 63% figure is a working guide for a door-vented dome. If smoke will not clear, open the door a little. If the oven will not hold heat, the door is too tall or the shell is too thin.",
          },
        ],
      },
      {
        heading: "Dry slowly, then cure with small fires",
        body: [
          "A wet dome cracked by a big fire is the usual failure. Let the cob dry until it is firm and lighter in colour. In damp British weather that can take many days. Cover it from rain, but do not seal wet cob in plastic.",
        ],
        steps: [
          "Wait until the shell feels dry on the surface and no longer takes a deep thumb print.",
          "Light a tiny fire of dry twigs just inside the door. Keep it small for the first sessions.",
          "Build up over several fires across several days. Stop if steam pours from the walls or a crack starts to run.",
          "Hairline cracks are common. Fill them with fresh cob while the oven is cool, then cure again with a small fire.",
          "Do not bake in an oven that is still steaming. Trapped moisture blows the face off the bread and stresses the dome.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "A fast, fierce fire in a new clay oven can crack the dome or spit hot fragments. Cure slowly. Stand to the side of the door, not in front of it.",
          },
        ],
      },
      {
        heading: "Bake and roast on retained heat",
        body: [
          "Once cured, the oven is a heat store. You fire it, take out most of the flame, and let the hot floor and dome finish the food. That is why a handful of twigs or dry gorse can bake bread.",
        ],
        steps: [
          "Light a small fire inside and feed it until the inner dome looks clear of black soot and the floor is hot. For bread, that often means the roof has gone pale.",
          "Rake most of the embers to the side or out into a metal tray. Leave a thin coal bed only if you want a hotter roast.",
          "Swab the floor with a damp cloth on a stick. The hiss tells you the floor is still hot. Do not flood it.",
          "Slide bread dough straight onto the floor, or set fish or meat in a tray, on a flat stone, or wrapped in clean leaves.",
          "Close most of the door. Bread in a small oven is often done in well under an hour. Fish and thin meat cook faster than a thick joint. Check with a skewer: fish should flake, meat juices should run clear, and bread should sound hollow.",
          "Use the falling heat for a second, slower food: roots, a pot of beans that already boiled, or drying fruit on a tray.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "FIELD TIP",
            text: "Dry gorse and twig bundles burn hot and fast, which suits the firing stage. After that, stop feeding fuel and cook on the heat already stored in the floor and dome.",
          },
        ],
      },
      {
        heading: "Earth pit oven: hangi or underground steamer",
        body: [
          "An earth pit oven cooks with hot stones, steam, and buried embers. It uses little fuel and needs no pot if the food is well wrapped. The same idea sits behind a hangi and a covered pit roast.",
        ],
        steps: [
          "Dig a pit about 40–60 cm deep and wide enough for the food parcel, with sloping sides that will not collapse.",
          "Light a fire in the pit and keep it fed until you have a deep bed of embers.",
          "Set dry, dense, non-porous stones on and around the fire until they are thoroughly hot.",
          "Lift the food in a parcel of large dock, burdock, or cabbage leaves, or in a wet cloth inside those leaves. Keep the parcel closed so grit stays out.",
          "Lay the parcel on the hot stones, cover with more leaves, then with the hot embers, then with turf or earth. Seal gaps so steam stays in.",
          "Leave it for a slow cook. Roots and a wrapped joint take longer than fish or greens. Open from the side, keep your face back from the steam, and check that the food is piping hot throughout.",
        ],
        diagram: "pit-oven",
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Heat only dry, solid, non-porous stones. Wet river stones, flint with hidden cracks, and porous or layered rock can explode when heated and throw sharp fragments. Never take stones straight from a stream, the sea, or damp ground and put them on a fire.",
          },
        ],
      },
      {
        heading: "Dakota pit: a small underground fire",
        body: [
          "A Dakota fire hole is a narrow pit with a side air tunnel. The fire sits below ground, sheltered from wind, and burns less fuel than an open blaze. It is a cooker and a heater, not a substitute for the stone-and-steam pit above.",
        ],
        steps: [
          "Dig a fire pit about 30 cm across and 30 cm deep.",
          "Dig a second, smaller hole about 30 cm to the windward side, and join the bottoms with a short tunnel.",
          "Lay a small fire in the main pit. Air draws down the side hole and up through the fire.",
          "Set a pot across the main opening on green sticks or flat stones, or cook on a grate.",
          "Keep the side tunnel clear. If smoke pours from the air hole, the tunnel is blocked or the wind has turned.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Do not dig a fire pit into peat that can smoulder underground, or into dry root mats. After cooking, drown the pit and stir the ash until it is cold.",
          },
        ],
      },
      {
        heading: "Keyhole fire pit and a brick U-channel grill",
        body: [
          "A keyhole pit keeps one small fire feeding a bed of glowing coals. You cook over the coals, not over leaping flame. A U-channel grill does the same job with bricks or flat stones.",
        ],
        steps: [
          "Keyhole: scrape a round fire bowl and a narrower slot leading off it, like a keyhole. Burn small fuel in the round bowl.",
          "When coals glow, rake a layer into the slot. Set a grate, green-stick grill, or flat stone over the slot.",
          "Keep feeding the bowl, not the cooking slot. Move more coals across as the first lot fades.",
          "U-channel: stand bricks or stones in a U, open at the front for air. Lay bars, a grill, or peeled green sticks across the top.",
          "Burn a small fire under the bars until you have coals. Cook over the glow. Turn food rather than scorching one side.",
        ],
        diagram: "keyhole-grill",
      },
      {
        heading: "Green-wood skewers and a tripod spit",
        body: [
          "A green skewer or spit cooks fish, flatbread, or small pieces of meat beside the coals. The wood must be freshly cut, peeled, and non-toxic. Dry sticks catch fire. Poisonous wood can taint the food.",
        ],
        bullets: [
          "Safe common choices for a short cook are green hazel, willow, and ash, peeled of bark.",
          "Soak the tip if the fire is fierce, and keep the food over coals rather than in the flame.",
          "A tripod is three stout green poles lashed at the top, with a cross-stick or pot hook. Set the feet wide so it cannot tip into the fire.",
          "Do not use painted, treated, or driftwood of unknown origin for a spit that touches food.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not use yew, cherry laurel, or elder for skewers, spits, or grill sticks. Yew is deadly, and laurel and elder are toxic. If you cannot identify the wood, do not cook on it.",
          },
        ],
      },
      {
        heading: "Oil-drum and biscuit-tin charcoal grills",
        body: [
          "A steel drum or a large tin can become a charcoal grill. It must be clean, stable, and used outdoors. Scrap metal that held fuel or chemicals is not a cooking vessel.",
        ],
        steps: [
          "Use only a drum or tin that held food or a known harmless content. Reject any container that held petrol, solvent, pesticide, or an unknown chemical.",
          "Cut a drum lengthways or cut a cooking opening, fold or file every sharp edge, and punch air holes low down.",
          "Burn off paint and residue outdoors, away from people, before the first cook. Let it cool.",
          "Stand it on bare earth or stone, never on a wooden deck or dry grass. Load charcoal or small wood, light it, and wait for a coal bed.",
          "A biscuit tin is the small version: punch side holes, fold the rim, set a wire or green-stick grate above a shallow charcoal layer, and keep the lid as a wind shield, not as a sealed oven over a live fire.",
          "When finished, close the air holes or cover with a metal lid only after the coals are dying, then drown and stir until cold.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Galvanised metal, painted tins, and non-stick coatings can give off harmful fumes when heated. Prefer plain steel, keep the first burn-off well away from the camp, and do not cook on a surface that is still smoking residue.",
          },
        ],
      },
    ],
  },
];
