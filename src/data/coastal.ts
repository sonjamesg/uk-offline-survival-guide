import type { Article } from "./types";

export const coastalGuides: Article[] = [
  {
    id: "cornish-sea-fishing",
    kind: "guide",
    domain: "coastal",
    title: "How to Fish UK & Irish Coasts",
    summary:
      "Improvised handlines, mackerel feathers, sliding floats off rock marks, and running ledgers for Atlantic, North Sea, Irish Sea, and Channel shores. Cornwall example: Newquay and the Gannel.",
    severity: "high",
    tags: ["fishing", "cornwall", "newquay", "handline", "feathers", "float", "ledger"],
    minutes: 14,
    related: ["cornish-coastal-baits", "north-cornwall-tides", "fish-preservation", "uk-coastal-foraging"],
    sections: [
      {
        heading: "Before a line goes in the water",
        bullets: [
          "Tell someone your mark and return time. Fish with another person on rock ledges.",
          "Wear a lifejacket on rocks and harbour walls. A dry bag is not a buoyancy aid.",
          "Check tide, swell, and wind. A mark that is kind at low water can be cut off or swept two hours later.",
          "Sea fishing from the shore in England does not need an Environment Agency rod licence, but minimum sizes, bass rules, and local IFCA byelaws still apply. Scotland, Wales, Northern Ireland, and the Republic have their own rules. Check current rules before you keep fish.",
          "Take only what you will eat or preserve the same day.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Atlantic and Channel swell can throw a wave over a ledge that looked dry. If the sea is already wetting the rock behind you, leave.",
          },
        ],
      },
      {
        heading: "Improvised bottle or spool handline",
        body: [
          "A handline is a length of line, a weight, and a hook, stored on a bottle, tin, or wooden spool. It is the simplest way to fish a harbour wall or a calm rock mark when you have no rod.",
        ],
        steps: [
          "Wind 20–40 m of line onto a bottle or spool in neat turns so it pays out without a tangle.",
          "Tie a swivel, then a 60–90 cm hook length. Add a weight heavy enough to hold bottom or to sink a feather: often 30–80 g, more in tide.",
          "Wear gloves. Never wrap the line around your bare hand; a running fish or a snag can cut to the bone.",
          "Lower or swing the rig out, keep a finger on the line to feel bites, and strike by lifting firmly.",
          "Coil used line back onto the bottle. A tangled handline is useless in the dark.",
        ],
        diagram: "bottle-handline",
        callouts: [
          {
            kind: "improvised",
            title: "IMPROVISED ALTERNATIVE",
            text: "A plastic drinks bottle, a bean tin with the rim taped, or a short stick all make a spool. The principle is the same: store the line, control the payout, and keep your hands clear.",
          },
        ],
      },
      {
        heading: "Spinning and mackerel feathers",
        body: [
          "When mackerel or garfish are showing, a feather rig is the fastest food. Cast beyond the birds or the surface boils, count the sink, then retrieve with lifts.",
        ],
        steps: [
          "Use a rod or handline with a weight and two to four feathers or small metals above it.",
          "Cast past the shoal, not into the middle of people beside you.",
          "Let the rig sink for a counted time, then retrieve with a steady wind and occasional lifts.",
          "If you feel taps, keep winding. Mackerel often hook themselves.",
          "Bleed fish at once and get them out of the sun. Stop when you have enough.",
        ],
        diagram: "feather-rig",
      },
      {
        heading: "Sliding float off rock marks",
        body: [
          "A sliding float lets you fish deeper water from a ledge than a fixed float allows. It is useful for wrasse, pollock near the kelp, and bass in the wash.",
        ],
        steps: [
          "Thread the main line through the float, then add a bead and a stop knot. The stop sets the depth.",
          "Add shot or a small olivette below the float so the bait sinks, then a hook length.",
          "Set the stop so the bait hangs just clear of kelp or sand.",
          "Cast or lower beside the rock, not into dry weed. Watch the float, not the horizon.",
          "Strike when the float slides away or dips hard. Keep the rod or hand high so the fish stays out of the kelp.",
        ],
        diagram: "sliding-float",
      },
      {
        heading: "Running ledger off beaches and estuaries",
        body: [
          "A running ledger is the beach and estuary rig for bass, flounder, whiting, and dogfish. The lead slides on the main line so a fish can take bait before it feels the weight.",
        ],
        steps: [
          "Thread a running lead or a lead clip onto the main line, then tie a swivel.",
          "Add a 60–120 cm hook length. Use one hook for bass, two smaller hooks if you are fishing for whiting or flounder.",
          "Bait with lugworm, ragworm, peeler crab, or fish strip.",
          "Cast onto clean sand or the edge of a gutter, tighten until you feel the lead, then set the rod or hold the line.",
          "A bite is a rattle or a steady pull. Strike and keep the fish coming; do not give slack in weed.",
        ],
        diagram: "running-ledger",
      },
      {
        heading: "Marks in plain language",
        bullets: [
          "Surf beaches: bass and flatfish, especially on the flood and at dusk. Watch dumping waves and rip currents. Cornwall example: Fistral.",
          "Harbour walls: mullet, mackerel in season, and night fishing for dogfish. Walls are slippery and busy.",
          "Rock marks and headlands: pollock, wrasse, and mackerel. These are the marks where swell and cut-off coves kill.",
          "Estuaries: flounder, mullet, and bait. Mud and a flooding tide are the hazard. Cornwall example: the Gannel.",
        ],
      },
    ],
  },
  {
    id: "cornish-coastal-baits",
    kind: "guide",
    domain: "coastal",
    title: "Free Coastal Baits",
    summary:
      "How to gather lugworm, ragworm, peeler crab, limpets, mussels, razorfish, mackerel strip, and sandeel without wrecking the shore.",
    severity: "routine",
    tags: ["bait", "lugworm", "ragworm", "peeler", "limpet", "sandeel", "cornwall"],
    minutes: 11,
    related: ["cornish-sea-fishing", "north-cornwall-tides", "uk-coastal-foraging"],
    sections: [
      {
        heading: "Gathering rules",
        bullets: [
          "Take bait on a falling or low tide and leave before the flood covers your exit.",
          "Fill holes and turn stones back. A dug beach that is left like a quarry loses the worms you will need next week.",
          "Do not take berried crabs or undersized shellfish for bait.",
          "Keep bait cool and damp, not drowned in fresh water.",
        ],
      },
      {
        heading: "Lugworm",
        steps: [
          "Look on muddy sand at low tide for coiled casts and a nearby blow hole.",
          "Dig a spit ahead of the cast, not straight down on the hole, and lift the sand in a block.",
          "Break the block gently. The worm is often 15–25 cm down.",
          "Keep lug in damp newspaper or seaweed, cool and out of the sun.",
        ],
      },
      {
        heading: "Ragworm",
        bullets: [
          "Ragworm live in muddy gravel, estuary edges, and under stones. They bite, so use a trowel or wear gloves.",
          "Harbour mud can hold rag, but only gather where the water is clean enough that you would also consider shellfish.",
          "Thread a ragworm so the hook point is covered. A lively rag is one of the best bass and flatfish baits.",
        ],
      },
      {
        heading: "Peeler crab, limpets, mussels, and razorfish",
        bullets: [
          "Peeler crabs are shore crabs about to moult. The shell edge feels soft and the crab often hides under stones. They are prime bass and wrasse bait.",
          "Limpets: strike the shell sideways with a stone or knife before the animal clamps down. Use the whole limpet on a hook or chop it.",
          "Mussels: take only from clean beds, scrub them, and use the flesh on a hook or as groundbait. The same toxin and sewage rules apply as for eating.",
          "Razorfish: on a spring low tide, put a pinch of salt on the keyhole hole. When the clam rises, grip the shell and pull steadily. Check local rules before using salt or any restricted method.",
        ],
      },
      {
        heading: "Mackerel strip and sandeel",
        bullets: [
          "A thin strip of fresh mackerel belly, cut with the skin on, is excellent bait for bass, pollock, and dogfish.",
          "Sandeels bury in clean surf sand. A sandeel rake is the usual tool; where raking is restricted, do not improvise a destructive dig.",
          "Live or fresh sandeel is a top bass bait in the surf. Keep them cool and wet with seawater.",
        ],
      },
    ],
  },
  {
    id: "north-cornwall-tides",
    kind: "guide",
    domain: "coastal",
    title: "Tide, Swell & Shellfish Safety",
    summary:
      "Large spring ranges, groundswell on rock ledges, cut-off coves, rip currents, and shellfish warnings after rain, from the Bristol Channel to the North Sea and Irish coasts.",
    severity: "critical",
    tags: ["tide", "swell", "rip current", "newquay", "shellfish", "cso", "cornwall"],
    minutes: 10,
    related: ["uk-coastal-foraging", "cornish-sea-fishing", "uk-emergency-help", "uk-terrain-hazards"],
    sections: [
      {
        heading: "Tidal range around Britain and Ireland",
        body: [
          "Many UK and Irish coasts have a large tidal range. North Cornwall springs commonly run about 6–7 m and can be more on equinoctial tides; the Bristol Channel is larger still, while much of the North Sea is smaller. A rock that is a fishing seat at low water can be an island, then underwater, on the flood.",
        ],
        bullets: [
          "Springs follow new and full moon. Neaps are smaller, but swell can still make a neap dangerous.",
          "The flood often covers flat sand and estuary channels faster than people walk.",
          "Learn the tide times for the mark you will fish before you leave the house, and add a margin for swell. Cornwall example: Newquay.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "If you are cut off, climb to a safe height if you can and call 999 for the Coastguard. Do not try to swim a flooded gully in Atlantic swell.",
          },
        ],
      },
      {
        heading: "Groundswell, rogue waves, and cut-off coves",
        bullets: [
          "Groundswell can arrive as a set of larger waves after a quiet spell. Watch the sea for ten minutes before you commit to a ledge.",
          "A wave that wets the rock behind you is already too close. Move up or leave.",
          "Coves and gullies that look like shortcuts fill from both ends. If you cannot see a dry exit above the highest wash, do not enter.",
          "Never turn your back on the sea to unhook a fish or photograph a catch.",
        ],
      },
      {
        heading: "Rip currents",
        steps: [
          "Look for a darker, calmer lane through the surf, or a gap in the breaking waves. That can be a rip.",
          "If you are pulled out, do not fight straight back to shore against the current.",
          "Swim or float parallel to the beach until you are out of the pull, then come in on the breaking waves.",
          "Raise an arm and shout. On a lifeguarded beach, use the flags and the lifeguard’s advice.",
        ],
      },
      {
        heading: "Shellfish toxins, sewage, and red tides",
        bullets: [
          "Mussels, cockles, razors, and other filter feeders concentrate bacteria, viruses, and algal toxins.",
          "After heavy rain, combined sewer overflows can discharge. Do not gather shellfish for at least 48 hours after a storm overflow, and longer if the water still looks or smells foul.",
          "Check Food Standards Agency shellfish classifications and any biotoxin or red-tide warning. A closed bed is closed even if the animals look healthy.",
          "Cook shellfish thoroughly. Discard any shell that stays shut.",
          "If several people who ate the same shellfish become ill, seek medical help and keep a sample if you can.",
        ],
      },
    ],
  },
  {
    id: "fish-preservation",
    kind: "guide",
    domain: "coastal",
    title: "Gutting, Filleting & Zero-Fridge Fish Preservation",
    summary:
      "Bleed and iki-jime, gut and fillet, then dry-salt, brine, wind-dry, or cold-smoke fish when there is no fridge.",
    severity: "high",
    tags: ["fish", "fillet", "salting", "brine", "smoking", "preservation", "anisakis"],
    minutes: 13,
    related: ["cornish-sea-fishing", "zero-fire-cold-eating", "food-preservation", "north-cornwall-tides"],
    sections: [
      {
        heading: "Kill, bleed, and cool at once",
        steps: [
          "Kill the fish promptly with a sharp blow to the head, then iki-jime: a spike or knife point into the brain just behind the eyes.",
          "Bleed by cutting the throat or the gill arches and letting the fish drain in seawater or a bucket.",
          "Gut as soon as you can. Make a shallow belly cut from the vent toward the head, pull out the guts, and scrape the dark bloodline from the backbone.",
          "Rinse with clean seawater, then keep the fish cool, shaded, and covered from flies.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Oily fish such as mackerel spoil within hours in warm weather. If you cannot cool, salt, or cook it soon, do not keep a large catch.",
          },
        ],
      },
      {
        heading: "Filleting a round fish",
        steps: [
          "Lay the fish on its side. Cut behind the head down to the backbone.",
          "Turn the knife and run it along the backbone toward the tail, keeping the blade against the bones.",
          "Repeat on the other side. Lift the fillets free.",
          "For flatfish, cut along the lateral line and lift the two fillets from the upper side, then turn and repeat.",
          "Remove pin bones with pliers or by feel. Keep the knife sharp; a dull blade tears flesh and slips.",
        ],
      },
      {
        heading: "Dry-salting and brining",
        bullets: [
          "Dry salt: split or fillet the fish, cover every surface with coarse salt, and leave it on a rack so liquid can drain. After 12–24 hours, brush off excess salt and dry in moving air.",
          "Brine: dissolve salt in clean water until a peeled potato just floats, about a saturated kitchen brine. Submerge fillets for a few hours to overnight, depending on thickness, then dry.",
          "Salt draws water and slows spoilage. It does not replace cleanliness, and it does not make rotten fish safe.",
          "Keep salted fish covered from rain and insects. In damp coastal air, finish it in a breeze or a gentle smoke.",
        ],
      },
      {
        heading: "Wind-drying and a DIY cold-smoke box",
        steps: [
          "Wind-dry thin salted strips on a rack in shade with moving air. Bring them in if fog or rain starts. Dry fish should feel firm, not wet or slimy.",
          "Cold-smoking needs smoke without cooking heat. A simple box or barrel can take smoke from a small smoulder box through a pipe, so the fish chamber stays cool.",
          "Use clean hardwood or dry gorse smoke, not painted wood, plastic, or driftwood that still smells of oil or tar.",
          "Cold-smoked fish is preserved, not necessarily cooked. If you cannot keep the chamber cool and clean, hot-smoke or cook the fish instead.",
          "Eat preserved fish soon if you have any doubt about smell, slime, or mould.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Wild sea fish can carry Anisakis parasites. Do not eat wild fish raw unless it has been frozen at −20°C for at least 24 hours. Salting, smoking, or marinating does not reliably kill these parasites. Cooking thoroughly does.",
          },
        ],
      },
    ],
  },
];

/** @deprecated Use coastalGuides. Kept so older imports still resolve. */
export const cornwallGuides = coastalGuides;
