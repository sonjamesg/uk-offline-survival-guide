import type { Article } from "./types";

export const commsGuides: Article[] = [
  {
    id: "offgrid-comms",
    kind: "guide",
    domain: "navigation",
    title: "Off-Grid Comms: Contacting People Without Internet",
    summary:
      "How to reach people across the UK and Ireland when phones and the internet are gone: PMR446, Meshtastic, CB, amateur radio, marine VHF, broadcast radio, and physical message methods.",
    severity: "critical",
    tags: ["pmr446", "meshtastic", "lora", "cb radio", "vhf", "radio 4", "rally point", "comms"],
    minutes: 16,
    related: ["emergency-radio", "radio-repair-fm-am", "radio-signal-boost", "crystal-radio-diy", "signaling", "uk-emergency-help"],
    sections: [
      {
        heading: "Agree the plan before the network dies",
        body: [
          "When the internet is permanently gone, contact depends on radios people already know how to use, and on places and times agreed in advance. A family or street that has a primary rally point, a secondary rally point, and a check-in hour will find each other. A group that waits for a mobile signal will not.",
        ],
        steps: [
          "Write the plan on paper: names, rally points, radio channels, and who checks on whom.",
          "Choose a licence-free radio for local talk, and a receive-only broadcast radio for official news.",
          "Save battery. A radio that is always on is a radio that is dead by the second night.",
          "If life is in danger and any phone network still works, call 999 or 112 first.",
        ],
      },
      {
        heading: "PMR446 walkie-talkies",
        body: [
          "PMR446 is licence-free across the UK and Ireland on 446 MHz. It is the practical radio for a household, a farm, or a street. Range is short in towns, often a few hundred metres to a couple of kilometres, and much better from a hilltop or open coast with line of sight.",
        ],
        bullets: [
          "Agree a working channel before you separate. Channel 8 is widely used as a calling channel; move to another channel once contact is made.",
          "CTCSS or DCS tones keep unrelated chatter off the speaker. Both radios must use the same channel and the same tone.",
          "Height beats power. Step outside, get clear of steel and concrete, and use a ridge if it is safe.",
          "Keep transmissions short. Say who you are, where you are, and what you need.",
        ],
        callouts: [
          {
            kind: "tip",
            title: "3-3-3 BATTERY PROTOCOL",
            text: "Turn the radio on every 3 hours, for 3 minutes, on the agreed channel. Listen first. If nobody calls, turn it off again.",
          },
        ],
        diagram: "radio-los",
      },
      {
        heading: "Meshtastic and LoRa texting",
        body: [
          "Meshtastic uses LoRa radios, 868 MHz in the UK and EU, to send short text messages and position pins from phone to phone with no internet and no mobile mast. A cheap node can cover a valley or a few kilometres. Nodes on hilltops hop messages further.",
        ],
        bullets: [
          "Each person needs a compatible LoRa node and the Meshtastic app while phones still have charge.",
          "Use the EU 868 MHz region setting. A US 915 MHz node is the wrong band here.",
          "Place a solar or battery node on high ground as a relay. Line of sight matters more than a hopeful power setting.",
          "Messages are short. Send location, status, and a meeting time, not a long conversation.",
          "Encryption helps privacy. It does not replace a pre-agreed rally plan if the nodes are lost or flat.",
        ],
        diagram: "mesh-hop",
      },
      {
        heading: "CB, amateur radio, and marine VHF",
        bullets: [
          "UK CB is 27 MHz FM. It can reach further than PMR446 in open country, especially with a decent antenna, but it is noisy and not a private channel.",
          "Amateur radio needs a licence. 2 m and 70 cm simplex cover local ground; repeaters help only while they still have power. HF, including near-vertical skywave, can cover the UK when a licensed operator and a working set are available.",
          "Marine VHF Channel 16, 156.8 MHz, is the coastal distress and calling channel. Use MAYDAY only for grave and imminent danger. The Coastguard watches Channel 16 while that service is operating.",
          "Do not transmit on licensed bands, or make false distress calls, just to see if the radio works.",
        ],
      },
      {
        heading: "Receive-only intelligence",
        body: [
          "A wind-up, solar, or battery radio that receives AM, FM, long wave, and shortwave is worth more than a transmitter you cannot power. Listen more than you talk.",
        ],
        bullets: [
          "BBC Radio 4: 198 kHz long wave and FM. It carries news and emergency broadcasts in the UK.",
          "Local BBC stations cover England, Scotland, Wales, and Northern Ireland.",
          "RTÉ radio is the equivalent public broadcast in the Republic of Ireland.",
          "The shipping forecast and inshore waters forecast matter on every coast from Cornwall to Donegal.",
          "Write down times, places, and instructions. Do not rely on memory after a broken night.",
        ],
      },
      {
        heading: "Zero-tech physical comms",
        bullets: [
          "Primary rally point: close, known, and usable tonight. Secondary rally point: used if the first is unsafe. Out-of-area rally point: used if the town itself is unsafe.",
          "A dead-drop can be a sealed tube or tin at a fixed landmark, checked at an agreed hour. Do not leave medicines or the only map in it.",
          "Chalk or charcoal marks on a door or trail should be simple and agreed: a date, a direction, and whether the household has moved. Do not invent a code nobody else knows.",
          "A community noticeboard, shop door, or church porch becomes the local news channel when phones fail.",
          "Check-in cards under a door tell a neighbour you are safe, or that you have gone to the rally point.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "A mark that advertises food, medicine, or an empty house can attract theft. Share operational detail with people you trust, not with the whole street.",
          },
        ],
      },
    ],
  },
];
