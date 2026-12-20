export type ConditionId = "normal" | "winter" | "heat";

export interface HouseholdInput {
  adults: number;
  children: number;
  days: number;
  condition: ConditionId;
}

export interface StockInput {
  adults: number;
  children: number;
  condition: ConditionId;
  waterLitres: number;
  stapleKg: number;
  tins: number;
  oilLitres: number;
  extraKcal: number;
}

export const CONDITIONS: Record<ConditionId, { label: string; food: number; drink: number; hygiene: number }> = {
  normal: { label: "Normal / Mild UK", food: 1, drink: 1, hygiene: 1 },
  winter: { label: "Active / Cold UK Winter", food: 1.2, drink: 1.15, hygiene: 1 },
  heat: { label: "Heavy Work / Heatwave", food: 1.25, drink: 1.5, hygiene: 1.1 },
};

export const RATES = {
  adultKcal: 2200,
  childKcal: 1600,
  adultDrinkL: 3,
  childDrinkL: 1.5,
  adultHygieneL: 2,
  childHygieneL: 1,
  stapleKcalPerKg: 3600,
  tinKcal: 350,
  oilKcalPerLitre: 8000,
  stretchShare: 0.75,
  stapleShare: 0.7,
  tinShare: 0.2,
  oilShare: 0.1,
} as const;

export function clampCount(value: number, max = 30) {
  if (!Number.isFinite(value)) return 0;
  return Math.min(max, Math.max(0, Math.round(value)));
}

export function clampDays(value: number) {
  if (!Number.isFinite(value)) return 1;
  return Math.min(365, Math.max(1, Math.round(value)));
}

export function clampAmount(value: number, max = 100000) {
  if (!Number.isFinite(value)) return 0;
  return Math.min(max, Math.max(0, value));
}

export function isConditionId(value: string): value is ConditionId {
  return value === "normal" || value === "winter" || value === "heat";
}

function conditionOf(value: ConditionId) {
  return CONDITIONS[value] ?? CONDITIONS.normal;
}

export function planSupplies(input: HouseholdInput) {
  const adults = clampCount(input.adults);
  const children = clampCount(input.children);
  const days = clampDays(input.days);
  const condition = conditionOf(input.condition);
  const adultDrink = RATES.adultDrinkL * condition.drink;
  const childDrink = RATES.childDrinkL * condition.drink;
  const adultHygiene = RATES.adultHygieneL * condition.hygiene;
  const childHygiene = RATES.childHygieneL * condition.hygiene;
  const adultKcal = RATES.adultKcal * condition.food;
  const childKcal = RATES.childKcal * condition.food;
  const drinkingLitresPerDay = adults * adultDrink + children * childDrink;
  const hygieneLitresPerDay = adults * adultHygiene + children * childHygiene;
  const waterLitresPerDay = drinkingLitresPerDay + hygieneLitresPerDay;
  const kcalPerDay = adults * adultKcal + children * childKcal;
  const drinkingLitres = drinkingLitresPerDay * days;
  const hygieneLitres = hygieneLitresPerDay * days;
  const waterLitres = waterLitresPerDay * days;
  const totalKcal = kcalPerDay * days;
  const stapleKcal = totalKcal * RATES.stapleShare;
  const tinKcal = totalKcal * RATES.tinShare;
  const oilKcal = totalKcal * RATES.oilShare;
  return {
    adults,
    children,
    days,
    condition: input.condition in CONDITIONS ? input.condition : "normal",
    conditionLabel: condition.label,
    adultDrink,
    childDrink,
    adultHygiene,
    childHygiene,
    adultKcal,
    childKcal,
    drinkingLitresPerDay,
    hygieneLitresPerDay,
    waterLitresPerDay,
    kcalPerDay,
    drinkingLitres,
    hygieneLitres,
    waterLitres,
    totalKcal,
    stapleKcal,
    tinKcal,
    oilKcal,
    stapleKg: stapleKcal / RATES.stapleKcalPerKg,
    tins: tinKcal / RATES.tinKcal,
    oilLitres: oilKcal / RATES.oilKcalPerLitre,
    bottles5: waterLitres === 0 ? 0 : Math.ceil(waterLitres / 5),
    jerrycans20: waterLitres === 0 ? 0 : Math.ceil(waterLitres / 20),
    people: adults + children,
  };
}

export function stockKcal(stock: Pick<StockInput, "stapleKg" | "tins" | "oilLitres" | "extraKcal">) {
  return (
    clampAmount(stock.stapleKg) * RATES.stapleKcalPerKg +
    clampAmount(stock.tins) * RATES.tinKcal +
    clampAmount(stock.oilLitres) * RATES.oilKcalPerLitre +
    clampAmount(stock.extraKcal)
  );
}

export function checkStock(input: StockInput) {
  const plan = planSupplies({ adults: input.adults, children: input.children, days: 1, condition: input.condition });
  const waterLitres = clampAmount(input.waterLitres);
  const foodKcal = stockKcal(input);
  const waterDays = plan.waterLitresPerDay > 0 ? waterLitres / plan.waterLitresPerDay : 0;
  const foodDays = plan.kcalPerDay > 0 ? foodKcal / plan.kcalPerDay : 0;
  const stretchKcalPerDay = plan.kcalPerDay * RATES.stretchShare;
  const stretchDays = stretchKcalPerDay > 0 ? foodKcal / stretchKcalPerDay : 0;
  let bottleneck: "none" | "empty" | "water" | "food" | "both" = "none";
  if (plan.people === 0) bottleneck = "none";
  else if (waterLitres <= 0 && foodKcal <= 0) bottleneck = "empty";
  else if (waterDays < foodDays) bottleneck = "water";
  else if (foodDays < waterDays) bottleneck = "food";
  else bottleneck = "both";
  const limitingDays = plan.people === 0 ? 0 : Math.min(waterDays, foodDays);
  const spreadAdultKcal = limitingDays > 0 && plan.adults + plan.children > 0
    ? (foodKcal / limitingDays) * (plan.adultKcal / Math.max(plan.kcalPerDay, 1))
    : 0;
  const spreadChildKcal = limitingDays > 0 && plan.children > 0
    ? (foodKcal / limitingDays) * (plan.childKcal / Math.max(plan.kcalPerDay, 1))
    : 0;
  return {
    plan,
    waterLitres,
    foodKcal,
    waterDays,
    foodDays,
    stretchDays,
    stretchKcalPerDay,
    bottleneck,
    limitingDays,
    stretchAdultKcal: plan.adultKcal * RATES.stretchShare,
    stretchChildKcal: plan.childKcal * RATES.stretchShare,
    spreadAdultKcal,
    spreadChildKcal,
    stapleKg: clampAmount(input.stapleKg),
    tins: clampAmount(input.tins),
    oilLitres: clampAmount(input.oilLitres),
    extraKcal: clampAmount(input.extraKcal),
  };
}

export function formatNumber(value: number, digits = 1) {
  return value.toLocaleString("en-GB", { maximumFractionDigits: digits, minimumFractionDigits: 0 });
}
