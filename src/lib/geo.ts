export interface LatLon {
  lat: number;
  lon: number;
}

const WGS84_A = 6378137;
const WGS84_F = 1 / 298.257223563;
const OSGB_A = 6377563.396;
const OSGB_B = 6356256.909;
const IRISH_A = 6377340.189;
const IRISH_B = 6356034.447;

function toRad(deg: number) {
  return (deg * Math.PI) / 180;
}
function toDeg(rad: number) {
  return (rad * 180) / Math.PI;
}

function helmert(
  lat: number,
  lon: number,
  height: number,
  a: number,
  b: number,
  tx: number,
  ty: number,
  tz: number,
  rx: number,
  ry: number,
  rz: number,
  s: number,
) {
  const phi = toRad(lat);
  const lam = toRad(lon);
  const e2 = 1 - (b * b) / (a * a);
  const nu = a / Math.sqrt(1 - e2 * Math.sin(phi) ** 2);
  const x = (nu + height) * Math.cos(phi) * Math.cos(lam);
  const y = (nu + height) * Math.cos(phi) * Math.sin(lam);
  const z = ((1 - e2) * nu + height) * Math.sin(phi);
  const scale = s * 1e-6;
  const rxr = (rx / 3600) * (Math.PI / 180);
  const ryr = (ry / 3600) * (Math.PI / 180);
  const rzr = (rz / 3600) * (Math.PI / 180);
  const x2 = tx + x * (1 + scale) - y * rzr + z * ryr;
  const y2 = ty + x * rzr + y * (1 + scale) - z * rxr;
  const z2 = tz - x * ryr + y * rxr + z * (1 + scale);
  return { x: x2, y: y2, z: z2 };
}

function cartesianToLatLon(x: number, y: number, z: number, a: number, b: number) {
  const e2 = 1 - (b * b) / (a * a);
  const p = Math.sqrt(x * x + y * y);
  let phi = Math.atan2(z, p * (1 - e2));
  for (let i = 0; i < 8; i++) {
    const nu = a / Math.sqrt(1 - e2 * Math.sin(phi) ** 2);
    phi = Math.atan2(z + e2 * nu * Math.sin(phi), p);
  }
  return { lat: toDeg(phi), lon: toDeg(Math.atan2(y, x)) };
}

function wgs84ToOsgb(lat: number, lon: number) {
  // WGS84 to OSGB36, inverse of the commonly published OSGB36 to WGS84 Helmert.
  const cart = helmert(lat, lon, 0, WGS84_A, WGS84_A * (1 - WGS84_F), -446.448, 125.157, -542.06, -0.1502, -0.247, -0.8421, 20.4894);
  return cartesianToLatLon(cart.x, cart.y, cart.z, OSGB_A, OSGB_B);
}

function transverseMercator(
  lat: number,
  lon: number,
  a: number,
  b: number,
  lat0: number,
  lon0: number,
  scale: number,
  east0: number,
  north0: number,
) {
  const e2 = 1 - (b * b) / (a * a);
  const n = (a - b) / (a + b);
  const phi = toRad(lat);
  const lam = toRad(lon);
  const phi0 = toRad(lat0);
  const lam0 = toRad(lon0);
  const sin = Math.sin(phi);
  const cos = Math.cos(phi);
  const tan = Math.tan(phi);
  const nu = (a * scale) / Math.sqrt(1 - e2 * sin * sin);
  const rho = (a * scale * (1 - e2)) / (1 - e2 * sin * sin) ** 1.5;
  const eta2 = nu / rho - 1;
  const Ma =
    (1 + n + (5 / 4) * n * n + (5 / 4) * n ** 3) * (phi - phi0);
  const Mb =
    (3 * n + 3 * n * n + (21 / 8) * n ** 3) * Math.sin(phi - phi0) * Math.cos(phi + phi0);
  const Mc =
    ((15 / 8) * n * n + (15 / 8) * n ** 3) * Math.sin(2 * (phi - phi0)) * Math.cos(2 * (phi + phi0));
  const Md =
    (35 / 24) * n ** 3 * Math.sin(3 * (phi - phi0)) * Math.cos(3 * (phi + phi0));
  const M = b * scale * (Ma - Mb + Mc - Md);
  const I = M + north0;
  const II = (nu / 2) * sin * cos;
  const III = (nu / 24) * sin * cos ** 3 * (5 - tan * tan + 9 * eta2);
  const IIIA = (nu / 720) * sin * cos ** 5 * (61 - 58 * tan * tan + tan ** 4);
  const IV = nu * cos;
  const V = (nu / 6) * cos ** 3 * (nu / rho - tan * tan);
  const VI = (nu / 120) * cos ** 5 * (5 - 18 * tan * tan + tan ** 4 + 14 * eta2 - 58 * tan * tan * eta2);
  const d = lam - lam0;
  const north = I + II * d * d + III * d ** 4 + IIIA * d ** 6;
  const east = east0 + IV * d + V * d ** 3 + VI * d ** 5;
  return { east, north };
}

