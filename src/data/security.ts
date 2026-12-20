import type { Article } from "./types";

export const securityGuides: Article[] = [
  {
    id: "home-security-opsec",
    kind: "guide",
    domain: "security",
    title: "Home Security, Light Discipline & Grey-Man OPSEC",
    summary:
      "Harden ordinary UK doors and windows, hide light and cooking smell, and avoid advertising that your house still has food, fuel, or medicine.",
    severity: "high",
    tags: ["security", "upvc", "door bar", "blackout", "opsec", "grey man", "perimeter", "smoke"],
    minutes: 11,
    related: ["uk-barter-community", "bug-in-bug-out", "offgrid-comms", "urban-crisis"],
    sections: [
      {
        heading: "Grey man means ordinary",
        body: [
          "In a long outage the safest house often looks like every other house: no generator roar, no feast smell at noon, no lit windows, no queue of strangers at the door. Grey-man OPSEC is the habit of not showing what you have.",
          "This is about reducing risk. It is not a licence to threaten people. If you are in immediate danger, get away and seek police or neighbours you trust.",
        ],
      },
      {
        heading: "Doors and windows",
        diagram: "door-bar",
        steps: [
          "On a wooden door, fit a strong bar across the inside, seated in brackets screwed into the frame or the wall, not just into thin trim. A broom handle is a delay, not a lock.",
          "Add hinge bolts or dog bolts so the door cannot be lifted or forced off the hinge side.",
          "On a UPVC door, the weak points are the multipoint lock, the hinges, and the panel. Keep the lock engaged, add a secondary internal bar or patio-door brace, and do not rely on the plastic handle.",
          "Wedge sliding windows and patio doors with a cut broom handle or a commercial bar in the track.",
          "Ground-floor glass can be backed with a cut timber shutter screwed into the reveal from inside. Leave one escape route that your household can open quickly from the inside.",
          "Keep tools, ladders, and wheelie bins from becoming climbing aids against the back wall.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "A house sealed against intruders can also trap people in a fire. Every sleeping room needs a way out that the people inside can open in the dark.",
          },
        ],
      },
      {
        heading: "Light, smell, and smoke",
        bullets: [
          "Blackout: curtains, blankets, or card over windows before you light a lamp. A single candle shows for a long way on a dark street.",
          "Use the lowest light that lets you work. A head torch pointed down beats a room lamp.",
          "Cook strong-smelling food early, with windows managed, or cook inside a closed room and vent only when it is safe. Bacon, frying, and wood smoke travel.",
          "Daytime chimney smoke is less obvious than night smoke, but a cold clear morning still shows a plume. If you must burn, burn dry wood in a hot stove so the smoke is thin, and do not advertise a full fuel store.",
          "Do not run a generator beside the house at night. Noise and exhaust both announce that you have fuel.",
        ],
      },
      {
        heading: "Low-tech early warning",
        bullets: [
          "Clear sightlines to the gate and the back path. Cut back a shrub that hides an approach, if it is your shrub.",
          "A gravel strip under windows makes footsteps audible.",
          "A trip line of tins or shells across a path warns the household. It is an alarm, not a weapon. Tell every resident where it is so nobody falls.",
          "Agree a night challenge: who answers the door, who stays back, and what phrase means “come in” versus “trouble”.",
          "Keep the dog indoors at night if barking would advertise the house, or use the dog as the alarm if that is already normal for the street.",
        ],
      },
      {
        heading: "What not to show",
        checklist: [
          "No food tins, fuel cans, or water butts visible from the street.",
          "No talk in public about how much you stored.",
          "No trading from the front door.",
          "Rubbish bagged so it does not show empty luxury packaging.",
          "Children briefed not to describe the store to strangers.",
        ],
      },
    ],
  },
  {
    id: "uk-barter-community",
    kind: "guide",
    domain: "security",
    title: "UK Post-Grid Barter, Trade & Mutual Aid",
    summary:
      "What holds value when cards and cash machines stop, how to trade without exposing your home, and how a street keeps people alive together.",
    severity: "high",
    tags: ["barter", "trade", "salt", "yeast", "mutual aid", "community", "opsec", "pmr446"],
    minutes: 10,
    related: ["home-security-opsec", "community-resilience", "offgrid-comms", "long-life-foods"],
    sections: [
      {
        heading: "When cards stop",
        body: [
          "If card terminals, cash machines, and online banking fail, value moves to things people can use that week: food that keeps, fire, light, medicine they already know, and skills. Paper money may still matter later. It may not matter on the first night.",
          "Trade only what you can spare after your own household’s water, heat, and medicine are covered. A heroic swap that leaves a child without paracetamol is a bad trade.",
        ],
      },
      {
        heading: "Items that hold value",
        table: {
          headers: ["Item", "Why people want it", "Trade note"],
          rows: [
            ["Salt", "Preserving food and replacing sweat", "Small bags trade more easily than a whole sack"],
            ["Yeast and baking powder", "Bread when shops are shut", "Keep yours dry; it dies in damp"],
            ["Lighters, matches, firesteel", "Cooking and heat", "A working lighter beats a lecture on friction fire"],
            ["Paracetamol and ibuprofen", "Pain and fever", "Trade sealed packets. Do not trade prescription medicine that someone depends on"],
            ["Batteries", "Torches and radios", "Match the sizes people actually use: AA and AAA first"],
            ["Sugar, tea, coffee", "Calories and morale", "Small daily comforts are high-demand"],
            ["Vegetable seed", "The next meal, not today’s", "Only useful if people can still garden"],
            ["Alcohol", "Antiseptic, barter, and morale", "Keep it out of desperate trades that strip the household"],
            ["Hooks, line, needles", "Fishing and repair", "Small, light, and hard to improvise well"],
            ["Paracord and tape", "Shelter and repair", "Useful to almost every household"],
            ["Manual skills", "Fixing, first aid, radio, growing", "A skill cannot be stolen from a shed as easily as a tin"],
          ],
        },
      },
      {
        heading: "Safe trading rules",
        steps: [
          "Trade on neutral ground, in daylight, with a buddy. Do not invite a new contact into your home or your store room.",
          "Agree the swap before you show the goods. Show only what you are trading.",
          "Do not carry the household’s whole stock. A small bag is enough.",
          "Leave if the other party brings extra people, changes the deal, or asks where you live.",
          "Tell someone at home where you went and when you will be back. Use the 3-3-3 check-in if radios are in use: channel, place, time.",
          "Never trade away prescription medicine, the last water filter, or the only means of heating if winter is still ahead.",
        ],
        callouts: [
          {
            kind: "warning",
            title: "WARNING",
            text: "A trade that reveals your address, your route home, or the size of your store is not a good trade, even if the goods look fair.",
          },
        ],
      },
      {
        heading: "A street or village mutual-aid net",
        steps: [
          "Knock on doors you already know. Start with older neighbours, families with infants, and anyone who needs regular medicine.",
          "Make a simple list: who has medical skill, who can cook for others, who has tools, who has a radio, who needs daily checks. Keep the list on paper.",
          "Agree a meeting point, a PMR446 channel, and a time. The family card can hold your household’s copy.",
          "Share labour before you share the last food: water carrying, firewood, checking the vulnerable, watching children.",
          "Set a rule for strangers and for disputes before the first argument. A rota and a written note prevent most of the later anger.",
          "Keep one person responsible for rumour control. Unchecked stories empty shops and start fights.",
        ],
      },
      {
        heading: "Ireland and the UK nations",
        body: [
          "The goods that hold value are the same. The services around them differ: NHS 111 and local councils in much of the UK, HSE and local authorities in Ireland, and different flood and weather lines. Use the region switcher for the emergency contacts, and keep the trading rules the same.",
        ],
      },
    ],
  },
];
