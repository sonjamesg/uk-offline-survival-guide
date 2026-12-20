import { beatIntervalMs, plannedBeatTimes, startDriftFreeMetronome } from "./cpr.ts";
import { gridToLatLon, osGridReference } from "./geo.ts";
import { textToMorse, morseToText } from "./morse.ts";
import { estimateSun } from "./sun.ts";
import {
  beaufortFromKmh,
  celsiusToFahrenheit,
  kgToLb,
  kmToMiles,
  knotsToMph,
  litresToUkGallons,
  litresToUkPints,
  metresToFeet,
  mphToKnots,
} from "./units.ts";
import { bleachDose, boilMinutes, dropsPerLitre, sodisHours, tabletPlan } from "./water.ts";

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(message);
}

function close(actual: number, expected: number, message: string, tolerance = 1e-9) {
  if (Math.abs(actual - expected) > tolerance) {
    throw new Error(`${message}: expected ${expected}, got ${actual}`);
  }
}

close(beatIntervalMs(100), 600, "100 BPM is 600 ms");
close(beatIntervalMs(110), 60000 / 110, "110 BPM interval");
close(beatIntervalMs(120), 500, "120 BPM is 500 ms");
close(plannedBeatTimes(110, 3)[2], 2 * (60000 / 110), "third beat time");

const beats: number[] = [];
let now = 0;
const timers: Array<{ at: number; fn: () => void }> = [];
const stop = startDriftFreeMetronome(110, () => beats.push(now), {
  now: () => now,
  schedule: (fn, ms) => {
    timers.push({ at: now + ms, fn });
    return timers.length;
  },
  cancel: () => {
    timers.length = 0;
  },
});
for (let step = 0; step < 8; step += 1) {
  const next = timers.shift();
  if (!next) break;
  now = next.at;
  next.fn();
}
stop();
assert(beats.length === 9, `expected 9 beats, got ${beats.length}`);
for (let index = 1; index < beats.length; index += 1) {
  close(beats[index] - beats[index - 1], 60000 / 110, `beat gap ${index}`, 1e-6);
}
assert(timers.length === 0, "stop clears the pending tick");

close(dropsPerLitre(5, false), 2, "5% clear is 2 drops per litre");
close(dropsPerLitre(6, false), 2, "6% clear is 2 drops per litre");
close(dropsPerLitre(8.25, true), 4, "cloudy doubles the dose");
close(dropsPerLitre(1, false), 10, "1% bleach is 10 drops per litre");
close(dropsPerLitre(4.5, false), 3, "4.5% scales up and rounds up");
const fourLitres = bleachDose(4, 5, false);
close(fourLitres.drops, 8, "4 litres of clear water needs 8 drops");
close(fourLitres.millilitres, 0.4, "8 drops is 0.4 mL");
assert(fourLitres.working.includes("2 drops per litre × 4 litres = 8 drops"), "working line");
close(bleachDose(0, 5, false).drops, 0, "zero litres needs no bleach");
close(bleachDose(1, 5, true).drops, 4, "1 litre cloudy needs 4 drops");
close(boilMinutes(200), 1, "UK altitude boils for 1 minute");
close(boilMinutes(1345), 1, "Ben Nevis still boils for 1 minute");
close(boilMinutes(2001), 3, "above 2000 m boils for 3 minutes");
close(sodisHours(true), 6, "bright sun SODIS");
close(sodisHours(false), 48, "cloudy SODIS");
close(tabletPlan(2.2, false).tablets, 3, "tablets round up per litre");

close(celsiusToFahrenheit(0), 32, "freezing");
close(celsiusToFahrenheit(100), 212, "boiling");
close(kmToMiles(1.609344), 1, "one mile");
close(litresToUkPints(0.56826125), 1, "one UK pint");
close(litresToUkGallons(4.54609), 1, "one UK gallon");
close(kgToLb(0.45359237), 1, "one pound");
close(metresToFeet(0.3048), 1, "one foot");
close(knotsToMph(1), 1.150779448, "one knot in mph", 1e-6);
close(mphToKnots(knotsToMph(10)), 10, "knot round trip", 1e-9);
close(beaufortFromKmh(0), 0, "calm");
close(beaufortFromKmh(20), 4, "20 km/h is force 4");
close(beaufortFromKmh(120), 12, "hurricane");

assert(textToMorse("SOS") === "... --- ...", "SOS morse");
assert(morseToText("... --- ...") === "SOS", "SOS text");

const grid = osGridReference(50.4155, -5.0737, 3);
assert(Boolean(grid), "Newquay has an OS grid");
const back = gridToLatLon(grid ?? "");
assert(Boolean(back), "grid converts back");
close(back?.lat ?? 0, 50.4155, "grid latitude", 0.01);
close(back?.lon ?? 0, -5.0737, "grid longitude", 0.01);

const london = estimateSun(new Date("2026-06-21T12:00:00Z"), 51.5074, -0.1278, 60);
assert(london.sunrise < "05:10" && london.sunrise > "04:30", `London midsummer sunrise ${london.sunrise}`);
assert(london.sunset > "21:00" && london.sunset < "21:40", `London midsummer sunset ${london.sunset}`);
assert(london.daylightHours > 16 && london.daylightHours < 17, `London daylight ${london.daylightHours}`);

console.log("tool checks passed");
