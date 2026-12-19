export type BleachStrength = 5.25 | 6 | 8.25;

export interface BleachDose {
  drops: number;
  millilitres: number;
  teaspoons: number;
  waitMinutes: number;
  note: string;
}

/** Field droppers are treated as 20 drops per millilitre. */
export function bleachDose(
  litres: number,
  strength: BleachStrength,
  cloudy: boolean,
): BleachDose {
  const safeLitres = Math.max(0.1, litres);
  // Published emergency ratios: about 8 drops of 6% per US gallon clear,
  // about 6 drops of 8.25% per US gallon clear. 5.25% is treated like 6%.
  const gallons = safeLitres / 3.785411784;
  let dropsPerGallon = strength >= 8 ? 6 : 8;
  if (cloudy) dropsPerGallon *= 2;
  let drops = dropsPerGallon * gallons;
  if (safeLitres <= 1.05) {
    drops = cloudy ? 4 : 2;
  } else {
    drops = Math.max(1, Math.round(drops));
  }
  const millilitres = drops / 20;
  const teaspoons = millilitres / 5;
  return {
    drops,
    millilitres: Number(millilitres.toFixed(2)),
    teaspoons: Number(teaspoons.toFixed(3)),
    waitMinutes: cloudy ? 30 : 30,
    note:
      strength === 5.25
        ? "5.25% bleach is dosed on the same emergency table as 6%."
        : "Use only regular unscented bleach. Wait 30 minutes, longer if the water is very cold.",
  };
}

export function boilMinutes(altitudeMetres: number): number {
  return altitudeMetres > 2000 ? 3 : 1;
}

export function hydrationLitres(tempC: number, exertion: "rest" | "moderate" | "hard"): number {
  let litres = exertion === "rest" ? 2.7 : exertion === "moderate" ? 3.8 : 5.2;
  if (tempC >= 30) litres += 1.2;
  else if (tempC >= 24) litres += 0.6;
  else if (tempC <= 0) litres += 0.3;
  return Number(litres.toFixed(1));
}
