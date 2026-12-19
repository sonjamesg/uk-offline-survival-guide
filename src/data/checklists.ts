export interface ChecklistItem {
  id: string;
  label: string;
  category: string;
  essential: boolean;
}

export interface ChecklistDef {
  id: string;
  title: string;
  summary: string;
  items: ChecklistItem[];
}

function items(
  prefix: string,
  rows: Array<[string, string, boolean?]>,
): ChecklistItem[] {
  return rows.map(([category, label, essential], index) => ({
    id: `${prefix}-${index + 1}`,
    category,
    label,
    essential: essential !== false,
  }));
}

export const checklists: ChecklistDef[] = [
  {
    id: "bug-out-bag",
    title: "72-Hour Bug-Out Bag",
    summary: "A grab-and-go kit for three days away from home.",
    items: items("bob", [
      ["Water", "3 litres of water per person, or a filter plus containers"],
      ["Water", "Unscented bleach or purification tablets"],
      ["Water", "Metal cup or bottle that can boil water"],
      ["Food", "3 days of ready-to-eat food"],
      ["Food", "Can opener and spoon"],
      ["Shelter", "Emergency blanket or bivy"],
      ["Shelter", "Tarp or poncho and cordage"],
      ["Shelter", "Warm hat and spare socks"],
      ["Shelter", "Rain layer"],
      ["Fire", "Lighter and ferro rod"],
      ["Fire", "Tinder in a waterproof bag"],
      ["Light", "Headlamp and spare batteries"],
      ["Tools", "Fixed-blade or sturdy folding knife"],
      ["Tools", "Multitool"],
      ["Tools", "Duct tape wrapped on a card"],
      ["Medical", "Personal medicines for 7 days"],
      ["Medical", "Trauma dressing and tourniquet if trained"],
      ["Medical", "Blister care and pain relief"],
      ["Navigation", "OS map of the area and compass"],
      ["Navigation", "Whistle"],
      ["Comms", "Power bank and charging cable"],
      ["Comms", "Battery or wind-up radio that can receive BBC Radio 4 / FM"],
      ["Comms", "Written 999, 111, and emergency contact numbers"],
      ["Documents", "Copies of ID, contacts, and medical list"],
      ["Documents", "Cash in small notes"],
      ["Hygiene", "Soap, toothbrush, toilet paper, waste bags"],
      ["Hygiene", "Menstrual supplies if needed", false],
      ["Special", "Spare glasses or hearing-aid batteries", false],
      ["Special", "Child or infant supplies if needed", false],
    ]),
  },
  {
    id: "get-home-bag",
    title: "Get-Home Bag",
    summary: "What you need to walk or travel home if transport stops.",
    items: items("ghb", [
      ["Movement", "Broken-in walking shoes or boots"],
      ["Movement", "Weather layer kept at work or in the vehicle"],
      ["Water", "1–2 litres of water"],
      ["Water", "Purification tablets"],
      ["Food", "High-calorie snacks for one long day"],
      ["Navigation", "Paper OS or street map of the route home"],
      ["Navigation", "Compass"],
      ["Comms", "PMR446 radio if your group uses one", false],
      ["Light", "Small torch or headlamp"],
      ["Tools", "Knife or multitool"],
      ["Tools", "Work gloves"],
      ["Medical", "Personal medicines and blister kit"],
      ["Comms", "Charged power bank"],
      ["Comms", "Emergency contact card"],
      ["Shelter", "Emergency blanket"],
      ["Cash", "Cash and a backup payment card"],
      ["Documents", "Home address and rally point written down"],
    ]),
  },
  {
    id: "home-stockpile",
    title: "Home Grid-Down Stockpile",
    summary: "Household stores for a two-week outage, with notes for longer.",
    items: items("home", [
      ["Water", "4 litres per person per day for at least 3 days, preferably 14"],
      ["Water", "Water containers, and a plan for the loft tank or combi boiler"],
      ["Water", "Unscented bleach for disinfection"],
      ["Food", "Two weeks of shelf-stable food"],
      ["Food", "Manual can opener"],
      ["Food", "Camp stove and fuel stored safely outdoors-capable", false],
      ["Food", "Cool box and ice plan for medicines"],
      ["Power", "Torches, lanterns, and spare batteries"],
      ["Power", "Battery or wind-up radio"],
      ["Power", "Power banks"],
      ["Power", "Generator only if you can run it outdoors", false],
      ["Heat", "Blankets, sleeping bags, and hats"],
      ["Heat", "Safe heating plan that does not use indoor charcoal"],
      ["Sanitation", "Bucket toilet, liners, and sawdust or bags"],
      ["Sanitation", "Soap, bleach, and rubbish bags"],
      ["Medical", "First-aid kit and 14 days of prescriptions"],
      ["Medical", "Oral rehydration salts"],
      ["Documents", "Paper copies of ID, insurance, and contacts"],
      ["Documents", "Cash"],
      ["Tools", "Wrench to turn off utilities if you know how"],
      ["Tools", "Fire extinguisher"],
      ["Tools", "Duct tape, plastic sheet, and cord"],
      ["Comms", "Written family communication plan"],
      ["Special", "Pet food and supplies", false],
      ["Special", "Infant formula and nappies if needed", false],
    ]),
  },
  {
    id: "first-aid-kit",
    title: "Field First-Aid Kit",
    summary: "A practical kit for trauma, wounds, and common field illness.",
    items: items("fak", [
      ["Trauma", "Tourniquet, commercial if possible"],
      ["Trauma", "Pressure dressing or Israeli-style bandage"],
      ["Trauma", "Compressed gauze for packing"],
      ["Trauma", "Chest seal or occlusive dressing"],
      ["Trauma", "Nitrile gloves"],
      ["Trauma", "Trauma shears"],
      ["Wounds", "Assorted plasters and sterile gauze"],
      ["Wounds", "Wound-closure strips"],
      ["Wounds", "Irrigation syringe or clean bottle"],
      ["Wounds", "Antiseptic wipes or povidone-iodine"],
      ["Wounds", "Medical tape and elastic bandage"],
      ["Bones", "SAM splint or equivalent"],
      ["Bones", "Triangular bandage"],
      ["Medicine", "Pain and fever medicine you tolerate"],
      ["Medicine", "Antihistamine"],
      ["Medicine", "Oral rehydration salts"],
      ["Medicine", "Personal prescriptions and a written dose list"],
      ["Medicine", "Spare insulin, inhalers, or other cannot-miss medicines if prescribed", false],
      ["Medicine", "Adrenaline auto-injector if prescribed", false],
      ["Medicine", "Cool bag or insulin wallet if insulin is needed", false],
      ["Other", "Tweezers and tick remover"],
      ["Other", "Thermometer"],
      ["Other", "Emergency blanket"],
      ["Other", "Written allergy and medical list"],
      ["Other", "CPR face shield"],
    ]),
  },
];