const GRID_LETTERS = "ABCDEFGHJKLMNOPQRSTUVWXYZ";

function gridRef(east: number, north: number, digits: number) {
  if (east < 0 || north < 0 || east >= 700000 || north >= 1300000) return null;
  const e100 = Math.floor(east / 100000);
  const n100 = Math.floor(north / 100000);
  const l1 = (19 - n100) - ((19 - n100) % 5) + Math.floor((e100 + 10) / 5);
  const l2 = (((19 - n100) * 5) % 25) + (e100 % 5);
  if (l1 < 0 || l1 > 24 || l2 < 0 || l2 > 24) return null;
  const size = 10 ** (5 - digits);
  const e = Math.floor((east % 100000) / size)
    .toString()
    .padStart(digits, "0");
  const n = Math.floor((north % 100000) / size)
    .toString()
    .padStart(digits, "0");
  return `${GRID_LETTERS[l1]}${GRID_LETTERS[l2]} ${e} ${n}`;
}

export function osGridReference(lat: number, lon: number, digits = 3) {
  if (lat < 49.5 || lat > 61.2 || lon < -9.5 || lon > 2.2) return null;
  const osgb = wgs84ToOsgb(lat, lon);
  const en = transverseMercator(osgb.lat, osgb.lon, OSGB_A, OSGB_B, 49, -2, 0.9996012717, 400000, -100000);
  return gridRef(en.east, en.north, digits);
}

export function irishGridReference(lat: number, lon: number, digits = 3) {
  if (lat < 51.2 || lat > 55.6 || lon < -10.8 || lon > -5.3) return null;
  const en = transverseMercator(lat, lon, IRISH_A, IRISH_B, 53.5, -8, 1.000035, 200000, 250000);
  if (en.east < 0 || en.north < 0 || en.east >= 500000 || en.north >= 500000) return null;
  const e100 = Math.floor(en.east / 100000);
  const n100 = Math.floor(en.north / 100000);
  // Irish Grid letters run A–Z, skipping I, from the north-west square to the south-east.
  const letters = "ABCDEFGHJKLMNOPQRSTUVWXYZ";
  const index = (4 - n100) * 5 + e100;
  if (index < 0 || index >= letters.length) return null;
  const size = 10 ** (5 - digits);
  const e = Math.floor((en.east % 100000) / size)
    .toString()
    .padStart(digits, "0");
  const n = Math.floor((en.north % 100000) / size)
    .toString()
    .padStart(digits, "0");
  return `${letters[index]} ${e} ${n}`;
}

function osgbToWgs84(lat: number, lon: number) {
  const cart = helmert(lat, lon, 0, OSGB_A, OSGB_B, 446.448, -125.157, 542.06, 0.1502, 0.247, 0.8421, -20.4894);
  return cartesianToLatLon(cart.x, cart.y, cart.z, WGS84_A, WGS84_A * (1 - WGS84_F));
}

function inverseTransverseMercator(
  east: number,
  north: number,
  a: number,
  b: number,
  lat0: number,
  lon0: number,
  scale: number,
  east0: number,
  north0: number,
) {
  const e2 = 1 - (b * b) / (a * a);
  const n = (a - b) / (a + b);
  const phi0 = toRad(lat0);
  let phi = phi0 + (north - north0) / (a * scale);
  let M = 0;
  for (let i = 0; i < 12; i++) {
    const Ma = (1 + n + (5 / 4) * n * n + (5 / 4) * n ** 3) * (phi - phi0);
    const Mb = (3 * n + 3 * n * n + (21 / 8) * n ** 3) * Math.sin(phi - phi0) * Math.cos(phi + phi0);
    const Mc = ((15 / 8) * n * n + (15 / 8) * n ** 3) * Math.sin(2 * (phi - phi0)) * Math.cos(2 * (phi + phi0));
    const Md = (35 / 24) * n ** 3 * Math.sin(3 * (phi - phi0)) * Math.cos(3 * (phi + phi0));
    M = b * scale * (Ma - Mb + Mc - Md);
    phi += (north - north0 - M) / (a * scale);
    if (Math.abs(north - north0 - M) < 0.00001) break;
  }
  const sin = Math.sin(phi);
  const cos = Math.cos(phi);
  const tan = Math.tan(phi);
  const nu = (a * scale) / Math.sqrt(1 - e2 * sin * sin);
  const rho = (a * scale * (1 - e2)) / (1 - e2 * sin * sin) ** 1.5;
  const eta2 = nu / rho - 1;
  const dE = east - east0;
  const VII = tan / (2 * rho * nu);
  const VIII = (tan / (24 * rho * nu ** 3)) * (5 + 3 * tan * tan + eta2 - 9 * tan * tan * eta2);
  const IX = (tan / (720 * rho * nu ** 5)) * (61 + 90 * tan * tan + 45 * tan ** 4);
  const X = 1 / (cos * nu);
  const XI = (1 / (cos * 6 * nu ** 3)) * (nu / rho + 2 * tan * tan);
  const XII = (1 / (cos * 120 * nu ** 5)) * (5 + 28 * tan * tan + 24 * tan ** 4);
  const XIIA = (1 / (cos * 5040 * nu ** 7)) * (61 + 662 * tan * tan + 1320 * tan ** 4 + 720 * tan ** 6);
  const lat = phi - VII * dE ** 2 + VIII * dE ** 4 - IX * dE ** 6;
  const lon = toRad(lon0) + X * dE - XI * dE ** 3 + XII * dE ** 5 - XIIA * dE ** 7;
  return { lat: toDeg(lat), lon: toDeg(lon) };
}

