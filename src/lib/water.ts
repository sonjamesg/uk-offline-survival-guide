export type BleachStrength = 1 | 4.5 | 5 | 6 | 8.25;

export interface BleachDose {
  litres: number;
  strength: BleachStrength;
  dropsPerLitre: number;
  drops: number;
  millilitres: number;
  teaspoons: number;
  waitMinutes: number;
  working: string;
  note: string;
}

/** Field droppers are treated as 20 drops per millilitre, so 1 drop is 0.05 mL. */
export const DROPS_PER_ML = 20;

function safeLitres(litres: number) {
  if (!Number.isFinite(litres) || litres <= 0) return 0;
  return Math.min(200, litres);
}

/**
 * CDC emergency table for 5–9% unscented bleach: 2 drops per litre of clear water.
 * 1% bleach: 10 drops per litre. Other strengths scale from the 6% / 2-drop figure
 * and round up so the dose is never short. Cloudy, coloured, or very cold water doubles the dose.
 */
export function dropsPerLitre(strength: BleachStrength, cloudyOrCold: boolean) {
  let drops = 2;
  if (strength <= 1) drops = 10;
  else if (strength < 5) drops = Math.ceil((2 * 6) / strength);
  const scaled = cloudyOrCold ? drops * 2 : drops;
  return scaled;
}

export function bleachDose(
  litres: number,
  strength: BleachStrength,
  cloudy: boolean,
  veryCold = false,
): BleachDose {
  const safe = safeLitres(litres);
  const perLitre = dropsPerLitre(strength, cloudy || veryCold);
  const drops = safe === 0 ? 0 : Math.max(1, Math.ceil(perLitre * safe - 1e-9));
  const millilitres = drops / DROPS_PER_ML;
  const waitMinutes = veryCold ? 60 : 30;
  const clarity = cloudy || veryCold ? "cloudy or very cold" : "clear";
  return {
    litres: safe,
    strength,
    dropsPerLitre: perLitre,
    drops,
    millilitres: Number(millilitres.toFixed(2)),
    teaspoons: Number((millilitres / 5).toFixed(3)),
    waitMinutes,
    working:
      safe === 0
        ? "Enter how many litres you need to treat."
        : `${perLitre} drops per litre × ${safe} litre${safe === 1 ? "" : "s"} = ${drops} drops of ${strength}% bleach`,
    note:
      strength < 5
        ? `UK thin bleach is often about 4.5–5% sodium hypochlorite. This dose is scaled for ${strength}% and for ${clarity} water. Use only plain unscented bleach.`
        : `This follows the emergency table of ${perLitre} drops per litre for ${clarity} water. Use only plain unscented bleach.`,
  };
}

export function boilMinutes(altitudeMetres: number): number {
  const altitude = Number.isFinite(altitudeMetres) ? altitudeMetres : 0;
  return altitude > 2000 ? 3 : 1;
}

export function sodisHours(sunny: boolean) {
  return sunny ? 6 : 48;
}

export function tabletPlan(litres: number, cloudy: boolean) {
  const safe = safeLitres(litres);
  return {
    litres: safe,
    tablets: safe === 0 ? 0 : Math.ceil(safe),
    note: cloudy
      ? "Settle and filter cloudy water first. Then follow the packet. Many UK chlorine dioxide tablets treat 1 litre; if the packet says otherwise, the packet wins. Cloudy water often needs the longer wait printed on the packet."
      : "Follow the packet. Many UK chlorine dioxide tablets treat 1 litre of clear water. If the packet says otherwise, the packet wins. Wait the time on the packet, often 30 minutes.",
  };
}

export function hydrationLitres(tempC: number, exertion: "rest" | "moderate" | "hard"): number {
  const temp = Number.isFinite(tempC) ? tempC : 15;
  let litres = exertion === "rest" ? 2.7 : exertion === "moderate" ? 3.8 : 5.2;
  if (temp >= 30) litres += 1.2;
  else if (temp >= 24) litres += 0.6;
  else if (temp <= 0) litres += 0.3;
  return Number(litres.toFixed(1));
}
