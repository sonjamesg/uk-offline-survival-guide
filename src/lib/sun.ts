export interface SunEstimate {
  sunrise: string;
  sunset: string;
  solarNoon: string;
  daylightHours: number;
  moonIllumination: number;
  moonPhase: string;
  tide: "Spring" | "Neap" | "Intermediate";
  tideNote: string;
}

function toRad(deg: number) {
  return (deg * Math.PI) / 180;
}

function toDeg(rad: number) {
  return (rad * 180) / Math.PI;
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function formatMinutes(total: number) {
  const wrapped = ((total % 1440) + 1440) % 1440;
  const hours = Math.floor(wrapped / 60);
  const minutes = Math.round(wrapped % 60);
  if (minutes === 60) return `${pad((hours + 1) % 24)}:00`;
  return `${pad(hours)}:${pad(minutes)}`;
}

function dayOfYear(date: Date) {
  const start = Date.UTC(date.getFullYear(), 0, 0);
  const now = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.round((now - start) / 86400000);
}

export function estimateSun(date: Date, lat: number, lon: number, timeZoneOffsetMin: number): SunEstimate {
  const n = dayOfYear(date);
  const gamma = ((2 * Math.PI) / 365) * (n - 1);
  const eqTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));
  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);
  const latRad = toRad(lat);
  const hourAngleArg =
    Math.cos(toRad(90.833)) / (Math.cos(latRad) * Math.cos(decl)) - Math.tan(latRad) * Math.tan(decl);
  const clamped = Math.min(1, Math.max(-1, hourAngleArg));
  const hourAngle = toDeg(Math.acos(clamped));
  const solarNoonUtc = 720 - 4 * lon - eqTime;
  const sunriseUtc = solarNoonUtc - hourAngle * 4;
  const sunsetUtc = solarNoonUtc + hourAngle * 4;
  const offset = timeZoneOffsetMin;
  const daylight = Math.max(0, (sunsetUtc - sunriseUtc) / 60);

  const moon = moonState(date);
  return {
    sunrise: formatMinutes(sunriseUtc + offset),
    sunset: formatMinutes(sunsetUtc + offset),
    solarNoon: formatMinutes(solarNoonUtc + offset),
    daylightHours: Math.round(daylight * 10) / 10,
    moonIllumination: moon.illumination,
    moonPhase: moon.phase,
    tide: moon.tide,
    tideNote: moon.note,
  };
}

function moonState(date: Date) {
  const synodic = 29.530588853;
  const knownNew = Date.UTC(2000, 0, 6, 18, 14);
  const age = (((date.getTime() - knownNew) / 86400000) % synodic + synodic) % synodic;
  const phaseFrac = age / synodic;
  const illumination = Math.round(((1 - Math.cos(phaseFrac * 2 * Math.PI)) / 2) * 100);
  let phase = "Waning crescent";
  if (age < 1.8) phase = "New moon";
  else if (age < 5.5) phase = "Waxing crescent";
  else if (age < 9.2) phase = "First quarter";
  else if (age < 12.9) phase = "Waxing gibbous";
  else if (age < 16.6) phase = "Full moon";
  else if (age < 20.3) phase = "Waning gibbous";
  else if (age < 24) phase = "Last quarter";

  const daysFromNew = Math.min(age, synodic - age);
  const daysFromFull = Math.abs(age - synodic / 2);
  const daysFromQuarter = Math.min(Math.abs(age - synodic / 4), Math.abs(age - (3 * synodic) / 4));
  let tide: SunEstimate["tide"] = "Intermediate";
  let note = "Between springs and neaps. This is a lunar indicator, not a harbour tide table.";
  if (daysFromNew <= 2 || daysFromFull <= 2) {
    tide = "Spring";
    note = "Near new or full moon, tides tend toward springs: higher highs and lower lows. Check a local tide table when you have one.";
  } else if (daysFromQuarter <= 2) {
    tide = "Neap";
    note = "Near the quarter moon, tides tend toward neaps: a smaller range. This is not a substitute for local tide times.";
  }
  return { illumination, phase, tide, note };
}

export function shadowSouthHint(solarNoon: string) {
  return `At solar noon, about ${solarNoon} local clock time, a vertical stick casts its shortest shadow. In Britain and Ireland that shadow points roughly north, so the opposite direction is true south. Clock time and longitude shift the exact minute; use the calculated solar noon, not 12:00.`;
}
