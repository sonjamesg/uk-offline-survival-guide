export const KM_PER_MILE = 1.609344;
export const LITRES_PER_UK_PINT = 0.56826125;
export const LITRES_PER_UK_GALLON = 4.54609;
export const KG_PER_LB = 0.45359237;
export const METRES_PER_FOOT = 0.3048;
export const KMH_PER_KNOT = 1.852;
export const KMH_PER_MPH = 1.609344;

export function celsiusToFahrenheit(celsius: number) {
  return (celsius * 9) / 5 + 32;
}

export function fahrenheitToCelsius(fahrenheit: number) {
  return ((fahrenheit - 32) * 5) / 9;
}

export function kmToMiles(km: number) {
  return km / KM_PER_MILE;
}

export function milesToKm(miles: number) {
  return miles * KM_PER_MILE;
}

export function litresToUkPints(litres: number) {
  return litres / LITRES_PER_UK_PINT;
}

export function ukPintsToLitres(pints: number) {
  return pints * LITRES_PER_UK_PINT;
}

export function litresToUkGallons(litres: number) {
  return litres / LITRES_PER_UK_GALLON;
}

export function ukGallonsToLitres(gallons: number) {
  return gallons * LITRES_PER_UK_GALLON;
}

export function kgToLb(kg: number) {
  return kg / KG_PER_LB;
}

export function lbToKg(lb: number) {
  return lb * KG_PER_LB;
}

export function metresToFeet(metres: number) {
  return metres / METRES_PER_FOOT;
}

export function feetToMetres(feet: number) {
  return feet * METRES_PER_FOOT;
}

export function mphToKmh(mph: number) {
  return mph * KMH_PER_MPH;
}

export function kmhToMph(kmh: number) {
  return kmh / KMH_PER_MPH;
}

export function knotsToKmh(knots: number) {
  return knots * KMH_PER_KNOT;
}

export function kmhToKnots(kmh: number) {
  return kmh / KMH_PER_KNOT;
}

export function mphToKnots(mph: number) {
  return kmhToKnots(mphToKmh(mph));
}

export function knotsToMph(knots: number) {
  return kmhToMph(knotsToKmh(knots));
}

const BEAUFORT_KMH = [1, 6, 12, 20, 29, 39, 50, 62, 75, 89, 103, 118];

export function beaufortFromKmh(kmh: number) {
  const speed = Math.max(0, kmh);
  for (let force = 0; force < BEAUFORT_KMH.length; force += 1) {
    if (speed < BEAUFORT_KMH[force]) return force;
  }
  return 12;
}

export function psiToBar(psi: number) {
  return psi * 0.0689475729;
}
