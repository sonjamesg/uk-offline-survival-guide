export type RemedyMethod =
  | "infusion"
  | "decoction"
  | "poultice"
  | "compress"
  | "salve"
  | "tincture"
  | "oxymel"
  | "steam";

export type AilmentId =
  | "cough-throat"
  | "cuts-stings"
  | "stomach"
  | "pain-fever"
  | "sleep-anxiety"
  | "skin"
  | "immune";

export interface RemedyMethodGuide {
  id: RemedyMethod;
  title: string;
  ratio: string;
  steps: string[];
}

export interface RemedyEntry {
  id: string;
  name: string;
  plantIds: string[];
  ailments: AilmentId[];
  method: RemedyMethod;
  preparation: string;
  dose: string;
  cautions: string;
  contraindications: string;
  redFlags: string;
}

export const ailmentLabel: Record<AilmentId, string> = {
  "cough-throat": "Coughs and sore throats",
  "cuts-stings": "Minor cuts, stings and burns",
  stomach: "Upset stomach and diarrhoea",
  "pain-fever": "Headache, fever and pain",
  "sleep-anxiety": "Sleep and anxiety",
  skin: "Skin rashes and bites",
  immune: "Immune support",
};

export const remedyMethods: RemedyMethodGuide[] = [
  {
    id: "infusion",
    title: "Infusion (tea)",
    ratio: "1 to 2 teaspoons of dried herb, or 2 to 3 teaspoons of fresh herb, per 250 ml just-boiled water. Steep 5 to 10 minutes.",
    steps: [
      "Use clean plant material and boiled water.",
      "Cover while steeping so the volatile oils stay in the cup.",
      "Strain. Drink warm. A usual adult amount is up to 3 cups a day unless a remedy says less.",
    ],
  },
  {
    id: "decoction",
    title: "Decoction (roots and bark)",
    ratio: "1 tablespoon of chopped root or bark per 500 ml water. Simmer 15 to 20 minutes, then strain.",
    steps: [
      "Use a covered pan so the liquid does not boil away.",
      "Cool before drinking.",
      "Make a fresh batch daily. Do not keep a root decoction for days in a warm room.",
    ],
  },
  {
    id: "poultice",
    title: "Poultice",
    ratio: "A handful of clean, bruised leaf, warm or cool as the remedy says, held on the skin with a clean cloth.",
    steps: [
      "Wash the plant and the skin.",
      "Bruise the leaf to release the juice.",
      "Change the poultice when it dries. Stop if the skin reddens or blisters.",
    ],
  },
  {
    id: "compress",
    title: "Compress",
    ratio: "A cloth soaked in a cooled infusion or decoction, wrung out, and laid on the skin.",
    steps: [
      "Use a clean cloth.",
      "Refresh the cloth as it warms or dries.",
      "Do not use a compress on broken skin unless the liquid was made with boiled water and the wound is minor.",
    ],
  },
  {
    id: "salve",
    title: "Salve or balm",
    ratio: "1 part beeswax to 4 parts infused oil by weight. Melt gently, pour into a clean tin, and let it set.",
    steps: [
      "Infuse dried herb in oil in a warm place for one to two weeks, or warm it gently for a few hours. Do not fry it.",
      "Strain, then melt in the beeswax.",
      "Use on unbroken or minor irritated skin. Do not put a salve in a deep wound.",
    ],
  },
  {
    id: "tincture",
    title: "Tincture",
    ratio: "Traditional folk ratio: about 1 part dried herb to 5 parts vodka or other 40 percent spirit, by weight to volume. Leave 2 to 4 weeks, shaking daily, then strain.",
    steps: [
      "Use a clean jar and fully cover the herb.",
      "Label the jar with the plant and the date.",
      "A typical adult amount is a few drops to 1 ml in water, and only for a remedy that names a tincture. Alcohol tinctures are not for children or pregnancy.",
    ],
  },
  {
    id: "oxymel",
    title: "Honey-garlic oxymel",
    ratio: "Roughly 1 part crushed garlic or herb to 2 parts honey and 2 parts cider vinegar, by volume. Leave 1 to 2 weeks, then strain.",
    steps: [
      "Use a clean jar. Stir or shake daily.",
      "Keep it cool.",
      "A usual adult amount is 1 teaspoon, up to 3 times a day. Honey is not for babies under 1 year.",
    ],
  },
  {
    id: "steam",
    title: "Steam inhalation",
    ratio: "A bowl of hot water with a handful of aromatic leaf, or 1 teaspoon of dried herb.",
    steps: [
      "Keep the face far enough away to avoid scalds.",
      "Drape a towel loosely. Do not seal a child under a towel.",
      "Stop if breathing worsens. Steam is not a treatment for asthma or choking.",
    ],
  },
];

