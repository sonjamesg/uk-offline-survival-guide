export type StorageCategory =
  | "grains"
  | "pulses"
  | "sweeteners"
  | "fats"
  | "tins"
  | "baking"
  | "supplements";

export interface StorageFood {
  id: string;
  name: string;
  category: StorageCategory;
  shelfLife: string;
  caloriesPerKg: string;
  storage: string;
  notes: string;
}

export const storageCategoryLabel: Record<StorageCategory, string> = {
  grains: "Grains & pasta",
  pulses: "Pulses",
  sweeteners: "Salt, sugar & honey",
  fats: "Fats & milk powders",
  tins: "Tins",
  baking: "Baking",
  supplements: "Vitamins & electrolytes",
};

export const storageFoods: StorageFood[] = [
  {
    id: "white-rice",
    name: "White rice",
    category: "grains",
    shelfLife: "25–30 years",
    caloriesPerKg: "about 3,600",
    storage: "Dry, cool, dark. Mylar bag, oxygen absorber, then a lidded food-grade bucket.",
    notes: "White rice keeps because the oily bran has been removed. Brown rice goes rancid in months, often 6–12, because those oils oxidise. Do not treat brown rice as a 25-year store.",
  },
  {
    id: "rolled-oats",
    name: "Rolled oats",
    category: "grains",
    shelfLife: "20–30 years if packed dry",
    caloriesPerKg: "about 3,800",
    storage: "Same Mylar and bucket method as rice, if the oats are dry and plain.",
    notes: "Oats contain some oil, so quality slowly falls, but dry rolled oats store far better than brown rice. Keep them dry. Instant flavoured sachets follow the pack date.",
  },
  {
    id: "dried-beans",
    name: "Dried beans",
    category: "pulses",
    shelfLife: "10–30 years",
    caloriesPerKg: "about 3,400",
    storage: "Dry Mylar with an oxygen absorber, inside a bucket.",
    notes: "Old beans stay edible but take longer to cook and need more fuel. Never eat dried kidney beans raw or undercooked.",
  },
  {
    id: "lentils",
    name: "Lentils",
    category: "pulses",
    shelfLife: "10–30 years",
    caloriesPerKg: "about 3,500",
    storage: "Dry Mylar with an oxygen absorber, inside a bucket.",
    notes: "Red split lentils cook fastest and are the best pulse when fuel is short. Whole lentils keep well but need a longer boil.",
  },
  {
    id: "split-peas",
    name: "Split peas",
    category: "pulses",
    shelfLife: "10–30 years",
    caloriesPerKg: "about 3,400",
    storage: "Dry Mylar with an oxygen absorber, inside a bucket.",
    notes: "Cook faster than whole dried peas. Useful for soup when you have a small stove.",
  },
  {
    id: "wheat-berries",
    name: "Wheat berries",
    category: "grains",
    shelfLife: "25–30 years",
    caloriesPerKg: "about 3,400",
    storage: "Dry whole grain in Mylar with an oxygen absorber.",
    notes: "Whole berries keep far longer than flour. You need a mill, or a long soak and boil, to eat them easily.",
  },
  {
    id: "pasta",
    name: "Dried pasta",
    category: "grains",
    shelfLife: "20–30 years if dry",
    caloriesPerKg: "about 3,700",
    storage: "Keep dry. Mylar helps against moisture and insects.",
    notes: "Plain dried pasta stores well. Fresh or egg pasta with higher moisture does not belong in long-term Mylar storage.",
  },
  {
    id: "white-sugar",
    name: "White sugar",
    category: "sweeteners",
    shelfLife: "Indefinite if dry",
    caloriesPerKg: "about 4,000",
    storage: "Airtight and dry. A bucket keeps out moisture and rodents.",
    notes: "Do not use an oxygen absorber with sugar. The sugar sets into a hard brick. Moisture is the real enemy.",
  },
  {
    id: "honey",
    name: "Pure honey",
    category: "sweeteners",
    shelfLife: "Indefinite if sealed",
    caloriesPerKg: "about 3,000",
    storage: "Sealed jar, cool and dark. Wipe the rim so the lid seals.",
    notes: "Honey can crystallise. Warm the jar gently in water to soften it. Do not add water to stored honey.",
  },
  {
    id: "salt",
    name: "Non-iodised salt",
    category: "sweeteners",
    shelfLife: "Indefinite if dry",
    caloriesPerKg: "0",
    storage: "Dry container. Keep a separate cooking and preserving stock.",
    notes: "Salt is for food, preserving fish, and oral rehydration recipes, not for calories. Do not use an oxygen absorber with salt; it can cake hard. Iodised salt is fine to eat, but plain salt is the usual preserving choice.",
  },
  {
    id: "powdered-milk",
    name: "Powdered milk",
    category: "fats",
    shelfLife: "Skim: up to 10–20 years cool; whole milk powder often 2–5 years",
    caloriesPerKg: "skim about 3,600; whole about 5,000",
    storage: "Unopened cool and dry. After opening, use promptly or repack dry.",
    notes: "Fat in whole milk powder goes rancid sooner. Skim milk powder is the better long store. Once mixed, treat it as fresh milk.",
  },
  {
    id: "powdered-egg",
    name: "Powdered egg",
    category: "fats",
    shelfLife: "Often 5–10 years if dry and sealed",
    caloriesPerKg: "about 5,900",
    storage: "Cool, dry, sealed. Follow the pack if it gives a shorter date.",
    notes: "Useful when fresh eggs are gone. Reconstituted egg must be cooked.",
  },
  {
    id: "ghee",
    name: "Ghee",
    category: "fats",
    shelfLife: "Often 1–2 years or more if sealed and cool",
    caloriesPerKg: "about 9,000",
    storage: "Sealed jar, cool and dark. Use a clean dry spoon.",
    notes: "Very high calories. Not a 25-year food. Discard if it smells sharp or painty.",
  },
  {
    id: "coconut-oil",
    name: "Coconut oil",
    category: "fats",
    shelfLife: "Often about 2 years sealed",
    caloriesPerKg: "about 8,900",
    storage: "Sealed, cool, dark.",
    notes: "Stable compared with many oils, but still a medium-term store. Rancid oil is waste, not food.",
  },
  {
    id: "tinned-oily-fish",
    name: "Tinned mackerel or sardines",
    category: "tins",
    shelfLife: "Best quality often 3–5 years; longer if the tin is sound",
    caloriesPerKg: "about 2,000–3,000 as packed",
    storage: "Cool, dry cupboard. Rotate stock. Discard swollen, rusty, or leaking tins.",
    notes: "Eat the oil for calories. No cooking needed. A core no-power food.",
  },
  {
    id: "corned-beef",
    name: "Corned beef",
    category: "tins",
    shelfLife: "Best quality often 3–5 years; longer if the tin is sound",
    caloriesPerKg: "about 2,200",
    storage: "Cool and dry. Check seams and ends.",
    notes: "Ready to eat. High salt, so drink water with it.",
  },
  {
    id: "tinned-tomatoes",
    name: "Tinned tomatoes",
    category: "tins",
    shelfLife: "Best quality often 2–5 years",
    caloriesPerKg: "about 200",
    storage: "Cool and dry. Acid foods can slowly attack the tin lining over many years.",
    notes: "Low calories, high usefulness in stews. Prefer sound modern tins and rotate them.",
  },
  {
    id: "tinned-beans",
    name: "Tinned beans",
    category: "tins",
    shelfLife: "Best quality often 2–5 years",
    caloriesPerKg: "about 800",
    storage: "Cool and dry. Rotate.",
    notes: "Already cooked, so they need no fuel. The liquid is food.",
  },
  {
    id: "yeast",
    name: "Dried yeast",
    category: "baking",
    shelfLife: "Often 1–2 years; longer if frozen and dry",
    caloriesPerKg: "not a staple calorie food",
    storage: "Cool and dry. A fridge or freezer extends life if power is available.",
    notes: "Test old yeast in warm water with a pinch of sugar. If it does not foam, it is dead.",
  },
  {
    id: "baking-powder",
    name: "Baking powder",
    category: "baking",
    shelfLife: "Often 6–18 months, shorter after opening",
    caloriesPerKg: "not a staple calorie food",
    storage: "Airtight and dry.",
    notes: "Test with hot water. Fresh baking powder fizzes at once. Bicarbonate of soda keeps longer if dry.",
  },
  {
    id: "multivitamins",
    name: "Multivitamins",
    category: "supplements",
    shelfLife: "Follow the pack date",
    caloriesPerKg: "negligible",
    storage: "Cool, dry, original container.",
    notes: "A restricted diet of rice and beans can miss vitamins. Store a dated supply and rotate it.",
  },
  {
    id: "ors",
    name: "ORS / electrolytes",
    category: "supplements",
    shelfLife: "Follow the pack date, often 2–3 years",
    caloriesPerKg: "small",
    storage: "Dry sachets, cool and dry.",
    notes: "Oral rehydration salts treat fluid loss from diarrhoea. The app also has a field ORS recipe if sachets run out.",
  },
];
