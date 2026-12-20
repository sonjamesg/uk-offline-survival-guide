export interface RationInput {
  adults: number;
  children: number;
  days: number;
}

export interface StapleLine {
  name: string;
  kg: number;
  note: string;
}

export interface RationResult {
  peopleEquivalent: number;
  dailyKcal: number;
  totalKcal: number;
  drinkingLitres: number;
  sanitationLitres: number;
  staples: StapleLine[];
}

const ADULT_KCAL = 2200;
const CHILD_KCAL = 1600;
const ADULT_DRINK = 3;
const CHILD_DRINK = 2;
const SANITATION_PER_PERSON = 5;

export function clampDays(days: number) {
  if (!Number.isFinite(days)) return 7;
  return Math.min(365, Math.max(7, Math.round(days)));
}

export function planRation(input: RationInput): RationResult {
  const adults = Math.max(0, input.adults);
  const children = Math.max(0, input.children);
  const days = clampDays(input.days);
  const dailyKcal = adults * ADULT_KCAL + children * CHILD_KCAL;
  const adultDays = adults * days;
  const childDays = children * days;
  const stapleDays = adultDays + childDays * 0.75;
  return {
    peopleEquivalent: adults + children * 0.75,
    dailyKcal,
    totalKcal: dailyKcal * days,
    drinkingLitres: Math.round((adults * ADULT_DRINK + children * CHILD_DRINK) * days * 10) / 10,
    sanitationLitres: Math.round((adults + children) * SANITATION_PER_PERSON * days * 10) / 10,
    staples: [
      { name: "Rice or pasta", kg: roundKg(stapleDays * 0.4), note: "About 400 g per adult-day, dry weight" },
      { name: "Oats", kg: roundKg(stapleDays * 0.08), note: "Porridge and baking" },
      { name: "Dried beans or lentils", kg: roundKg(stapleDays * 0.08), note: "Protein; needs cooking water and fuel" },
      { name: "Cooking oil", kg: roundKg(stapleDays * 0.03), note: "Calories that do not need much fuel" },
      { name: "Salt", kg: roundKg(stapleDays * 0.01), note: "Food and preservation" },
      { name: "Sugar", kg: roundKg(stapleDays * 0.02), note: "Calories and morale; not a substitute for meals" },
    ],
  };
}

export function daysFromStock(stock: {
  riceKg: number;
  oatsKg: number;
  beansKg: number;
  oilKg: number;
  saltKg: number;
  sugarKg: number;
  waterLitres: number;
  adults: number;
  children: number;
}) {
  const plan = planRation({ adults: stock.adults, children: stock.children, days: 7 });
  const perDay = planRation({ adults: stock.adults, children: stock.children, days: 7 });
  const daily = {
    rice: perDay.staples[0].kg / 7,
    oats: perDay.staples[1].kg / 7,
    beans: perDay.staples[2].kg / 7,
    oil: perDay.staples[3].kg / 7,
    salt: perDay.staples[4].kg / 7,
    sugar: perDay.staples[5].kg / 7,
    water: (perDay.drinkingLitres + perDay.sanitationLitres) / 7,
  };
  const limits = [
    daily.rice > 0 ? stock.riceKg / daily.rice : Infinity,
    daily.oats > 0 ? stock.oatsKg / daily.oats : Infinity,
    daily.beans > 0 ? stock.beansKg / daily.beans : Infinity,
    daily.oil > 0 ? stock.oilKg / daily.oil : Infinity,
    daily.salt > 0 ? stock.saltKg / daily.salt : Infinity,
    daily.sugar > 0 ? stock.sugarKg / daily.sugar : Infinity,
    daily.water > 0 ? stock.waterLitres / daily.water : Infinity,
  ].filter((value) => Number.isFinite(value));
  const days = limits.length ? Math.min(...limits) : 0;
  return {
    days: Math.max(0, Math.floor(days * 10) / 10),
    limiting: limitingName(stock, daily),
    dailyKcal: plan.dailyKcal,
  };
}

function limitingName(
  stock: { riceKg: number; oatsKg: number; beansKg: number; oilKg: number; saltKg: number; sugarKg: number; waterLitres: number },
  daily: { rice: number; oats: number; beans: number; oil: number; salt: number; sugar: number; water: number },
) {
  const rows = [
    ["rice or pasta", daily.rice > 0 ? stock.riceKg / daily.rice : Infinity],
    ["oats", daily.oats > 0 ? stock.oatsKg / daily.oats : Infinity],
    ["beans or lentils", daily.beans > 0 ? stock.beansKg / daily.beans : Infinity],
    ["oil", daily.oil > 0 ? stock.oilKg / daily.oil : Infinity],
    ["salt", daily.salt > 0 ? stock.saltKg / daily.salt : Infinity],
    ["sugar", daily.sugar > 0 ? stock.sugarKg / daily.sugar : Infinity],
    ["water", daily.water > 0 ? stock.waterLitres / daily.water : Infinity],
  ] as const;
  return rows.reduce((best, row) => (row[1] < best[1] ? row : best))[0];
}

function roundKg(value: number) {
  return Math.round(value * 10) / 10;
}