export const remedies: RemedyEntry[] = [
  {
    id: "thyme-cough-tea",
    name: "Wild thyme cough tea",
    plantIds: ["wild-thyme"],
    ailments: ["cough-throat"],
    method: "infusion",
    preparation: "Infuse wild thyme leaves and flowers as a standard tea.",
    dose: "One cup, up to 3 times a day for an adult.",
    cautions: "Thyme oil is much stronger than the tea and is not for home dosing.",
    contraindications: "Avoid medicinal doses in pregnancy. Not for infants.",
    redFlags: "Breathing difficulty, blue lips, chest pain, or a cough with blood needs urgent care.",
  },
  {
    id: "marshmallow-throat",
    name: "Marshmallow root drink",
    plantIds: ["marshmallow"],
    ailments: ["cough-throat", "stomach"],
    method: "infusion",
    preparation: "Steep chopped marshmallow root in cool or warm water for several hours, then strain.",
    dose: "Small cups through the day.",
    cautions: "The mucilage can slow absorption of medicines. Leave a gap of a couple of hours.",
    contraindications: "Check with a clinician if the person takes regular tablets.",
    redFlags: "A sore throat with drooling, muffled voice, or difficulty breathing is an emergency.",
  },
  {
    id: "honey-garlic-oxymel",
    name: "Honey and garlic oxymel",
    plantIds: ["wild-garlic"],
    ailments: ["cough-throat", "immune"],
    method: "oxymel",
    preparation: "Make the oxymel with crushed wild garlic or ordinary garlic, honey, and vinegar.",
    dose: "1 teaspoon up to 3 times a day for an adult.",
    cautions: "Garlic can upset the stomach. Honey is unsafe for babies under 1 year.",
    contraindications: "Not for infants. Caution if the person takes blood-thinning medicine.",
    redFlags: "High fever, stiff neck, or a rash that does not fade under a glass needs emergency care.",
  },
  {
    id: "thyme-steam",
    name: "Thyme steam inhalation",
    plantIds: ["wild-thyme", "water-mint"],
    ailments: ["cough-throat"],
    method: "steam",
    preparation: "Add thyme or mint leaf to a bowl of hot water and breathe the steam from a safe distance.",
    dose: "A few minutes, once or twice a day.",
    cautions: "Scalds are the main risk. Keep children back.",
    contraindications: "Not for a child who cannot sit safely. Not for asthma attacks.",
    redFlags: "Wheeze, blue lips, or exhaustion with breathing needs 999.",
  },
  {
    id: "plantain-poultice",
    name: "Plantain leaf poultice",
    plantIds: ["ribwort-plantain", "greater-plantain"],
    ailments: ["cuts-stings", "skin"],
    method: "poultice",
    preparation: "Wash and bruise a plantain leaf and hold it on a clean minor sting or graze.",
    dose: "Change when dry, for a few hours only.",
    cautions: "Clean the wound with clean water first.",
    contraindications: "Do not use on a deep, dirty, or animal-bite wound as the only treatment.",
    redFlags: "Spreading redness, fever, or a bite from an adder needs proper care.",
  },
  {
    id: "yarrow-compress",
    name: "Yarrow compress",
    plantIds: ["yarrow"],
    ailments: ["cuts-stings"],
    method: "compress",
    preparation: "Make a yarrow infusion, cool it, and use it on a clean cloth over a minor closed graze.",
    dose: "Refresh the cloth for up to 20 minutes.",
    cautions: "Yarrow can irritate sensitive skin.",
    contraindications: "Avoid in pregnancy. Stop if a rash appears.",
    redFlags: "Bleeding that does not stop with firm pressure is an emergency.",
  },
  {
    id: "chickweed-salve",
    name: "Chickweed salve",
    plantIds: ["chickweed"],
    ailments: ["skin", "cuts-stings"],
    method: "salve",
    preparation: "Infuse dried chickweed in oil, then make a salve with beeswax at 1 part wax to 4 parts oil.",
    dose: "A thin smear on itchy, unbroken skin.",
    cautions: "Patch-test a small area first.",
    contraindications: "Do not use on weeping infected skin.",
    redFlags: "A rash with fever, swelling of the face, or blistering needs medical help.",
  },
  {
    id: "mint-stomach-tea",
    name: "Water mint or lemon balm tea",
    plantIds: ["water-mint", "lemon-balm"],
    ailments: ["stomach"],
    method: "infusion",
    preparation: "Infuse mint or lemon balm leaves as a standard tea.",
    dose: "One cup after a light meal, up to 3 cups a day.",
    cautions: "Peppermint can worsen reflux in some people.",
    contraindications: "Strong mint is not for infants.",
    redFlags: "Diarrhoea with blood, severe pain, or signs of dehydration needs urgent care. Use oral rehydration, not tea alone.",
  },
  {
    id: "meadowsweet-tea",
    name: "Meadowsweet tea",
    plantIds: ["meadowsweet"],
    ailments: ["stomach", "pain-fever"],
    method: "infusion",
    preparation: "Infuse meadowsweet flowers as a weak tea.",
    dose: "One cup, up to 2 or 3 times a day for an adult.",
    cautions: "Meadowsweet contains salicylates, related to aspirin.",
    contraindications: "Avoid if allergic to aspirin, in children, and in pregnancy.",
    redFlags: "Severe abdominal pain or black stools needs urgent care.",
  },
  {
    id: "feverfew-caution",
    name: "Feverfew, with strict limits",
    plantIds: ["feverfew"],
    ailments: ["pain-fever"],
    method: "infusion",
    preparation: "A weak feverfew tea is a traditional headache remedy. It is bitter and easy to overdo.",
    dose: "No more than one weak cup, and only for an adult who has used it before without trouble.",
    cautions: "Can cause mouth ulcers and rebound headache.",
    contraindications: "Not in pregnancy, not for children, and not with blood-thinning medicine.",
    redFlags: "A sudden worst-ever headache, weakness, or a stiff neck is an emergency, not a herb problem.",
  },
  {
    id: "willow-bark-note",
    name: "Willow and fever comfort",
    plantIds: ["meadowsweet"],
    ailments: ["pain-fever"],
    method: "decoction",
    preparation: "If willow bark is used, make a weak decoction. Prefer paracetamol or ibuprofen if you still have them.",
    dose: "Small amounts only, for an adult.",
    cautions: "Willow bark is a salicylate source.",
    contraindications: "Not for children, pregnancy, aspirin allergy, or stomach ulcers.",
    redFlags: "Fever with confusion, a non-blanching rash, or a stiff neck needs emergency care.",
  },
  {
    id: "lemon-balm-sleep",
    name: "Lemon balm evening tea",
    plantIds: ["lemon-balm", "chamomile"],
    ailments: ["sleep-anxiety"],
    method: "infusion",
    preparation: "Infuse lemon balm or chamomile flowers as a standard tea.",
    dose: "One cup in the evening.",
    cautions: "A tea can support a routine. It does not treat severe insomnia or panic on its own.",
    contraindications: "Chamomile can affect people allergic to daisy-family plants.",
    redFlags: "Suicidal thoughts, psychosis, or panic with chest pain needs emergency help.",
  },
  {
    id: "valerian-sleep",
    name: "Valerian root tea",
    plantIds: ["valerian"],
    ailments: ["sleep-anxiety"],
    method: "decoction",
    preparation: "Simmer a small amount of dried valerian root, then strain.",
    dose: "One small cup in the evening for an adult.",
    cautions: "Causes drowsiness. The smell is strong.",
    contraindications: "Not with alcohol or sedatives. Avoid in pregnancy. Not for children.",
    redFlags: "Do not use valerian to manage a mental-health crisis.",
  },
  {
    id: "elderflower-tea",
    name: "Elderflower tea",
    plantIds: ["elder"],
    ailments: ["cough-throat", "immune"],
    method: "infusion",
    preparation: "Infuse fully open elderflowers. Do not use leaves, bark, or unripe berries.",
    dose: "One cup, up to 3 times a day.",
    cautions: "Elder leaves and stems are toxic.",
    contraindications: "Use only the flowers or cooked ripe berries from a correctly identified elder.",
    redFlags: "A cold that becomes breathlessness or confusion needs medical care.",
  },
  {
    id: "nettle-mineral-tea",
    name: "Nettle mineral tea",
    plantIds: ["stinging-nettle"],
    ailments: ["immune"],
    method: "infusion",
    preparation: "Dry or cook nettles to disable the sting, then infuse as a tea.",
    dose: "One cup, up to 3 times a day.",
    cautions: "Fresh nettles sting. Wear gloves.",
    contraindications: "Caution with water tablets and in pregnancy unless a clinician agrees.",
    redFlags: "Nettle tea does not treat infection, anaemia symptoms, or collapse.",
  },
  {
    id: "selfheal-skin",
    name: "Selfheal wash",
    plantIds: ["selfheal"],
    ailments: ["skin", "cuts-stings"],
    method: "compress",
    preparation: "Make a selfheal infusion, cool it, and use it as a wash on minor irritated skin.",
    dose: "Wash once or twice a day.",
    cautions: "Use boiled water, cooled.",
    contraindications: "Not for deep wounds.",
    redFlags: "Spreading infection needs proper wound care.",
  },
  {
    id: "lavender-note-bog-myrtle",
    name: "Bog myrtle insect deterrent",
    plantIds: ["bog-myrtle"],
    ailments: ["skin"],
    method: "infusion",
    preparation: "Crush bog myrtle leaves and rub a little on clothing, or hang sprigs in a room. This is a scent deterrent, not a bite treatment.",
    dose: "External scent only.",
    cautions: "Do not drink large amounts.",
    contraindications: "Avoid in pregnancy.",
    redFlags: "A tick bite with a spreading rash or fever needs medical advice.",
  },
];

export function findRemedy(id: string) {
  return remedies.find((item) => item.id === id);
}
