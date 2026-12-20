import type { Article } from "./types";

export const v6FieldGuides: Article[] = [
  {
    id: "uk-mammal-tracks",
    kind: "guide",
    domain: "food",
    title: "UK Mammal Tracks, Scat & Field Signs",
    summary:
      "Read common British and Irish mammal tracks and signs: deer, rabbit, hare, fox, badger, squirrel, otter, hedgehog, and rat.",
    severity: "routine",
    tags: ["tracks", "scat", "deer", "fox", "badger", "otter", "rabbit", "field signs"],
    minutes: 12,
    related: ["wild-edibles", "trapping-snares", "uk-birds-wildfowl", "natural-navigation"],
    sections: [
      {
        heading: "How to look",
        diagram: "mammal-tracks",
        steps: [
          "Look in mud, sand, snow, and the soft edge of a path, early in the day before rain wipes the print.",
          "Measure the print, count toes, and note claw marks. Then look for the next print to see the gait.",
          "A single print can mislead. A trail, droppings, feeding sign, and hair on a fence together are stronger evidence.",
          "Do not follow a trail onto a road, a cliff, or private ground you should not enter. Tracks are information, not a hunt order.",
        ],
      },
      {
        heading: "Print guide",
        table: {
          headers: ["Animal", "Print", "Other signs"],
          rows: [
            ["Red deer", "Large cloven slots, often 8 cm or more", "Broad trails, bark stripped high, large pellet groups"],
            ["Fallow deer", "Cloven, smaller than red, often neat", "Parkland herds, palmate antler marks in rut scrapes"],
            ["Roe deer", "Small neat cloven prints, pointed", "Fraying on young stems, kidney-shaped scrapes"],
            ["Rabbit", "Small hind feet land ahead of front feet", "Short round droppings, cropped grass, burrow scrapes"],
            ["Hare", "Longer hind prints than rabbit, more open country", "Forms in grass, no warren"],
            ["Fox", "Oval dog-like print, four toes, claws often visible", "Twisted scat with fur or bone, strong smell"],
            ["Badger", "Broad print, five toes, long claw marks", "Dung pits, worn paths to a sett, snuffle holes"],
            ["Grey squirrel", "Front paws small, hind feet longer, often in pairs", "Split nut shells, dreys of leaves high in trees"],
            ["Otter", "Five toes, sometimes web marks, near water", "Spraint on rocks, fish remains, slides into water"],
            ["Hedgehog", "Small prints, often a wandering trail", "Droppings with insect remains, rustling at dusk"],
            ["Brown rat", "Small prints, tail drag sometimes visible", "Gnaw marks, greasy runs along walls, droppings"],
          ],
        },
      },
      {
        heading: "Scat caution",
        bullets: [
          "Do not handle droppings with bare hands. Fox and dog scat can carry parasites.",
          "Badger setts and otter holts are protected. Do not dig them.",
          "Ireland has no wild snakes of note in the same way, and some mammals differ in abundance, but fox, badger, otter, hare, rabbit, and deer signs still read the same way.",
        ],
      },
    ],
  },
  {
    id: "uk-birds-wildfowl",
    kind: "guide",
    domain: "food",
    title: "UK Common Birds & Wildfowl Field Guide",
    summary:
      "Recognise woodpigeon, pheasant, mallard, Canada goose, moorhen, crow, and rook, and read alarm calls without disturbing nests.",
    severity: "routine",
    tags: ["birds", "woodpigeon", "pheasant", "mallard", "goose", "moorhen", "crow", "rook"],
    minutes: 11,
    related: ["small-game-fish-butchery", "uk-mammal-tracks", "uk-coastal-foraging", "uk-dangerous-wildlife"],
    sections: [
      {
        heading: "Field marks",
        table: {
          headers: ["Bird", "How to recognise it", "Where"],
          rows: [
            ["Woodpigeon", "Large grey pigeon, white neck patch, white wing bar in flight", "Farmland, parks, woods"],
            ["Pheasant", "Male copper with a long tail; female mottled brown", "Field edges, cover crops, woodland edge"],
            ["Mallard", "Male green head and yellow bill; female brown with a blue wing patch", "Ponds, rivers, town lakes"],
            ["Canada goose", "Large brown goose, black neck, white chinstrap", "Lakes, gravel pits, parks"],
            ["Moorhen", "Dark bird, red bill with a yellow tip, white undertail", "Reed edges, ponds, canals"],
            ["Carrion crow", "All black, stout bill, usually alone or in pairs", "Almost anywhere"],
            ["Rook", "Black, bare pale face at the bill base, often in flocks", "Farmland rookeries in tall trees"],
          ],
        },
      },
      {
        heading: "Alarm and behaviour",
        bullets: [
          "A sudden silence, then scolding calls, can mean a fox, a person, or a hawk. Stop and look before you walk into the open.",
          "Crows and gulls mobbing a spot may mark food or a predator. They may also mark nothing useful.",
          "Geese and ducks bunch and call before they fly. A flock that leaves a lake at dusk is following a routine, not necessarily a threat.",
          "Do not rely on birds as a weather forecast. They react to disturbance as well as to pressure changes.",
        ],
      },
      {
        heading: "Law and nests",
        callouts: [
          {
            kind: "warning",
            title: "NESTS ARE PROTECTED",
            text: "Wild birds, their nests, and their eggs are protected in the UK and Ireland. Taking eggs is not a survival hobby. Game birds have close seasons and permission rules. While ordinary law still works, follow it.",
          },
        ],
        bullets: [
          "Watch from a distance. A nest you disturb may be abandoned.",
          "Wash hands after handling feathers or carcasses.",
          "Cook wild birds thoroughly.",
        ],
      },
    ],
  },
  {
    id: "uk-dangerous-wildlife",
    kind: "guide",
    domain: "medicine",
    title: "UK Dangerous Wildlife, Insects & Marine Hazards",
    summary:
      "Field care for adders, ticks, weever fish, Portuguese man o’ war, giant hogweed, and blue-green algae, with the treatments that actually help.",
    severity: "critical",
    tags: ["adder", "tick", "weever", "man o war", "giant hogweed", "algae", "lyme"],
    minutes: 13,
    related: ["ticks-lyme-adder", "bites-stings-anaphylaxis", "uk-coastal-foraging", "wound-care"],
    sections: [
      {
        heading: "Adder and ticks",
        body: [
          "The dedicated adder and tick guide has the full steps. The short version: keep an adder-bite casualty still, do not cut or tourniquet, and call 999. Remove ticks with fine tweezers, pulling straight up, and watch for a spreading rash or fever.",
        ],
      },
      {
        heading: "Weever fish",
        steps: [
          "Weever fish bury in sand in shallow UK water. A sting is sudden, severe pain in a foot or hand.",
          "Get out of the water. Remove any spine only if it lifts easily. Do not dig blindly.",
          "Put the sting in water as hot as the person can bear, around 40 to 45°C, for 30 to 90 minutes, until the pain eases. Test the water first so you do not scald them.",
          "Seek medical help if pain is severe, the wound looks infected, or the person feels unwell. Call 999 for breathing difficulty or collapse.",
        ],
      },
      {
        heading: "Portuguese man o’ war and jellyfish",
        steps: [
          "A man o’ war has a blue-purple float and long tentacles. It is uncommon but does strand on western UK and Irish coasts.",
          "Do not touch tentacles, even on a dead-looking stranding. Lift remnants with a stick or gloved hand.",
          "Rinse with seawater, not fresh water, which can fire more stinging cells. Do not rub with sand.",
          "Pick off remaining tentacles with tweezers or a card edge. Hot water can ease pain if the skin is not broken badly.",
          "Call 999 for breathing trouble, chest pain, collapse, or a sting in the mouth or eye.",
        ],
      },
      {
        heading: "Giant hogweed and blue-green algae",
        bullets: [
          "Giant hogweed sap plus sunlight causes severe blistering burns. Wash skin with soap and water at once, keep it out of sun for 48 hours, and cover it. Seek help if sap gets in the eyes, or if blisters are widespread.",
          "Giant hogweed is a tall plant with a thick blotched stem, huge jagged leaves, and a white umbrella flower head. Do not strim it or burn it.",
          "Blue-green algae can look like green paint, scum, or pea soup on lakes. It can poison people and kill dogs. Keep both out of the water and off the scum. Do not boil it to make it safe.",
          "Report blooms to the local environment agency while those services exist, and follow posted warnings.",
        ],
      },
    ],
  },
  {
    id: "raft-coracle-river-crossing",
    kind: "guide",
    domain: "navigation",
    title: "Emergency Raft, Coracle & River-Crossing Safety",
    summary:
      "Cross water only when you must: wade with a rope belay, build a simple willow-and-tarp coracle or debris raft, and survive cold-water shock.",
    severity: "critical",
    tags: ["river crossing", "coracle", "raft", "cold water", "wading", "rope"],
    minutes: 13,
    related: ["uk-terrain-hazards", "natural-cordage-rope", "hypothermia-frostbite", "snow-ice-bog-mudflat"],
    sections: [
      {
        heading: "Do not cross if you can wait",
        callouts: [
          {
            kind: "critical",
            title: "COLD WATER",
            text: "British and Irish rivers and lakes cause cold-water shock even in summer. A flood, a weir, or a tide race is a reason to turn back. Call for rescue rather than swim a swollen river.",
          },
        ],
        bullets: [
          "Look for a bridge, a culvert you can see through, or a wider shallow reach. The narrowest place is often the fastest and deepest.",
          "Cross in the morning if snowmelt will raise the river later. In tidal water, know the tide before you start.",
          "Unbuckle a heavy pack so you can ditch it. A pack that fills with water pulls you under.",
        ],
      },
      {
        heading: "Wading",
        steps: [
          "Face upstream slightly and shuffle. Use a pole on the upstream side as a third leg.",
          "The strongest person does not always go first. The most stable person goes first, belayed by a rope if you have one.",
          "A rope belay: the far bank or a firm stance holds the rope, with slack managed so a fall can be held. Do not tie a rope tight around a chest with no quick release.",
          "If someone falls, do not jump in after them without a plan and a rope. Throw a line or a buoyant bag.",
        ],
      },
      {
        heading: "Coracle or debris raft",
        diagram: "willow-coracle",
        steps: [
          "A survival coracle is a bowl of willow or hazel rods lashed into a rim and ribs, covered with a tarp or sealed cloth. It is tippy. Practise in shallow water.",
          "Keep the load low and central. One kneeling paddler is enough. Standing up flips it.",
          "A debris raft is a lashed platform of dry logs or sealed containers. It must float the load with freeboard, not sit awash.",
          "Lash every joint twice. A raft that sheds a log in midstream is worse than a careful wade.",
          "Wear any buoyancy you have. Tie kit on, but keep a knife or a quick release so a snag cannot hold you under.",
        ],
      },
      {
        heading: "If you go in",
        steps: [
          "The first minute is cold shock: gasping and panic. Float on your back if you can, cover your mouth, and get breathing under control before you swim.",
          "Keep clothes on. They trap a little water that your body warms, and they slow heat loss.",
          "Get out, get windproof cover on, and rewarm. Confusion after a cold immersion is hypothermia, not stubbornness.",
        ],
      },
    ],
  },
  {
    id: "snow-ice-bog-mudflat",
    kind: "guide",
    domain: "shelter",
    title: "Snow, Ice & UK Peat-Bog or Mudflat Survival",
    summary:
      "Get out of peat bog, estuary mud, and broken ice, and build a snow trench or quinzhee when a winter night catches you out.",
    severity: "critical",
    tags: ["bog", "mudflat", "quicksand", "ice", "quinzhee", "snow trench", "tide"],
    minutes: 13,
    related: ["snow-shelters", "lost-bog-wood", "uk-terrain-hazards", "north-cornwall-tides"],
    sections: [
      {
        heading: "Peat bog and soft ground",
        diagram: "bog-escape",
        steps: [
          "If the ground sucks at your boots, stop. Probe ahead with a pole. Bright green moss and cotton grass often mark wet bog, but firm paths can still fail after rain.",
          "If you sink, do not thrash upright. Spread your weight. Lie back or forward and crawl towards firmer ground.",
          "Throw off a heavy pack only if it is pulling you down and you can keep hold of a strap. The pack may also be flotation.",
          "A rescuer stays on firm ground and reaches with a pole, rope, or coat. A second person stuck beside the first helps nobody.",
        ],
      },
      {
        heading: "Estuary mudflats",
        steps: [
          "Mud that looks like a beach can trap a boot and then a leg. Walk on firm sand or marked paths. Morecambe Bay, the Severn, the Solway, and many Irish estuaries flood fast.",
          "Check tide times before you step onto a flat. If the tide is coming, leave early.",
          "If you stick, lean back to spread weight and pull one leg at a time, filling the hole with mud or a board if you have one. Do not exhaust yourself fighting both legs at once.",
          "Call 999 and ask for the coastguard if the tide is rising or someone cannot get free.",
        ],
      },
      {
        heading: "Ice",
        steps: [
          "Assume ice is unsafe unless you know the thickness and the water beneath. Moving water, inlets, and the lee of reeds are weaker.",
          "If ice breaks, do not climb straight out onto the broken edge. Turn back towards the way you came, kick to a horizontal position, and slide out.",
          "A rescuer lies down and reaches with a branch, rope, or ladder. Do not walk to the hole.",
          "Once out, roll away from the hole, get wet clothes off if you have dry ones, and shelter from wind at once.",
        ],
      },
      {
        heading: "Snow trench and quinzhee",
        bullets: [
          "A snow trench is a slot dug in firm snow, roofed with skis, branches, or a tarp and blocks. It is faster than a quinzhee.",
          "A quinzhee is a piled mound of snow left to sinter for an hour or two, then hollowed from the downwind side. Leave walls about 30 cm thick. Poke a ventilation hole.",
          "Mark the shelter so others can find it. Keep a digging tool inside.",
          "Sleep on insulation, not on bare snow. A candle can warm a snow shelter a little, but watch the flame and the air hole.",
          "The existing snow-shelter guide has the debris and snow-cave options. Use this page for the bog, mud, and ice escapes that come first.",
        ],
      },
    ],
  },
  {
    id: "mountain-moorland-cliff",
    kind: "guide",
    domain: "navigation",
    title: "UK Mountain, Moorland & Cliff Self-Reliance",
    summary:
      "Stay alive on British and Irish hills: prevent hypothermia, make a group shelter, come down scree with care, and call Mountain Rescue properly.",
    severity: "critical",
    tags: ["mountain rescue", "moorland", "hypothermia", "scree", "cliff", "bivvy", "999"],
    minutes: 12,
    related: ["uk-terrain-hazards", "lost-moorland", "hypothermia-frostbite", "zero-gps-navigation"],
    sections: [
      {
        heading: "The hill kills by cold and wet",
        bullets: [
          "Wind and rain strip heat on an ordinary British day. Put waterproofs on before you are soaked, not after.",
          "Eat and drink before you are empty. A tired, hungry person navigates badly.",
          "Turn back while you still have daylight and a known path. Summit pride is not a plan.",
          "Tell someone your route and return time before you leave.",
        ],
      },
      {
        heading: "Group shelter",
        steps: [
          "If the party is benighted or someone is hypothermic, stop while you can still think. Find the least windy hollow that is not a stream bed or a cornice.",
          "Get everyone into a bothy bag, tent, or shared waterproofs. Insulate bodies from the ground.",
          "Huddle. A conscious casualty goes in the middle. Give warm sweet drinks only if they can swallow safely.",
          "Keep one person watching the casualty. Confusion, stumbling, and violent shivering that suddenly stops are emergencies.",
        ],
      },
      {
        heading: "Scree and crags",
        steps: [
          "Do not descend a cliff you cannot see to the bottom. A short scramble in mist becomes a trap.",
          "On scree, descend in a shallow zigzag, one person at a time, so falling stones do not hit the person below. Wear boots, not trainers, if you have the choice.",
          "Test holds. Wet grass over rock is a common slip.",
          "If someone falls and cannot move, do not drag them over rough ground unless they are in immediate danger from tide, flood, or rockfall.",
        ],
      },
      {
        heading: "Calling Mountain Rescue",
        steps: [
          "Call 999 or 112. Ask for police, then mountain rescue. In the Republic of Ireland, ask for mountain rescue or the coastguard as the operator directs.",
          "Give the grid reference, the casualty’s condition, the weather, and a callback number. Stay where you are unless staying is more dangerous.",
          "Six whistle blasts, a pause, and repeat is the mountain distress signal. Three blasts is the reply. See the signalling reference.",
          "At night, a torch flashed in groups of six helps rescuers. Do not walk towards lights unless you are sure they are the rescue party.",
        ],
      },
    ],
  },
  {
    id: "well-borehole-handpump",
    kind: "guide",
    domain: "water",
    title: "Well, Borehole & Hand-Pump Basics",
    summary:
      "Draw water from a well with a bucket or a pitcher pump, repair a leather cup valve, and treat well water as suspect until it is made safe.",
    severity: "high",
    tags: ["well", "borehole", "hand pump", "pitcher pump", "groundwater"],
    minutes: 12,
    related: ["finding-water", "boiling-water", "chemical-purification", "long-term-water-engineering"],
    sections: [
      {
        heading: "Well water is not automatically safe",
        callouts: [
          {
            kind: "warning",
            title: "TEST OR TREAT",
            text: "A clear well can still carry sewage, farm runoff, or chemicals. Boil drinking water, or use another proven treatment, unless a current test says otherwise. Flooded wells are especially suspect.",
          },
        ],
        bullets: [
          "Keep livestock, latrines, and fuel stores away from the well head. Surface water must not run into the shaft.",
          "A cover and a raised lip keep buckets, animals, and leaves out.",
          "If the water smells of fuel, looks oily, or sits beside a graveyard, chemical store, or flood drain, do not drink it.",
        ],
      },
      {
        heading: "Bucket and pulley",
        steps: [
          "Use a dedicated bucket that never sits on dirty ground. Tie it with a knot that cannot shake loose.",
          "A pulley saves effort. Check the rope for rot before each use. A lost bucket can foul the well.",
          "Do not lean over an open shaft. Fence it. A child or a night-time stumble is a fatal fall.",
          "Let muddy water settle in a covered container, then pour off the clear water and treat it.",
        ],
      },
      {
        heading: "Pitcher pump",
        diagram: "pitcher-pump",
        steps: [
          "A pitcher pump lifts water by suction, so it only works from a shallow water table, roughly within about 7 m. Deeper water needs a different pump.",
          "Prime it by pouring clean water into the top until the barrel is wet and the valves seal.",
          "If the handle moves but no water comes, the leather cup washer is often dry, cracked, or worn. Soak a dry leather, or replace it.",
          "To change a cup valve, remove the top, lift the rod, and fit a leather cup facing the right way so it seals on the upstroke. Refit, prime, and test.",
          "A foot valve at the bottom of the pipe holds water between strokes. If the pump loses prime overnight, that valve may be leaking.",
        ],
      },
      {
        heading: "Boreholes",
        bullets: [
          "A borehole is a narrow drilled well. Do not drop stones or rubbish down it.",
          "If the power is off, a borehole pump may be silent even though the water is still there. A hand pump, if fitted, needs the same priming and seal checks.",
          "Never run a generator in a well house or any closed space.",
        ],
      },
    ],
  },
  {
    id: "sodis-hot-rock-zeer",
    kind: "guide",
    domain: "water",
    title: "SODIS, Hot-Rock Boiling & a Zeer Pot Fridge",
    summary:
      "Disinfect clear water in PET bottles, boil water with hot stones when you have no pot, and cool food or medicine in a pot-in-pot zeer.",
    severity: "routine",
    tags: ["sodis", "hot rocks", "zeer", "pot in pot", "evaporative cooling", "water"],
    minutes: 11,
    related: ["sodis", "boiling-water", "filtration", "insulin-no-supply"],
    sections: [
      {
        heading: "SODIS in brief",
        body: [
          "The SODIS guide has the full method. Use clear, unscratched PET bottles, water clear enough to read through, and full sun: about 6 hours of bright sun, or two days if the sky is half cloudy. SODIS does not remove salt, fuel, or farm chemicals.",
        ],
      },
      {
        heading: "Boiling with hot stones",
        steps: [
          "Use this only when you have water in a container that cannot go on a fire, such as a wooden trough or a hide bag, and you have stones that will not explode.",
          "Choose dry stones from a bank, not wet stones from a stream bed. Wet stones can crack and spit when heated.",
          "Heat the stones in a fire. Lift them with sticks into the water. They will hiss and cool. Repeat with fresh hot stones until the water has boiled.",
          "A rolling boil is the aim. Lukewarm water is not treated.",
          "Let ash and grit settle, then pour off the water. Do not use stones from ore waste, painted rubble, or a roadside.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "BURSTING STONE",
            text: "Stand back when a hot stone enters water. Wear eye protection if you have it. Never heat a stone that is damp, layered, or cracked.",
          },
        ],
      },
      {
        heading: "Zeer pot",
        diagram: "zeer-pot",
        steps: [
          "Sit a smaller unglazed clay pot inside a larger unglazed pot. Fill the gap with clean sand.",
          "Wet the sand thoroughly. Put food, or a sealed jar, in the inner pot and cover with a damp cloth.",
          "Stand the pots in shade with a breeze. As water evaporates from the outer pot, the inside cools.",
          "Rewet the sand when it dries. In damp British weather the cooling is modest. In a dry heatwave it works better.",
          "A zeer can slow warming of insulin if the insulin stays sealed and cannot freeze or get wet. It does not replace a fridge, and it does not replace insulin. Follow the insulin storage guide.",
        ],
      },
    ],
  },
  {
    id: "advanced-firecraft",
    kind: "guide",
    domain: "fire",
    title: "Advanced Friction & Spark Firecraft",
    summary:
      "Choose UK bow-drill woods, make char cloth, strike flint and steel, and understand the limits of a solar or ice lens.",
    severity: "routine",
    tags: ["bow drill", "flint", "steel", "char cloth", "hazel", "willow", "fire"],
    minutes: 12,
    related: ["friction-fire", "ignition-methods", "wet-weather-fire", "fire-safety"],
    sections: [
      {
        heading: "Bow-drill pairings",
        diagram: "bow-drill",
        body: [
          "The friction-fire guide covers the basic bow drill. Success in Britain usually fails because the wood is damp or the wrong species, not because the bow is the wrong shape.",
        ],
        table: {
          headers: ["Part", "Useful UK woods", "Avoid"],
          rows: [
            ["Hearth and spindle", "Hazel, willow, ivy, lime, sycamore, clematis", "Green, wet, or resin-soaked wood"],
            ["Bow", "Any stiff stick that will not snap", "A bow so whippy it will not spin the spindle"],
            ["Bearing block", "Hard wood, bone, or a stone with a socket", "A soft block that smokes and wastes effort"],
            ["Tinder bundle", "Dry grass, birch bark, clematis fluff, char cloth", "Damp moss straight from the wood"],
          ],
        },
        steps: [
          "Dry the hearth and spindle by a fire or inside a coat if the weather is wet. Split wood and use the dry inside.",
          "Carve a shallow socket and a notch that reaches the centre of the socket. The notch catches the brown dust.",
          "Spin until thick smoke continues after you stop, then tip the ember into the tinder and blow gently.",
          "Ivy and hazel are reliable when dry. Sycamore works but needs more effort. Test your local dead wood rather than trusting a list alone.",
        ],
      },
      {
        heading: "Char cloth, flint, and steel",
        steps: [
          "Char cloth: put cotton cloth in a tin with a small hole, heat the tin in a fire until smoke from the hole slows and stops, then cool the tin before opening. The cloth should be black and fragile.",
          "Catch a spark from flint and a high-carbon steel on the char cloth. Blow the glowing spot into a tinder bundle.",
          "A ferro rod throws hotter sparks than flint and is easier in damp air. Keep it dry.",
          "Practise before you need fire. Cold hands and rain are a poor first lesson.",
        ],
      },
      {
        heading: "Sun and ice",
        bullets: [
          "A magnifying glass, a clear water bottle, or glasses can light dark tinder in strong sun. British cloud often makes this fail.",
          "An ice lens is a curiosity. Clear ice can focus sun, but shaping it with bare hands in useful winter sun is rarely practical.",
          "Never leave a lens, a bottle, or broken glass where it can start a fire in dry grass or a forest.",
        ],
      },
    ],
  },
  {
    id: "uk-tree-wood-properties",
    kind: "guide",
    domain: "selfsufficiency",
    title: "UK Trees & Wood Properties Reference",
    summary:
      "A field table of ash, oak, birch, hazel, willow, beech, pine, yew, elder, and hawthorn: heat, tools, friction fire, and which parts are dangerous.",
    severity: "high",
    tags: ["trees", "firewood", "ash", "oak", "yew", "elder", "hawthorn", "hazel"],
    minutes: 12,
    related: ["fuel-stockpile", "greenwood-carving", "advanced-firecraft", "wild-edibles"],
    sections: [
      {
        heading: "How to use the table",
        body: [
          "Heat values are relative, for dry seasoned wood. Wet British wood of any species burns badly until it is split and dried. “Green-burn” means the wood can burn with less seasoning than oak, not that wet wood is a good fuel.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "YEW IS DEADLY",
            text: "Yew leaves, seeds, and wood toxins can kill. Do not eat any part. Do not use yew as a food skewer or a tea. Keep clippings away from livestock. The red berry flesh is less toxic than the seed, but that is not a reason to eat it.",
          },
        ],
      },
      {
        heading: "Wood table",
        table: {
          headers: ["Tree", "Firewood", "Tools and craft", "Food or medicine note"],
          rows: [
            ["Ash", "Excellent when seasoned; can burn fairly well when partly dry", "Best common handle wood; rives cleanly", "Leaves are not a staple food"],
            ["Oak", "High heat, slow to season", "Durable pegs, frames, bark for tanning", "Acorns edible only after leaching tannin"],
            ["Birch", "Good heat; bark is superb tinder even when damp", "Light craft wood; sap can be tapped carefully", "Do not strip bark from a live trunk all the way round"],
            ["Hazel", "Moderate heat; rods burn fast", "Hurdles, baskets, bow-drill hearth, pegs", "Nuts are food when ripe"],
            ["Willow", "Poor, spits, low heat", "Baskets, living hurdles, cricket-bat style craft", "Bark is a traditional pain tea; it is not aspirin for children"],
            ["Beech", "Good heat when dry", "Bowls, planes, furniture", "Nuts edible in small amounts; large amounts upset the stomach"],
            ["Pine", "Fast heat, resinous, sooty", "Kindling, resin glue and fire starter", "Needles make a vitamin C tea; do not confuse with toxic yew"],
            ["Yew", "Burns, but the tree is poisonous", "Strong bow wood historically", "Deadly. Do not eat, and do not burn where smoke fills a room"],
            ["Elder", "Poor firewood, smokes", "Hollow stems as pipes or bellows parts", "Cooked berries and flowers only; raw plant is toxic"],
            ["Hawthorn", "Good hot fire when dry; thorny to handle", "Hard small tool parts, hedging", "Haws edible in modest amounts; do not crush and eat the seeds"],
          ],
        },
      },
      {
        heading: "Gathering rules",
        bullets: [
          "Take dead fallen wood where you have permission. Cutting live trees without permission is theft and can be a crime.",
          "Leave standing dead wood that birds and insects use, unless fuel is a genuine survival need.",
          "Season split logs off the ground, covered on top and open at the sides.",
          "Pine resin and birch bark start fires. They do not replace a store of dry split logs.",
        ],
      },
    ],
  },
];
