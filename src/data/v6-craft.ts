import type { Article } from "./types";

export const v6CraftGuides: Article[] = [
  {
    id: "natural-cordage-rope",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Natural Cordage & Rope-Making",
    summary:
      "Make useful cord from stinging nettle, bramble, lime bast, and willow bark, using the reverse-wrap, and judge strength before you trust a load.",
    severity: "routine",
    tags: ["cordage", "rope", "nettle", "lime bast", "willow", "bramble", "reverse wrap"],
    minutes: 12,
    related: ["cordage", "improvised-tools", "basket-fish-trap", "hide-tanning-leather"],
    sections: [
      {
        heading: "Which fibre to gather",
        body: [
          "The short cordage page covers the basic two-ply twist. This page is the UK and Ireland fibre craft: what to cut, how to free the fibre, and what each cord is actually good for.",
        ],
        table: {
          headers: ["Fibre", "When", "Relative strength", "Best use"],
          rows: [
            ["Stinging nettle stem", "Late summer, tall stems", "Strong if retted and cleaned", "Lashing, bags, bow strings for light use"],
            ["Lime / linden inner bark", "Spring sap, or soaked stored bark", "Very strong, long fibres", "Rope, pack straps, heavy lashing"],
            ["Willow bark", "Spring, pencil-thick rods", "Moderate, flexible", "Binding hurdles, baskets, bundles"],
            ["Bramble stem, thorns scraped", "Autumn and winter", "Weaker, stiff", "Light ties, not body weight"],
            ["Dry grass or rush", "Any dry day", "Weak", "Temporary bundle ties only"],
          ],
        },
        callouts: [
          {
            kind: "warning",
            title: "TEST BEFORE LOAD",
            text: "Plant cord varies with retting, damp, and splices. Hang a test length and load it gradually. Do not use untested cord for climbing, abseiling, or a rescue line.",
          },
        ],
      },
      {
        heading: "Prepare the fibre",
        steps: [
          "Nettle: wear gloves. Cut tall stems, strip leaves, crush the stem, and peel the outer ribbon. Dry it, then rub until the woody core falls away and pale fibre remains.",
          "Lime bast: cut a strip of bark, soak it in a stream or tub for 2 to 4 weeks until the layers separate, then peel the inner ribbons. Rinse and dry in shade.",
          "Willow: strip bark in spring, scrape the outer skin, and use the inner ribbon damp so it does not crack.",
          "Bramble: scrape thorns and the brittle outer skin. Split the stem and use the tougher inner strands. Expect a stiff cord.",
          "Keep fibres in similar lengths. A bundle that tapers badly makes a weak splice.",
        ],
      },
      {
        heading: "Reverse-wrap",
        diagram: "reverse-wrap",
        steps: [
          "Hold a thin bundle in the middle. Twist the right-hand half towards you until it kinks.",
          "Fold the kink so two legs lie side by side. Pinch the fold with one hand.",
          "Twist the near leg towards you, then wrap it away from you over the other leg. That is the reverse wrap: the ply twist and the wrap go opposite ways, so the cord locks.",
          "Slide the pinch forward and repeat. Keep the two legs similar in thickness.",
          "To add fibre, lay a new thin bundle across a thin spot, overlapping by a hand’s width, and wrap it in. Stagger splices so they do not sit together.",
          "Finish with an overhand knot or a whipping. Hang the cord and load it in stages before use.",
        ],
      },
      {
        heading: "Care",
        bullets: [
          "Damp cord is weaker and rots faster. Dry it out of full sun.",
          "A three-ply rope is stronger than two-ply of the same fibre, but slower to make.",
          "Lime bast rope improves if it is kept from constant wet. Nettle cord likes to be stored dry.",
        ],
      },
    ],
  },
  {
    id: "basket-fish-trap",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Basket Weaving & Fish-Trap Craft",
    summary:
      "Weave a willow or hazel gathering basket, a hurdle windbreak, and a conical trap, with the UK and Ireland rules that normally govern taking fish, eels, and crayfish.",
    severity: "routine",
    tags: ["basket", "willow", "hazel", "fish trap", "eel", "crayfish", "hurdle"],
    minutes: 14,
    related: ["natural-cordage-rope", "uk-freshwater-fishing", "improvised-fishing", "uk-coastal-foraging"],
    sections: [
      {
        heading: "Law before craft",
        callouts: [
          {
            kind: "warning",
            title: "TRAPS ARE REGULATED",
            text: "In ordinary times, taking freshwater fish, eels, or crayfish with a trap in the UK or Ireland needs the right permission and is often banned. Signal crayfish rules are strict because the species is invasive. Learn the craft here. Do not treat a trap as a casual food method while the law and shops still function.",
          },
        ],
        body: [
          "A genuine survival emergency is different from everyday foraging. While help and law still exist, fish with a rod and a licence where one is required, and leave traps alone.",
        ],
      },
      {
        heading: "Rods and a simple basket",
        diagram: "fish-trap",
        steps: [
          "Cut willow or hazel rods in winter if you can, when the sap is down. Soak dry rods for a day or more until they bend without snapping.",
          "For a round basket, lay 8 rods in a cross, split the middle of four of them, and thread the others through. This is the slath.",
          "Weave a thin rod in and out around the slath until the base is about 20 cm across, then prick the rods up to form the sides.",
          "Weave the wall, keeping the rods upright. Finish with a border: bend each stake down and tuck it beside the next.",
          "A handle is a thicker rod pushed down opposite sides and bound with a thinner weaver.",
        ],
      },
      {
        heading: "Conical trap shape",
        body: [
          "A conical trap is a funnel: a wide mouth, a narrowing throat, and a closed end. Fish or crayfish enter easily and struggle to find the small opening again. The drawing shows the weave, not a licence to set one.",
        ],
        steps: [
          "Make a ring of willow about 30 cm across for the mouth, bound with bark or cord.",
          "Lash straight rods to the ring so they meet at a point about 50 cm back.",
          "Weave thinner rods around those stakes, leaving a throat opening just wide enough for the target animal.",
          "Add a second inner funnel if you want a harder exit. Weight the trap so a stream cannot roll it.",
          "Check any legally set trap often. A trap left untended drowns or starves animals.",
        ],
      },
      {
        heading: "Hurdle windbreak",
        steps: [
          "Drive hazel or willow stakes into the ground about 30 cm apart, in a line across the wind.",
          "Weave rods in front of one stake and behind the next, alternating each row.",
          "Keep the hurdle tight. A loose weave flaps and fails in a gale.",
          "Brace the ends with guy rods. A hurdle is a windbreak and a garden screen, not a flood wall.",
        ],
      },
    ],
  },
  {
    id: "cob-earthbag-stone",
    kind: "guide",
    domain: "shelter",
    title: "Cob, Earthbag & Dry-Stone Wall Building",
    summary:
      "Build with local earth and stone: test clay and sand, mix cob, fill earthbags, lay a rubble trench, and protect walls with limewash.",
    severity: "routine",
    tags: ["cob", "earthbag", "dry stone", "limewash", "foundation", "clay"],
    minutes: 14,
    related: ["debris-hut", "urban-shelter", "timber-joinery", "physics-chemistry-formulas"],
    sections: [
      {
        heading: "Test the soil first",
        steps: [
          "Take subsoil from below the dark topsoil. Topsoil is full of roots and will rot.",
          "Jar test: shake a handful of soil in a clear jar of water and leave it overnight. Sand falls first, then silt, clay stays cloudy longest. Cob wants a good clay fraction and enough sand that it does not crack wildly.",
          "Ribbon test: wet a lump and squeeze a ribbon between thumb and finger. A ribbon that holds 3 to 5 cm before breaking is often usable. A sticky smear with no sand needs added sharp sand.",
          "Make three sample bricks with different sand amounts. Dry them slowly. Use the mix that dries hard with few cracks.",
        ],
      },
      {
        heading: "Cob mix and a rubble trench",
        diagram: "cob-wall",
        steps: [
          "A common starting mix is clay-rich soil, sharp sand if the soil is sticky, and chopped straw. There is no single UK ratio: Cornish clay and sandy east-coast soil behave differently. Trust the sample bricks.",
          "Tread the mix with boots until straw is coated and the lump holds its shape without slumping.",
          "Keep the wall off wet ground. Dig a trench below the soft topsoil, fill it with compacted rubble or gravel, and bring that stone plinth at least 15 to 20 cm above finished ground.",
          "Build cob in lifts of about 30 to 40 cm. Let each lift firm up before adding the next. Trim the face while it is leather-hard.",
          "Give the wall a wide roof overhang. Cob hates standing rain. In a British winter, an unfinished cob wall can slump.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "NOT A CERTIFIED HOUSE",
            text: "A survival wall is shelter and a windbreak. It is not a substitute for building control, and a tall earth wall can collapse if it is wet, thin, or unroofed.",
          },
        ],
      },
      {
        heading: "Earthbags and dry stone",
        bullets: [
          "Earthbags: fill polypropylene bags with slightly damp subsoil, tamp each course flat, and lay barbed wire between courses so they cannot slide. Plaster or render before UV light destroys the bags.",
          "Dry stone: use local stone. Lay the largest stones at the base, tilt faces slightly inward, and cross the wall with through-stones. No mortar. A dry-stone wall drains; a smeared cement face traps water and frost.",
          "Batter the wall: narrower at the top than the base. A vertical dry-stone face is weaker.",
        ],
      },
      {
        heading: "Limewash",
        steps: [
          "Limewash is slaked lime and water, brushed on in thin coats. It lets a wall breathe. Modern plastic paint can trap damp in cob.",
          "Wear eye protection and gloves. Wet lime burns skin and eyes.",
          "Dampen the wall, brush on a thin coat, and let it dry. Two or three thin coats beat one thick coat.",
          "Do not limewash in frost or hard rain.",
        ],
      },
    ],
  },
  {
    id: "timber-joinery",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Timber Framing, Log Notching & Nail-Free Joinery",
    summary:
      "Join timber without a hardware shop: mortise and tenon, lap joints, wooden pegs, and simple log notches for a small frame or shelter.",
    severity: "routine",
    tags: ["timber", "mortise", "tenon", "lap joint", "trunnels", "log notch", "joinery"],
    minutes: 12,
    related: ["greenwood-carving", "improvised-tools", "field-tools-blades", "cob-earthbag-stone"],
    sections: [
      {
        heading: "Choose and season the wood",
        bullets: [
          "Ash, oak, and sweet chestnut are strong framing woods. Hazel and willow are for wattles and pegs, not main posts.",
          "Green oak moves as it dries. Cut joints a little tight and expect shrinkage. Do not assume a green joint will stay airtight.",
          "Reject punk, fungal bloom, and deep shakes. A pretty log with a rotten heart will fail as a beam.",
          "Yew is strong but toxic to burn indoors as a casual fuel, and yew dust is unpleasant. Do not use unknown garden timber that may be treated with preservative.",
        ],
      },
      {
        heading: "Mortise, tenon, and peg",
        diagram: "timber-joint",
        steps: [
          "Mark the tenon about one third of the timber thickness. A tenon that is too thin snaps; one that is too thick leaves weak cheeks on the mortise.",
          "Saw the tenon shoulders square. Pare to the line with a chisel or a sharp knife. The tenon should enter with a firm push, not a hammer blow that splits the mortise.",
          "Chop the mortise from both faces if the timber is thick, meeting in the middle. Keep the walls straight.",
          "Drawbore if you can: drill the peg hole in the tenon slightly closer to the shoulder than the hole in the mortise, so the peg pulls the joint tight.",
          "Pegs, or trunnels, are dry hardwood, slightly tapered, and driven through. Split the exposed end and wedge it if the joint must not shake loose.",
        ],
      },
      {
        heading: "Lap joints and log notches",
        steps: [
          "A half-lap removes half the thickness from each piece so the faces finish flush. Saw the shoulders and chisel out the waste. Peg or lash it.",
          "A simple saddle notch: cut a curved seat in the upper log so it sits on the log below. Keep notches on the underside where possible so rain does not sit in the cut.",
          "Leave log ends proud of the corner so the notch has meat outside the cut. A notch cut flush to the end splits away.",
          "Chink gaps with moss, clay, or riven strips. A log wall without a roof overhang still rots.",
        ],
      },
      {
        heading: "Safe work",
        bullets: [
          "Clamp or stake the work. A rolling log breaks toes.",
          "Cut away from your legs. A chisel slips along the grain.",
          "A small frame for a shelter is the realistic project. A full house frame needs experience, lifting help, and a dry site.",
        ],
      },
    ],
  },
  {
    id: "backyard-blacksmithing",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Backyard Blacksmithing & Scrap-Metal Forging",
    summary:
      "Build a simple charcoal forge from a brake drum, move air with a hand bellows, and heat-treat a small high-carbon tool without poisoning yourself on zinc fumes.",
    severity: "high",
    tags: ["forge", "blacksmith", "charcoal", "tempering", "brake drum", "bellows"],
    minutes: 13,
    related: ["charcoal-biochar-kiln", "field-tools-blades", "improvised-tools", "fire-safety"],
    sections: [
      {
        heading: "What this forge is for",
        body: [
          "A small charcoal forge can straighten a hinge, draw out a hook, or reharden a worn high-carbon blade. It is not a factory, and it is not a reason to make weapons.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "FUMES AND FIRE",
            text: "Work outdoors or under an open roof. Never forge galvanised, plated, or painted steel: zinc and other coatings give off poisonous fumes. Keep water and a metal lid nearby. Charcoal forges make carbon monoxide.",
          },
        ],
      },
      {
        heading: "Brake-drum forge",
        diagram: "brake-forge",
        steps: [
          "Use a steel brake drum or a thick steel bowl, not a galvanised bucket. Drill or cut an air hole in the side or base, about 2 cm across.",
          "Line the bowl with clay and sand, leaving a hollow firepot above the air hole. Let the clay dry slowly so it does not explode when first fired.",
          "Feed air through a steel pipe from a hand bellows or a hairdryer if you still have power. A pipe that points up into the firepot makes a small, hot fire.",
          "Fill with dry charcoal or coke. Light with kindling, then bring the blast up slowly. The fire should be a compact mound, not a bonfire.",
          "A hand bellows is two boards, leather or heavy cloth, and a simple flap valve. The valve lets air in on the opening stroke and forces it down the pipe on the closing stroke.",
        ],
      },
      {
        heading: "Heat and hammer",
        steps: [
          "High-carbon steel is ready to forge around bright orange to yellow. Mild steel needs more heat and will not hold a hard edge.",
          "A spark test on a grinder, if you have one: high-carbon steel throws many branching sparks; mild steel throws fewer, straighter sparks.",
          "Hammer on a solid steel block or anvil. Keep tongs between you and the work. Hot steel looks dull before it is cool enough to hold.",
          "Do not quench every piece. Many repairs only need forging and a slow cool in dry ash.",
        ],
      },
      {
        heading: "Hardening and tempering",
        steps: [
          "To harden a small high-carbon tool, heat the edge to non-magnetic cherry red, then quench the edge in water or oil as the steel requires. Unknown scrap is unpredictable. Test a sample first.",
          "Hardened steel is brittle. Clean the edge bright, then temper: warm gently until the bright steel turns pale straw for a blade, or darker bronze for a tougher tool that must not chip.",
          "Quench the temper as soon as the colour arrives, or the heat will run past it and soften the edge.",
          "Oil quench can flare. Keep the pot stable, with a lid that can smother a flame. Do not use a plastic container.",
        ],
      },
    ],
  },
  {
    id: "hide-tanning-leather",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Hide Tanning & Leathercraft",
    summary:
      "Turn a sound hide into usable leather or rawhide with oak bark, a simple egg or brain dressing, and basic stitching, without taking on a diseased carcass.",
    severity: "routine",
    tags: ["tanning", "leather", "rawhide", "oak bark", "brain tan", "saddle stitch"],
    minutes: 13,
    related: ["small-game-fish-butchery", "natural-cordage-rope", "sewing-repair-layering", "garden-livestock-pets"],
    sections: [
      {
        heading: "Only a sound hide",
        callouts: [
          {
            kind: "warning",
            title: "DISEASE AND SMELL",
            text: "Do not tan an animal that died of unknown illness. Wear gloves. Fresh hides rot within a day in warm weather: salt them heavily or start work at once. Tanning liquors and scrapings attract flies and dogs.",
          },
        ],
        steps: [
          "Flesh the hide: scrape fat and meat from the skin side with a dull blade, working over a smooth beam.",
          "Salt the flesh side heavily if you cannot continue the same day. Keep it cool and off the ground.",
          "For leather, remove hair by soaking in a wood-ash or lime liquor until hair slips, then scrape. Ash liquor is caustic. Rinse the hide and your skin thoroughly.",
        ],
      },
      {
        heading: "Oak-bark tan",
        steps: [
          "Collect oak bark from fallen timber or waste, not by ring-barking live trees.",
          "Simmer bark in water to make a brown liquor. Start weak. A liquor that is too strong case-hardens the outside and leaves the middle raw.",
          "Soak the prepared hide in the weak liquor, moving it daily. Over days or weeks, move it to stronger liquor. A thin rabbit skin finishes far sooner than a cattle hide.",
          "The hide is tanned when a cut edge is brown all the way through, not pale in the middle.",
          "Rinse, dry slowly in shade, and work the leather as it dries so it does not set hard. Dress with a little fat once dry.",
        ],
      },
      {
        heading: "Egg or brain dressing, and rawhide",
        bullets: [
          "Brain or egg dressing: mash the animal’s own brain, or egg yolk, with a little warm water and work it into a soft, stretched skin. Smoke the dry skin if you want it to survive rewetting. This is slow hand work and suits small skins.",
          "Rawhide is a dehaired or haired hide dried hard without a true tan. Cut it into strips while damp for lashings. It tightens as it dries. It is not waterproof and will rot if left wet.",
          "Keep dressed skins away from dogs. Raw and half-tanned hide is food to them.",
        ],
      },
      {
        heading: "Saddle stitch",
        steps: [
          "Punch or awl evenly spaced holes along the seam. Do not tear the leather with a thick needle.",
          "Use two needles on one waxed thread. Pass one needle through each hole from opposite sides and pull both ends snug.",
          "Backstitch the last two holes. A saddle stitch holds if one loop wears through; a machine lockstitch can run.",
        ],
      },
    ],
  },
  {
    id: "candles-tallow-lamps",
    kind: "guide",
    domain: "shelter",
    title: "Candles, Tallow & Emergency Oil Lamps",
    summary:
      "Render suet into tallow, dip a simple candle, twist a rush or cotton wick, and run a stable vegetable-oil lamp without setting the room alight.",
    severity: "high",
    tags: ["candle", "tallow", "beeswax", "oil lamp", "wick", "suet"],
    minutes: 11,
    related: ["winter-room-heat", "indoor-heating-carbon-monoxide", "fire-safety", "beekeeping-honey-beeswax"],
    sections: [
      {
        heading: "Light without a house fire",
        callouts: [
          {
            kind: "critical",
            title: "NAKED FLAME",
            text: "A candle or oil lamp can burn a tent, a curtain, or a sleeping bag. Use a stable metal or ceramic holder, keep flame away from bedding, and never leave it burning while people sleep. Oil lamps still need ventilation.",
          },
        ],
      },
      {
        heading: "Render tallow",
        steps: [
          "Chop beef or mutton suet. Cover with water in a pot and simmer gently. Do not fry it hard; scorched fat smells and burns poorly.",
          "When the fat has melted, strain through cloth into a clean container. Let it cool. The tallow sets on top of the water.",
          "Lift the cake, scrape any jelly from the underside, and remelt once more for a cleaner tallow.",
          "Store cool and covered. Tallow goes rancid faster than beeswax.",
        ],
      },
      {
        heading: "Wicks and dipped candles",
        diagram: "oil-lamp",
        steps: [
          "A wick can be cotton string, a strip of cotton cloth, or the pith of a peeled rush dried hard. Twist or plait cotton so it does not flop into the melt pool.",
          "Dip the wick in melted tallow or beeswax, lift, let it set, and dip again. Repeat until the candle is thick enough to stand.",
          "Beeswax burns cleaner and slower than tallow. A mix of the two is easier to dip than pure wax.",
          "Trim the wick to about 5 mm before lighting. A long wick smokes and wastes fuel.",
        ],
      },
      {
        heading: "Emergency oil lamp",
        steps: [
          "Use a shallow, tip-proof dish. Pour a little olive or rapeseed oil. Float a wick in a scrap of cork, or lay a cotton wick over the rim with one end in the oil and the lit end on a non-flammable lip.",
          "The flame should be small. A large flame smokes and heats the dish.",
          "Never add oil to a lit lamp. Put it out, let it cool, then refill.",
          "Engine oil, petrol, and paraffin substitutes of unknown mix are not lamp fuels. Petrol vapour explodes.",
        ],
      },
    ],
  },
  {
    id: "charcoal-biochar-kiln",
    kind: "guide",
    domain: "fire",
    title: "Charcoal & Biochar Kiln Building",
    summary:
      "Make charcoal for cooking and forge fuel, and biochar for soil, in a drum retort or an earth mound, outdoors and away from anything that can burn.",
    severity: "high",
    tags: ["charcoal", "biochar", "kiln", "retort", "drum", "cooking fuel"],
    minutes: 12,
    related: ["fuel-stockpile", "backyard-blacksmithing", "long-term-water-engineering", "fire-safety"],
    sections: [
      {
        heading: "Outdoor work only",
        callouts: [
          {
            kind: "critical",
            title: "GAS AND HEAT",
            text: "A charcoal kiln gives off flammable, poisonous gas. Site it outdoors, away from buildings, dry grass, and peat. Do not open a hot drum towards your face. Quench or smother only when the burn is finished, and keep water ready.",
          },
        ],
        body: [
          "Charcoal is wood heated with little air until water and volatile gases leave. Biochar is the same carbon kept for soil, not burned. Both need dry wood of similar thickness so the burn is even.",
        ],
      },
      {
        heading: "Drum retort",
        diagram: "charcoal-kiln",
        steps: [
          "Use a clean steel drum with a lid. Never use a drum that held fuel, solvent, or chemicals.",
          "Punch a few small vent holes in the lid. Pack the drum with dry sticks, leaving a little space at the top.",
          "Light a fire under or around the drum, not inside the packed wood. The wood inside should cook in its own gas.",
          "When smoke from the vents turns from thick white to thin blue and then almost stops, the burn is near done. Close the vents.",
          "Let the drum cool fully before opening. Air hitting hot charcoal can reignite it. Store charcoal dry, in a metal bin, away from the house.",
        ],
      },
      {
        heading: "Earth-mound kiln",
        steps: [
          "Stack dry wood in a tight mound around a central chimney of stakes. Cover with leaves or straw, then with earth, leaving the chimney and a few base air holes.",
          "Light the chimney. When smoke thickens, close the chimney and leave only small base holes so the mound smoulders, not flames.",
          "If flame breaks through, throw earth on that spot at once.",
          "When the mound cools over a day or more, open it. Separate true charcoal from half-burned brands. Brands can go back into the next burn.",
        ],
      },
      {
        heading: "Using the product",
        bullets: [
          "Cooking charcoal should be dry and fully charred. Half-burned wood smokes and taints food.",
          "Filter charcoal for water is not the same as barbecue briquettes, which may contain binders. Crush clean wood charcoal, rinse dust away, and still boil or otherwise treat the water. Charcoal improves taste; it is not a complete purifier.",
          "For soil, crush biochar, mix it with compost or manure first, and then dig it in. Raw biochar can lock up nutrients if added bare.",
        ],
      },
    ],
  },
  {
    id: "greenwood-carving",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Green-Wood Carving & Tool-Handle Making",
    summary:
      "Rive ash, oak, and hazel, carve a spoon or bowl while the wood is green, and season handles slowly so they do not split.",
    severity: "routine",
    tags: ["carving", "green wood", "spoon", "axe handle", "ash", "hazel", "seasoning"],
    minutes: 11,
    related: ["field-tools-blades", "timber-joinery", "uk-tree-wood-properties", "improvised-tools"],
    sections: [
      {
        heading: "Rive, do not fight the grain",
        steps: [
          "Riving splits wood along the grain with a froe, axe, or wedges. A riven blank is stronger than a sawn blank that cuts across fibres.",
          "Ash splits cleanly and makes good handles. Hazel is straight enough for smaller handles and pegs. Oak is durable but harder work when dry.",
          "Start from a straight, knot-free length. A hidden knot turns the split.",
          "Wear eye protection. A wedge can jump.",
        ],
      },
      {
        heading: "Spoon or bowl",
        steps: [
          "Carve green wood. It cuts cleanly and is kinder to the edge than dry wood.",
          "Mark the spoon with the bowl along the grain, not across a weak short grain at the neck.",
          "Cut the bowl with a hook knife or a carefully controlled gouge, taking thin shavings. Stop before the bowl is paper-thin.",
          "Leave the spoon a little thick if it must dry. Finish once it has settled.",
          "Do not carve food utensils from yew, laburnum, or unknown treated timber. Yew is poisonous.",
        ],
      },
      {
        heading: "Tool handles",
        steps: [
          "The handle grain should run the length of the haft. A handle with grain running out to the side snaps.",
          "Shape the haft to fit the eye closely. A loose head is dangerous. See the existing axe-hafting notes for wedges and lashing.",
          "A slight oval is stronger in the hand than a perfect circle and stops the head twisting.",
          "Oil the finished handle lightly. A soaked, swollen handle can split the head when it dries.",
        ],
      },
      {
        heading: "Seasoning without splits",
        bullets: [
          "Dry slowly in shade, with air around the piece. A radiator or a sunny windowsill splits green wood.",
          "Seal end grain with wax, paint, or mud so the ends do not dry faster than the middle.",
          "Rough-carve, let the blank dry, then finish. Trying to finish a wet bowl to final thickness invites a crack.",
          "Small spoons may dry in days. A thick handle blank can take weeks.",
        ],
      },
    ],
  },
  {
    id: "natural-dyes-waterproofing",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Natural Dyes, Inks & Canvas or Boot Waterproofing",
    summary:
      "Make oak-gall ink, dye cloth with walnut, elderberry, or nettle, and proof canvas or boots with wax and oil, including the fire risk from oily rags.",
    severity: "routine",
    tags: ["dye", "oak gall ink", "walnut", "elderberry", "beeswax", "linseed", "waterproof"],
    minutes: 12,
    related: ["greenwood-carving", "hide-tanning-leather", "sewing-repair-layering", "candles-tallow-lamps"],
    sections: [
      {
        heading: "Oak-gall ink",
        steps: [
          "Collect oak galls, the hard brown marbles on oak twigs. Crush them and simmer in a little water.",
          "Strain the brown liquid. Add a small amount of iron: rusty nails soaked in vinegar make a usable iron liquor. The ink darkens as it meets the iron.",
          "Test on scrap paper. Too much iron eats paper over time. Keep the ink in a closed jar.",
          "This is a writing ink, not a tattoo ink and not for skin.",
        ],
      },
      {
        heading: "Simple dyes",
        table: {
          headers: ["Plant", "Colour on wool or cotton", "Note"],
          rows: [
            ["Walnut hulls", "Brown", "Stains skin and pans. Wear gloves."],
            ["Elderberries, cooked", "Purple to grey", "Raw elder plant is toxic. Cook the dye bath. Do not drink it."],
            ["Nettle tops", "Soft green-yellow", "Use gloves when picking."],
            ["Onion skins", "Yellow to orange", "A kitchen dye, weak on unmordanted cotton."],
          ],
        },
        steps: [
          "Wash the cloth. Simmer the plant in water, strain, and simmer the wet cloth in the dye bath.",
          "Wool takes natural dye better than cotton. A mordant such as alum helps the colour stay. Without it, expect fading.",
          "Rinse until the water runs clearer. Dry out of harsh sun.",
        ],
      },
      {
        heading: "Wax and oil proofing",
        steps: [
          "For canvas or a cotton coat, warm the cloth and rub in beeswax, then warm again so the wax sinks in. Too much wax cracks when cold.",
          "For leather boots, clean and dry them, then work in a little wax or a boot dubbin. Do not soak leather in water to “soften” it before a march.",
          "A traditional cloth dressing is boiled linseed oil mixed with a little beeswax. Brush it on thinly and let it cure for days in air.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "OILY RAGS CAN IGNITE",
            text: "Rags soaked in linseed oil can heat up and catch fire as they dry. Spread them flat outdoors to dry, or soak them in water in a closed metal tin. Do not leave a pile of oily rags in a shed.",
          },
        ],
      },
      {
        heading: "Limits",
        bullets: [
          "Waxed cotton sheds rain. It is not a dry-suit. In a winter gale you still need shelter and dry layers.",
          "Reproof when water stops beading.",
          "Keep wax and oil away from a cooking flame while you work.",
        ],
      },
    ],
  },
];
