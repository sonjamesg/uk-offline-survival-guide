import { checkStock, planSupplies, stockKcal } from "./ration.ts";

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(message);
}

function close(actual: number, expected: number, message: string) {
  if (Math.abs(actual - expected) > 1e-9) {
    throw new Error(`${message}: expected ${expected}, got ${actual}`);
  }
}

const base = planSupplies({ adults: 2, children: 0, days: 14, condition: "normal" });
close(base.drinkingLitresPerDay, 6, "2 adults drink 6 L/day");
close(base.hygieneLitresPerDay, 4, "2 adults hygiene 4 L/day");
close(base.waterLitresPerDay, 10, "2 adults water 10 L/day");
close(base.waterLitres, 140, "2 adults 14 days water");
close(base.kcalPerDay, 4400, "2 adults kcal/day");
close(base.totalKcal, 61600, "2 adults 14 days kcal");
close(base.stapleKcal + base.tinKcal + base.oilKcal, base.totalKcal, "pantry split adds up");
close(base.stapleKg * 3600, base.stapleKcal, "staple kg matches kcal");
close(base.tins * 350, base.tinKcal, "tins match kcal");
close(base.oilLitres * 8000, base.oilKcal, "oil matches kcal");
close(base.bottles5, 28, "140 L is 28 five-litre bottles");
close(base.jerrycans20, 7, "140 L is 7 jerrycans");

const family = planSupplies({ adults: 2, children: 1, days: 14, condition: "normal" });
close(family.drinkingLitresPerDay, 7.5, "2 adults + 1 child drink 7.5 L/day");
close(family.hygieneLitresPerDay, 5, "family hygiene 5 L/day");
close(family.waterLitres, 175, "family water for 14 days");
close(family.kcalPerDay, 6000, "family kcal/day");
close(family.totalKcal, 84000, "family kcal for 14 days");

const short = planSupplies({ adults: 2, children: 0, days: 3, condition: "normal" });
close(short.days, 3, "3-day plan is not raised to 7");
close(short.waterLitres, 30, "3-day water");
close(short.totalKcal, 13200, "3-day kcal");

const winter = planSupplies({ adults: 1, children: 1, days: 7, condition: "winter" });
close(winter.adultDrink, 3.45, "winter adult drink");
close(winter.childDrink, 1.725, "winter child drink");
close(winter.adultKcal, 2640, "winter adult kcal");
close(winter.childKcal, 1920, "winter child kcal");
close(winter.waterLitresPerDay, 3.45 + 1.725 + 2 + 1, "winter daily water");
close(winter.totalKcal, (2640 + 1920) * 7, "winter total kcal");

const heat = planSupplies({ adults: 2, children: 2, days: 10, condition: "heat" });
close(heat.drinkingLitresPerDay, 2 * 4.5 + 2 * 2.25, "heat drinking");
close(heat.hygieneLitresPerDay, 2 * 2.2 + 2 * 1.1, "heat hygiene");
close(heat.kcalPerDay, 2 * 2750 + 2 * 2000, "heat kcal");
close(heat.waterLitres, heat.waterLitresPerDay * 10, "heat water total");

const emptyPeople = planSupplies({ adults: 0, children: 0, days: 14, condition: "normal" });
close(emptyPeople.waterLitres, 0, "no people means no water");
close(emptyPeople.totalKcal, 0, "no people means no food");

const clamped = planSupplies({ adults: Number.NaN, children: -2, days: 0, condition: "normal" });
close(clamped.adults, 0, "NaN adults become 0");
close(clamped.children, 0, "negative children become 0");
close(clamped.days, 1, "zero days become 1");

const stock = checkStock({
  adults: 2,
  children: 0,
  condition: "normal",
  waterLitres: 40,
  stapleKg: 5,
  tins: 10,
  oilLitres: 1,
  extraKcal: 500,
});
close(stock.foodKcal, 5 * 3600 + 10 * 350 + 1 * 8000 + 500, "stock kcal");
close(stock.waterDays, 4, "40 L / 10 L per day");
close(stock.foodDays, stock.foodKcal / 4400, "food days");
close(stock.stretchDays, stock.foodKcal / (4400 * 0.75), "stretch days");
assert(stock.bottleneck === "water", "water runs out first");
close(stock.limitingDays, 4, "limit is water days");

const foodLimit = checkStock({
  adults: 1,
  children: 0,
  condition: "normal",
  waterLitres: 100,
  stapleKg: 1,
  tins: 0,
  oilLitres: 0,
  extraKcal: 0,
});
close(foodLimit.foodDays, 3600 / 2200, "1 kg staples for one adult");
assert(foodLimit.bottleneck === "food", "food runs out first");

const zeroStock = checkStock({
  adults: 2,
  children: 0,
  condition: "normal",
  waterLitres: 0,
  stapleKg: 0,
  tins: 0,
  oilLitres: 0,
  extraKcal: 0,
});
close(zeroStock.waterDays, 0, "zero water lasts 0 days");
close(zeroStock.foodDays, 0, "zero food lasts 0 days");
assert(zeroStock.bottleneck === "empty", "empty stock");

const noPeopleStock = checkStock({
  adults: 0,
  children: 0,
  condition: "normal",
  waterLitres: 20,
  stapleKg: 2,
  tins: 0,
  oilLitres: 0,
  extraKcal: 0,
});
close(noPeopleStock.waterDays, 0, "stock with no people does not invent days");
close(stockKcal({ stapleKg: 2, tins: 4, oilLitres: 0.5, extraKcal: 100 }), 2 * 3600 + 4 * 350 + 0.5 * 8000 + 100, "stock kcal helper");

console.log("ration checks passed");
