import type { Article } from "./types";

export const winterGuides: Article[] = [
  {
    id: "winter-room-heat",
    kind: "guide",
    domain: "winter",
    title: "Heat One Room Through a UK or Irish Winter",
    summary:
      "When power and gas stop, survive the cold by shrinking the living space, sealing draughts, and keeping bodies and bedding dry.",
    severity: "critical",
    tags: ["winter", "heating", "tent", "draughts", "wool", "hot water bottle", "hypothermia", "microclimate"],
    minutes: 10,
    related: ["indoor-heating-carbon-monoxide", "uk-freeze-plumbing", "uk-home-water-heat", "act-cold-heat", "blizzard"],
    sections: [
      {
        heading: "Pick the room and close the rest",
        body: [
          "A British or Irish winter outage kills through cold and damp more often than through hunger. Do not try to heat the whole house. Choose one room with the fewest outside walls, move bedding there, and keep the door shut.",
          "Scotland, the northern uplands, and exposed Irish and Welsh coasts lose heat faster. The method is the same: smaller space, dry layers, no indoor combustion that cannot be vented.",
        ],
        diagram: "room-tent",
      },
      {
        heading: "Tent inside the room",
        steps: [
          "Pitch a tent, or build a frame of chairs and blankets, inside the chosen room. The tent holds body heat in a much smaller volume than the room.",
          "Put insulation under the sleepers: rugs, cardboard, spare duvets. Cold floors steal heat faster than cold air.",
          "Leave a small air gap so the tent does not become airless. People still need to breathe, and damp breath must be able to escape the bedding.",
          "Sleep in dry clothes, with a hat. Change out of wet socks before getting into the bedding.",
        ],
      },
      {
        heading: "Seal draughts and hold heat",
        bullets: [
          "Block gaps under doors with a rolled towel or a draught snake. Tape or stuff gaps around window frames.",
          "Close curtains at dusk. A thermal curtain, a blanket, or foil-backed board over the glass cuts the cold pane.",
          "Foil behind a radiator only helps if there is still heat in the radiator. In a dead system, the useful job of foil is reflecting heat back into the room from a safe heat source, not creating heat.",
          "Cover unused windows in the heated room. Every square metre of single glass is a hole in the plan.",
          "Keep one small vent if you are using any permitted heater. A sealed room plus a flame is how carbon monoxide builds up.",
        ],
      },
      {
        heading: "Wool, layers, and the hot-water-bottle bed",
        steps: [
          "Dress in layers: a base that wicks, wool or fleece in the middle, and a windproof outer layer even indoors if the room is cold. Cotton jeans and a damp hoodie are a poor winter kit.",
          "Heat water on a safe outdoor stove or a vented appliance, fill a hot-water bottle, wrap it in cloth, and put it in the bed before sleep. A bottle against bare skin burns.",
          "The bottle warms the bedding, not the whole room. Combine it with the tent and dry layers.",
          "Eat before sleep. A cold, hungry person makes less heat.",
          "Check children and older people in the night. Confusion, clumsiness, and unusual sleepiness are hypothermia signs, not tiredness.",
        ],
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Do not heat the room with a barbecue, a camping stove, a generator, or a charcoal tray. Read the carbon monoxide guide before you light anything indoors.",
          },
        ],
      },
      {
        heading: "Regional cold",
        bullets: [
          "England: lowland towns can still fall below freezing for days. Terrace houses lose heat through party-wall gaps and single-glazed bays.",
          "Scotland: longer nights, wind, and snow make the one-room plan urgent. Keep a route clear to the door.",
          "Wales: valley cold and hill wind both matter. A house that feels mild in October can be dangerous in a January outage.",
          "Ireland: Atlantic damp chills as hard as dry frost. Dry clothes and bedding matter as much as the air temperature.",
        ],
      },
    ],
  },
  {
    id: "indoor-heating-carbon-monoxide",
    kind: "guide",
    domain: "winter",
    title: "Safe Indoor Heat and Carbon Monoxide Rules",
    summary:
      "What may be used for heat, what kills indoors, and why a candle under a terracotta pot is not a heater.",
    severity: "critical",
    tags: ["carbon monoxide", "heating", "paraffin", "bioethanol", "wood stove", "barbecue", "generator", "terracotta"],
    minutes: 9,
    related: ["winter-room-heat", "fire-safety", "uk-home-water-heat", "act-cold-heat"],
    sections: [
      {
        heading: "The rule that does not bend",
        callouts: [
          {
            kind: "critical",
            title: "CRITICAL WARNING",
            text: "Never burn charcoal, a barbecue, a camping gas stove, or a petrol or diesel generator indoors, in a garage, in a tent, or in a porch. Carbon monoxide has no smell. It kills people who feel only tired or headachy.",
          },
        ],
        body: [
          "Carbon monoxide comes from incomplete burning. A flame that looks normal can still produce it. Symptoms include headache, dizziness, nausea, confusion, and collapse. Several people becoming ill together in a closed room is a carbon monoxide emergency: get into fresh air and call 999 if you can.",
          "A battery carbon monoxide alarm is worth more than any improvised heater. Test it. If it sounds, leave the building.",
        ],
      },
      {
        heading: "What can be used, and only with care",
        table: {
          headers: ["Heat source", "Indoor use", "Conditions"],
          rows: [
            ["Working wood stove or open fire with a sound chimney", "Yes, if vented", "Chimney swept, room ventilated, fireguard fitted, never left to smoulder unattended"],
            ["Paraffin heater made for indoor use", "Only a proper indoor model", "Ventilate as the maker says, stable floor, never refill while lit, keep away from curtains"],
            ["Bioethanol burner", "High caution", "Follow the maker’s room-size and ventilation rules. It still burns fuel and uses oxygen. Not a child’s toy"],
            ["Electric heater", "Only if you have safe power", "Keep clear of bedding. Do not run a heater from a damaged lead or an overloaded extension"],
            ["Charcoal, BBQ, camping gas, generator", "Never", "Outdoors only, well away from windows and doors"],
          ],
        },
      },
      {
        heading: "Wood, paraffin, and bioethanol",
        bullets: [
          "A wood stove needs a clear flue. Smoke blowing back into the room means the fire is not safe to run. Open a window and let it die.",
          "Burn dry wood. Wet wood smoulders, makes more smoke, and wastes the fuel you will need tomorrow.",
          "Paraffin heaters sold for indoor use still need air. A closed bedroom is the wrong place. Keep a window slightly open as the instructions require.",
          "Never use petrol, white spirit, or mixed fuels in a paraffin heater.",
          "Bioethanol flames are hard to see in daylight. Keep the burner on a stable surface, away from curtains, and never move or refill it while it is lit or hot.",
          "Any flame needs a watching adult. Put it out before sleep unless it is a properly installed, guarded, vented stove and someone is responsible for it.",
        ],
      },
      {
        heading: "The terracotta-pot candle myth",
        body: [
          "A tea light under an upturned terracotta flowerpot does not heat a room. The pot warms a little, then the heat is lost. Several pots do not change the physics.",
          "The arrangement is still an open flame. Pots crack, candles fall, and curtains catch. In a closed room the flame also uses oxygen and can add to carbon monoxide risk if combustion is poor.",
          "Use the candle for light, on a stable dish, watched. Use clothing, bedding, draught sealing, and a vented heater for warmth.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Do not leave candles burning to heat a tent or a bedroom overnight. Most winter fire deaths in a blackout start with an unattended flame or an indoor barbecue.",
          },
        ],
      },
    ],
  },
  {
    id: "uk-freeze-plumbing",
    kind: "guide",
    domain: "winter",
    title: "UK Winter Plumbing and Freeze Protection",
    summary:
      "Find the internal stopcock, lag exposed pipes, and drain a combi boiler or loft tank before a hard freeze bursts them.",
    severity: "high",
    tags: ["stopcock", "frozen pipes", "combi boiler", "loft tank", "lagging", "plumbing", "winter"],
    minutes: 10,
    related: ["uk-home-water-heat", "winter-room-heat", "water-storage", "offgrid-repairs-mobility"],
    sections: [
      {
        heading: "Find the stopcock before the freeze",
        body: [
          "The internal stopcock is usually under the kitchen sink, in a downstairs cupboard, or where the mains pipe enters the house. Turn it clockwise to close. Mark it now, while the lights still work.",
          "The external stopcock is often under a small cover in the pavement or garden. Do not force a seized valve. If you cannot close the internal one, the external one is the backup.",
        ],
        diagram: "house-water",
        steps: [
          "Find the internal stopcock and check that it turns. Open it fully again so the washer does not stick.",
          "Find the drain-off points if your system has them, often near the stopcock or on the boiler.",
          "Show every adult in the house. Write the locations on the family emergency card.",
        ],
      },
      {
        heading: "Lag pipes before a hard freeze",
        bullets: [
          "Lag pipes in the loft, garage, and any unheated void. Foam tube, old carpet, or newspaper under a wrap all help. The lagging must stay dry.",
          "Open loft hatches a little in a freeze so a trickle of house heat reaches the tank and pipes, unless that would freeze the rooms below. A frozen loft tank is worse.",
          "Leave a heating system on a low frost setting if power and fuel still work. If they do not, draining is safer than hoping.",
          "Dripping a tap can reduce freeze risk in a short cold snap, but it wastes water you may need. Lagging and draining are the better plan in a long outage.",
        ],
      },
      {
        heading: "Drain a loft cold-water tank",
        steps: [
          "Turn off the electricity to any immersion heater and let hot water cool before you drain a cylinder.",
          "Close the internal stopcock.",
          "Open the cold taps upstairs and downstairs so the pipes empty. Flush toilets fed from the loft tank.",
          "If the loft tank must be emptied, bail or siphon it into clean containers first. That water is a reserve. Keep the tank covered afterwards.",
          "Leave taps open so remaining water can expand if a pocket freezes.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Loft boards and joists only. Never step on the ceiling. Turn power off before you work near wet electrics or an immersion heater.",
          },
        ],
      },
      {
        heading: "Combination boilers",
        body: [
          "A combi heats water as it flows. It has no large cylinder, but it still holds water in the heat exchanger and pipework. A hard freeze can split that exchanger, and the repair needs parts and a competent engineer.",
        ],
        steps: [
          "If the house will be unheated through a severe freeze, follow the boiler manual for draining. Many combis have a drain point and a filling loop.",
          "Isolate electricity and gas if it is safe to do so and you know the controls. If you do not, leave gas work to a Gas Safe engineer when services return.",
          "Close the stopcock, open the hot taps, and drain the boiler only as the manual describes. Do not invent a drain point by loosening a random nut over a live electrical board.",
          "When water returns, refill and repressurise only as the manual says, and check for leaks before leaving the boiler running.",
        ],
      },
      {
        heading: "If a pipe has already frozen",
        steps: [
          "Close the stopcock if a pipe has burst or a joint is weeping.",
          "Turn off electricity if water is near sockets or the consumer unit.",
          "Thaw a frozen pipe gently with warm air or warm cloths, working back from the tap toward the coldest point. Do not use a blowtorch or a naked flame.",
          "Open the tap so melting water can escape. Watch for a split that only shows once the ice moves.",
          "Mop and dry. A small leak left overnight becomes a ceiling collapse.",
        ],
      },
    ],
  },
];
