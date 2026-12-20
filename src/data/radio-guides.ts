import type { Article } from "./types";

export const radioGuides: Article[] = [
  {
    id: "radio-repair-fm-am",
    kind: "guide",
    domain: "navigation",
    title: "Fix a Dead or Crackly FM/AM Radio",
    summary:
      "Clean battery contacts, replace a snapped aerial, quiet a scratchy dial, use the headphone jack, and power a radio from an external battery pack.",
    severity: "routine",
    tags: ["radio", "fm", "am", "repair", "aerial", "battery", "headphone"],
    minutes: 10,
    related: ["offgrid-comms", "emergency-radio", "radio-signal-boost", "crystal-radio-diy"],
    sections: [
      {
        heading: "Start with power",
        steps: [
          "Try fresh batteries of the right size. A radio that crackles and then dies is often just flat cells.",
          "Look at the battery terminals. White or green crust is corrosion.",
          "Dampen a cloth with white vinegar or lemon juice and wipe the crust. Bicarbonate of soda on a damp cloth also helps. Do not flood the radio.",
          "Dry the contacts fully. A pencil eraser can polish the metal after the crust is gone.",
          "If the springs are flattened, bend them gently so they press the battery again.",
        ],
      },
      {
        heading: "Aerial, dial, and speaker",
        diagram: "radio-aerial-repair",
        bullets: [
          "A snapped telescopic aerial can be replaced with a length of bare copper wire, a straightened wire coat hanger, or the inner conductor of stripped coax, pushed into the aerial base or clipped to the remaining stub.",
          "A scratchy volume or tuning dial often cleans up if you rotate it fully many times. A drop of contact cleaner helps if you have it. Do not soak the board.",
          "If the speaker is dead, plug in wired headphones or earbuds. The headphone jack often still works, and on many FM radios the headphone lead also acts as the aerial.",
          "A crackle that changes when you tap the case can be a loose solder joint or a dry battery contact. Open the case only if you can do it without tearing the speaker wires.",
          "An external AA pack can power a radio if the voltage matches the battery compartment. Match polarity. A 12V battery needs a proper 12V radio or a fused adapter that drops the voltage to what the radio expects. Do not feed 12V into a 3V or 6V set.",
        ],
      },
    ],
  },
  {
    id: "crystal-radio-diy",
    kind: "guide",
    domain: "navigation",
    title: "Zero-Power Crystal Radio for AM and LW",
    summary:
      "Build a receive-only crystal set that can pull in a strong local AM or long-wave station, including BBC Radio 4 on 198 kHz, with no battery.",
    severity: "routine",
    tags: ["crystal radio", "foxhole radio", "am", "lw", "198 khz", "radio 4", "diode"],
    minutes: 12,
    related: ["radio-repair-fm-am", "fm-receiver-diy", "radio-signal-boost", "offgrid-comms"],
    sections: [
      {
        heading: "What this radio can and cannot do",
        body: [
          "A crystal radio takes power from the radio wave itself. It needs a strong station, a long aerial, and a good earth. It will not receive FM, and it will not receive a weak distant station.",
          "BBC Radio 4 long wave on 198 kHz is the usual UK target where the transmitter still covers you. AM medium wave may work near a strong local transmitter.",
        ],
        diagram: "crystal-radio",
      },
      {
        heading: "Build",
        steps: [
          "Wind about 60 to 100 turns of enamelled copper wire on a cardboard tube about 4 to 5 cm across. Leave a tap, or scrape a slider path, so you can change the number of turns.",
          "Scrape the enamel off both ends of the coil and off the tap point.",
          "Connect a long outdoor aerial, ideally 10 m or more of wire, as high and clear as you safely can, to one end of the coil.",
          "Connect the other end of the coil to a metal earth stake driven into damp ground, or to a cold-water pipe if that is a genuine earth. Do not use a gas pipe.",
          "Connect a germanium diode, such as a 1N34A, from the tap or the aerial end of the coil to one side of a high-impedance earpiece. Connect the other side of the earpiece to earth.",
          "If you have no diode, a razor blade and a pencil lead lightly touching the blade can sometimes detect a very strong station. It is unreliable and the blade is sharp.",
          "Tune by moving the tap or slider until the station is loudest. A piezo earpiece works better than ordinary low-impedance headphones.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "Keep the aerial away from power lines. Take it down in a thunderstorm. This set only receives. It does not transmit.",
          },
        ],
      },
    ],
  },
  {
    id: "fm-receiver-diy",
    kind: "guide",
    domain: "navigation",
    title: "Simple FM Reception and Salvaged Sets",
    summary:
      "Why FM is harder than a crystal set, how a one-transistor regenerative receiver differs, and how to use an older phone’s FM chip with wired earbuds.",
    severity: "routine",
    tags: ["fm", "regenerative", "android", "earbuds", "88-108", "receiver"],
    minutes: 9,
    related: ["crystal-radio-diy", "radio-signal-boost", "radio-repair-fm-am", "offgrid-comms"],
    sections: [
      {
        heading: "Why FM is different",
        body: [
          "UK FM broadcast radio sits between 88 and 108 MHz. Those waves are much shorter than AM or long wave, so a crystal set and a long-wave coil will not demodulate them.",
          "FM needs a tuned circuit that can follow frequency changes, plus amplification. A salvaged pocket FM radio is almost always better than a home-built one.",
        ],
      },
      {
        heading: "A minimal regenerative receiver",
        diagram: "fm-regen",
        body: [
          "A one-transistor regenerative or slope detector can receive strong local FM if you can salvage a transistor, a variable capacitor or a coil you can stretch, and an earpiece. It is fiddly, it can radiate a weak signal if over-regenerated, and it is a last resort.",
        ],
        steps: [
          "Wind a few turns of thick wire as the FM coil. The exact turns depend on the capacitor. Start with about 4 to 6 turns on a pencil-sized former.",
          "Tune by changing the coil spacing or a small variable capacitor until a station appears.",
          "Advance the regeneration control until the set is sensitive, then back off before it squeals. A squealing set can interfere with nearby receivers.",
          "Use a short aerial. FM does not need the long wire a crystal set needs, but height still helps.",
        ],
        callouts: [
          {
            kind: "note",
            title: "NOTE",
            text: "Do not transmit. A regenerative set that is oscillating is a poor receiver and a nuisance to neighbours. Keep it just below that point.",
          },
        ],
      },
      {
        heading: "Older Android phones",
        bullets: [
          "Some older Android phones have a hardware FM chip that works with no mobile signal and no internet.",
          "The wired earbuds are the aerial. Bluetooth headphones usually will not work for FM.",
          "Open the phone’s FM radio app if it has one. Some phones need a manufacturer app that is already installed.",
          "A phone with no FM chip cannot be made into an FM radio by software alone.",
          "Keep the phone for radio only if the battery is precious. A dedicated wind-up or battery radio is cheaper to run.",
        ],
      },
    ],
  },
  {
    id: "radio-signal-boost",
    kind: "guide",
    domain: "navigation",
    title: "Boost FM and AM Radio Reception",
    summary:
      "Build a half-wave FM dipole, add a quarter-wave whip, turn a ferrite-rod radio, and cut the household interference that drowns weak stations.",
    severity: "routine",
    tags: ["dipole", "aerial", "fm", "ferrite", "interference", "signal boost", "radio"],
    minutes: 10,
    related: ["radio-repair-fm-am", "crystal-radio-diy", "fm-receiver-diy", "offgrid-comms"],
    sections: [
      {
        heading: "Half-wave FM dipole",
        diagram: "fm-dipole",
        body: [
          "A half-wave dipole for the middle of the UK FM band, about 98 MHz, is roughly 1.5 m tip to tip. Each leg is about 75 cm. The exact length is 150 divided by the frequency in MHz, in metres, for the full dipole.",
        ],
        steps: [
          "Cut two 75 cm legs from twin speaker wire or ordinary flex.",
          "Join the two inner ends, one wire to each side of the radio aerial input if the set has terminals. If it only has a telescopic aerial, clip one leg to the aerial and let the other hang, or tape the dipole near the radio.",
          "Hang the dipole horizontally, high, and preferably near a window. Turn it until the station is clearest.",
          "Keep it away from mains cables.",
        ],
      },
      {
        heading: "Whip, headphones, and ferrite rod",
        diagram: "ferrite-rod",
        bullets: [
          "A quarter-wave FM whip is about 75 cm of wire clipped to the telescopic aerial.",
          "Wired headphone cords often improve FM if the radio uses the lead as an aerial. Try moving the lead, not just turning up the volume.",
          "AM and long-wave portables usually have a ferrite rod inside. Rotate the whole radio slowly. The loudest point is broadside to the station; the quietest point can null interference.",
          "Height helps: a loft, an upstairs window, or high ground. A radio in a basement or a caravan with foil insulation hears less.",
        ],
      },
      {
        heading: "Kill local interference",
        bullets: [
          "Cheap LED bulbs, USB chargers, and some solar inverters spray electrical noise that drowns weak AM and long wave.",
          "Switch those devices off while you listen, or move the radio to another room.",
          "A crackle that stops when a charger is unplugged is interference, not a dead station.",
          "Listen at the top of the hour for news if the station is weak. A short clear bulletin is more useful than a noisy hour of music.",
        ],
      },
    ],
  },
];
