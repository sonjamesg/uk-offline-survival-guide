import type { Article } from "./types";

export const homesteadGuides: Article[] = [
  {
    id: "uk-freshwater-fishing",
    kind: "guide",
    domain: "food",
    title: "Inland Fishing & Signal Crayfish",
    summary:
      "Catch and prepare brown trout, perch, pike, carp, and roach from UK and Irish rivers, canals, and lakes, and treat eels and crayfish under the rules that protect them.",
    severity: "routine",
    tags: ["fishing", "trout", "perch", "pike", "carp", "roach", "eel", "crayfish", "canal", "river"],
    minutes: 12,
    related: ["improvised-fishing", "food-preservation", "field-dressing", "uk-coastal-foraging"],
    sections: [
      {
        heading: "Where inland protein actually is",
        body: [
          "Britain and Ireland have trout streams, coarse rivers, canals, reservoirs, and loughs. In a long emergency the useful fish are the common ones: brown trout in cool water, perch and roach in canals, pike and carp in lakes and slow rivers.",
          "Open the freshwater library for photographs, seasons, and legal notes on each species. This guide is the method.",
        ],
        diagram: "sliding-float",
      },
      {
        heading: "Licences and protected fish",
        bullets: [
          "In England and Wales a rod licence is required for freshwater fishing, and you need the fishery owner’s permission. Scotland and Ireland rely on permission and, for salmon and sea trout, separate rules.",
          "River close seasons protect spawning coarse fish. Many English and Welsh rivers close from 15 March to 15 June. Canals and still waters often stay open. Check the local rule when any authority is still publishing it.",
          "Do not fish for European eels and do not keep one. The species is critically endangered. Return any eel caught by accident.",
          "Salmon and sea trout are separately protected. Do not treat them as free survival food.",
          "Signal crayfish are invasive. They must not be moved alive or released. Trapping is licensed. Leave native white-clawed crayfish alone.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "A survival situation does not make a private fishery, a salmon river, or a protected species free to take. If rules are still being enforced, follow them. If a total collapse makes food the only question, still do not spread crayfish or empty a spawning stock you will need next season.",
          },
        ],
      },
      {
        heading: "Simple rigs",
        steps: [
          "Float rig: a small hook, a split shot, and a float set so the bait sits just off the bottom. This is the canal and lake method for roach and perch.",
          "Ledger: weight on the bottom, bait just beyond it. Use this for carp and for perch in deeper water.",
          "Trout: a light line, a small hook, and a worm or maggot drifted naturally. Trout see clumsy tackle.",
          "Pike: wire trace, strong line, and forceps. Never put fingers near the teeth.",
          "Keep spare hooks and a short length of line in the family kit. Line is one of the high-value barter items for a reason.",
        ],
      },
      {
        heading: "River and canal tips",
        bullets: [
          "Fish dawn and dusk. In hot weather, fish the cooler ends of the day and the deeper water.",
          "Canals: try the near shelf, lock cuts, and bridge holes. Walk quietly. A canal bank is a public place; do not block the towpath.",
          "Rivers: trout face upstream. Approach from downstream and keep your shadow off the water.",
          "After rain, coloured water can still fish, but rising water is a drowning risk. Do not wade a spate.",
          "Do not fish below a sewage overflow or in water with a dead-fish or algal warning. Hunger does not make polluted fish safe.",
        ],
      },
      {
        heading: "Crayfish",
        body: [
          "Signal crayfish are abundant in many English catchments and are a real protein source where a lawful catch is allowed. They are also the reason native crayfish have disappeared from many streams.",
        ],
        steps: [
          "Identify the animal before you keep it. A white or turquoise patch at the claw hinge and red undersides point to signal crayfish. Pale claws and a smaller body point to the protected native.",
          "Do not set traps unless the current authorisation allows it. A trap in the wrong water can kill native crayfish and spread plague.",
          "If you lawfully take signal crayfish, kill them at once. Never carry them live to another river, canal, or pond.",
          "Cook thoroughly. Remove the gut line. Eat them fresh.",
        ],
      },
      {
        heading: "Prep and preservation",
        bullets: [
          "Kill fish promptly, bleed, and gut. Inland fish spoils quickly once dead.",
          "Cook the same day unless you can keep the catch cold.",
          "If you must keep fish, salt, smoke, or dry it as in the preservation guide. Damp British air makes drying slow; a light smoke and a breeze help.",
          "Pike and carp need careful filleting because of bones and, in carp, possible muddy flavour from silt.",
          "Wash hands and knives after gutting. Keep fish waste away from the sleeping area so it does not draw rats.",
        ],
      },
    ],
  },
  {
    id: "garden-livestock-pets",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Hens, Rabbits, Dogs & Cats Off-Grid",
    summary:
      "Keep laying hens and meat rabbits productive on scraps and forage, and keep family dogs and cats watered, fed, and safe when shops are shut.",
    severity: "routine",
    tags: ["hens", "chickens", "rabbits", "dogs", "cats", "livestock", "pets", "forage"],
    minutes: 10,
    related: ["survival-gardening", "pest-proof-food-stores", "uk-barter-community", "sanitation"],
    sections: [
      {
        heading: "Laying hens",
        bullets: [
          "Hens need water every day, shade, and a dry perch off the ground. A bird that cannot drink stops laying and then dies.",
          "Feed a mix of grain, greens, and scraps. Kitchen scraps help, but hens still need a proper ration if eggs are the point. Do not feed mouldy bread, raw potato peel in quantity, or anything salty.",
          "Grit or crushed shell helps eggshells when they are not ranging freely.",
          "Shut them in at dusk. Foxes work British and Irish gardens, including towns.",
          "Collect eggs daily. A dirty egg keeps less well. Do not wash eggs until you are about to use them.",
          "In a hard winter, a draught-free coop and unfrozen water matter more than extra food.",
        ],
      },
      {
        heading: "Meat rabbits",
        bullets: [
          "Rabbits eat grass, hay, and safe garden greens. Sudden rich food causes gut trouble. Change diet slowly.",
          "They need clean water, shade, and protection from dogs, foxes, and heat. A rabbit in full sun can die in a heatwave.",
          "Keep bucks and does apart unless you intend to breed. Unplanned litters are more mouths.",
          "Handle calmly. A struggling rabbit can break its back.",
          "If you slaughter, do it quickly and humanely, away from children, and use the meat the same day or preserve it. Do not leave skins and guts where rats can reach them.",
        ],
        callouts: [
          {
            kind: "note",
            title: "NOTE",
            text: "Myxomatosis and rabbit haemorrhagic disease are widespread. A sick wild rabbit is not free meat. Do not bring wild rabbits into a domestic hutch.",
          },
        ],
      },
      {
        heading: "Dogs and cats",
        steps: [
          "Water first. A dog or cat without water fails faster than one on short rations. Offer clean water several times a day.",
          "Ration pet food. Mix in safe cooked scraps with no onion, garlic, chocolate, grapes, raisins, xylitol, or cooked bones.",
          "Keep dogs on a lead or inside if the street is unstable. A loose hungry dog gets hurt and causes fights.",
          "Cats still hunt. Check them for injury, and do not assume garden birds will feed a cat through winter.",
          "Watch for antifreeze, rat bait, and spilled fuel. These poison pets quickly.",
          "Keep a written note of any regular veterinary medicine on the family card. Do not swap human painkillers into a pet. Paracetamol kills cats.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Never give a cat paracetamol. Never give a dog or cat ibuprofen unless a vet has said so. Human medicines are a common poisoning in a crisis.",
          },
        ],
      },
      {
        heading: "Shared household rules",
        checklist: [
          "Animal water stored separately from drinking water if the containers have been used by animals.",
          "Droppings cleared daily, away from the vegetable beds and the well.",
          "Feed tins sealed against rats.",
          "A plan for who feeds and waters animals if the usual person is away.",
          "No livestock waste in the twin-bucket toilet system.",
        ],
      },
    ],
  },
  {
    id: "offgrid-repairs-mobility",
    kind: "guide",
    domain: "selfsufficiency",
    title: "Bicycle Repair, Boots, Plumbing & Field Glues",
    summary:
      "Keep a bicycle moving when petrol stops, patch waterproofs and boots, stay safe around the stopcock and fusebox, and make pine-pitch glue, birch tar, and charcoal.",
    severity: "high",
    tags: ["bicycle", "puncture", "chain", "boots", "waterproof", "fusebox", "stopcock", "pine pitch", "birch tar", "charcoal"],
    minutes: 12,
    related: ["uk-freeze-plumbing", "field-tools-blades", "improvised-tools", "uk-home-water-heat"],
    sections: [
      {
        heading: "The bicycle is the vehicle",
        body: [
          "When petrol stations stop, a working bicycle carries a person and a modest load farther than walking, without fuel. Maintain it before the crisis, and keep a puncture kit with the bike.",
        ],
        diagram: "bike-puncture",
      },
      {
        heading: "Puncture repair",
        steps: [
          "Find the leak. Pump the tyre, listen, and feel for air, or dip the tube in water if you have it.",
          "Remove the wheel if you must. Note how the brake and axle fittings go back.",
          "Lever the tyre off with levers or the blunt handles of spoons. Do not use a sharp knife against the tube.",
          "Find the hole. Check the inside of the tyre for glass, flint, or a thorn and remove it.",
          "Roughen the tube, apply patch cement, let it go tacky, press the patch hard, and refit the tube without pinching it.",
          "Inflate gradually and check the bead is seated all the way round. A poorly seated tyre blows off the rim.",
        ],
      },
      {
        heading: "Chain and basic running repairs",
        bullets: [
          "A dry, dirty chain wastes the rider’s strength. Wipe it, oil it lightly, and wipe off the excess so it does not collect grit.",
          "If the chain skips, check for a stiff link and free it with oil and gentle flexing. A chain tool is the proper repair for a broken chain; carry a spare link if you have one.",
          "Brakes that rub or fail are a downhill emergency. Adjust the cable, replace worn blocks, and do not ride a bike that cannot stop.",
          "A loose headset, wheel, or crank will destroy itself. Tighten bolts before a long ride, not after the part falls off.",
          "Carry a pump, patches, a spare tube, tyre levers, and a small adjustable spanner.",
        ],
      },
      {
        heading: "Patch waterproofs and boots",
        steps: [
          "Dry the garment or boot fully. A patch on wet fabric fails.",
          "Clean mud and wax from the area. Roughen smooth rubber or coated nylon lightly.",
          "For a small tear, a sewn repair plus seam sealant or a flexible adhesive patch lasts longer than glue alone.",
          "On leather boots, clean, dry slowly away from a fierce fire, then grease or wax. Heat-cracked leather splits.",
          "Replace rotten laces before a wet walk. A boot that will not stay on is a foot injury waiting to happen.",
          "Dry boots with paper or dry cloth stuffed inside. Do not bake them on a stove.",
        ],
      },
      {
        heading: "Stopcock and fusebox safety",
        bullets: [
          "Know the internal stopcock and the consumer unit before you need them. Both are on the winter plumbing guide and the family card.",
          "If water is near the consumer unit, do not touch the switches with wet hands. Isolate power only if you can do it dry and safely.",
          "A tripped breaker that trips again is telling you something. Do not hold it on, and do not replace a fuse with a nail or foil.",
          "Do not open a sealed electricity meter or work on street supplies. That is not household repair.",
          "After a flood, do not switch the power back on until the installation has been checked. Water and electrics kill after the flood has gone.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Gas smells, a hissing meter, or a suspected leak means no switches, no flames, and no smoking. Open windows if you can, leave, and call the gas emergency line if the phones work: 0800 111 999 in Great Britain, 0800 002 001 in Northern Ireland, and Gas Networks Ireland on 1800 20 50 50.",
          },
        ],
      },
      {
        heading: "Pine-pitch glue, birch tar, and charcoal",
        body: [
          "These are old workshop materials. They take time and fire. Make them outdoors, with water ready, and only if you need a glue or a fuel that the shops cannot supply.",
        ],
        steps: [
          "Pine pitch: collect resin from a damaged pine, warm it gently in a tin over a small fire until it melts, and strain out bark. Mixed with a little charcoal dust or dry dung ash it becomes a harder glue. It softens again in heat.",
          "Birch-bark tar: pack dry birch bark tightly in a closed tin with a small hole, set that tin inside or above a second collecting tin, and heat the outer container in a fire. Tar drips into the lower tin. This is smoky, slow, and easy to set alight. Do it outdoors.",
          "Charcoal: burn dry wood in a low-oxygen container or pit until it stops flaming and the wood has become black and brittle, then seal the air so it does not burn to ash. Cool it fully before storage. Charcoal is for outdoor stoves and for filters, never for an indoor tray.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Melting resin and making tar produce flammable vapour. Keep the work away from buildings, children, and dry grass. Never make charcoal indoors.",
          },
        ],
      },
    ],
  },
];