function parseGridDigits(text: string) {
  const compact = text.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const os = compact.match(/^([A-HJ-Z]{2})(\d{6}|\d{8})$/);
  if (os) return { system: "os" as const, letters: os[1], digits: os[2] };
  const irish = compact.match(/^([A-HJ-Z])(\d{6}|\d{8})$/);
  if (irish) return { system: "irish" as const, letters: irish[1], digits: irish[2] };
  return null;
}

function squareCentre(digits: string) {
  const half = digits.length / 2;
  const size = 10 ** (5 - half);
  const east = Number(digits.slice(0, half)) * size + size / 2;
  const north = Number(digits.slice(half)) * size + size / 2;
  return { east, north, figures: digits.length };
}

export function gridToLatLon(reference: string): { lat: number; lon: number; system: "OS" | "Irish"; figures: number } | null {
  const parsed = parseGridDigits(reference);
  if (!parsed) return null;
  const local = squareCentre(parsed.digits);
  if (parsed.system === "os") {
    let found: { e100: number; n100: number } | null = null;
    for (let n100 = 0; n100 <= 12 && !found; n100++) {
      for (let e100 = 0; e100 <= 6; e100++) {
        const l1 = 19 - n100 - ((19 - n100) % 5) + Math.floor((e100 + 10) / 5);
        const l2 = (((19 - n100) * 5) % 25) + (e100 % 5);
        if (GRID_LETTERS[l1] === parsed.letters[0] && GRID_LETTERS[l2] === parsed.letters[1]) {
          found = { e100, n100 };
          break;
        }
      }
    }
    if (!found) return null;
    const osgb = inverseTransverseMercator(
      found.e100 * 100000 + local.east,
      found.n100 * 100000 + local.north,
      OSGB_A,
      OSGB_B,
      49,
      -2,
      0.9996012717,
      400000,
      -100000,
    );
    const wgs = osgbToWgs84(osgb.lat, osgb.lon);
    return { ...wgs, system: "OS", figures: local.figures };
  }
  const index = GRID_LETTERS.indexOf(parsed.letters);
  if (index < 0) return null;
  const n100 = 4 - Math.floor(index / 5);
  const e100 = index % 5;
  const irish = inverseTransverseMercator(
    e100 * 100000 + local.east,
    n100 * 100000 + local.north,
    IRISH_A,
    IRISH_B,
    53.5,
    -8,
    1.000035,
    200000,
    250000,
  );
  return { ...irish, system: "Irish", figures: local.figures };
}

export function formatCoord(lat: number, lon: number) {
  const ns = lat >= 0 ? "N" : "S";
  const ew = lon >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(5)}°${ns} ${Math.abs(lon).toFixed(5)}°${ew}`;
}

export function onIslandOfIreland(lat: number, lon: number) {
  return lat >= 51.3 && lat <= 55.45 && lon >= -10.7 && lon <= -5.4;
}

export function gridLabel(lat: number, lon: number) {
  if (onIslandOfIreland(lat, lon)) {
    const irish = irishGridReference(lat, lon);
    if (irish) return `Irish Grid ${irish}`;
  }
  const os = osGridReference(lat, lon);
  if (os) return `OS ${os}`;
  return "Outside the British and Irish grids";
}

export function haversineKm(a: LatLon, b: LatLon) {
  const r = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * r * Math.asin(Math.min(1, Math.sqrt(s)));
}

export function bearingDeg(a: LatLon, b: LatLon) {
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const dLon = toRad(b.lon - a.lon);
  const y = Math.sin(dLon) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

export function walkingTime(km: number, kmh = 4) {
  const hours = km / kmh;
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  if (h <= 0) return `${m} min`;
  return `${h} h ${m} min`;
}

export function mercatorX(lon: number) {
  return (lon + 180) / 360;
}

export function mercatorY(lat: number) {
  const s = Math.sin(toRad(lat));
  return 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI);
}

export function inverseMercator(x: number, y: number): LatLon {
  const lon = x * 360 - 180;
  const n = Math.PI - 2 * Math.PI * y;
  const lat = toDeg(Math.atan(Math.sinh(n)));
  return { lat, lon };
}
