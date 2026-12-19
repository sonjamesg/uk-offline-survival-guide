import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outFile = join(root, "public/map/uk-ireland.json");

const COUNTRIES_URL =
  "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson";
const ADMIN_URL =
  "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_1_states_provinces.geojson";
const RIVERS_URL =
  "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_rivers_lake_centerlines.geojson";

const places = [
  ["London", 51.5074, -0.1278, "england"],
  ["Birmingham", 52.4862, -1.8904, "england"],
  ["Manchester", 53.4808, -2.2426, "england"],
  ["Leeds", 53.8008, -1.5491, "england"],
  ["Liverpool", 53.4084, -2.9916, "england"],
  ["Bristol", 51.4545, -2.5879, "england"],
  ["Plymouth", 50.3755, -4.1427, "england"],
  ["Newquay", 50.4155, -5.0737, "england"],
  ["Exeter", 50.7184, -3.5339, "england"],
  ["Southampton", 50.9097, -1.4044, "england"],
  ["Newcastle", 54.9783, -1.6178, "england"],
  ["Sheffield", 53.3811, -1.4701, "england"],
  ["Nottingham", 52.9548, -1.1581, "england"],
  ["Leicester", 52.6369, -1.1398, "england"],
  ["Norwich", 52.6309, 1.2974, "england"],
  ["Cambridge", 52.2053, 0.1218, "england"],
  ["Oxford", 51.752, -1.2577, "england"],
  ["Brighton", 50.8225, -0.1372, "england"],
  ["Portsmouth", 50.8198, -1.088, "england"],
  ["York", 53.96, -1.0873, "england"],
  ["Hull", 53.7676, -0.3274, "england"],
  ["Carlisle", 54.8925, -2.9329, "england"],
  ["Truro", 50.2632, -5.051, "england"],
  ["Penzance", 50.1186, -5.537, "england"],
  ["Dover", 51.1279, 1.3134, "england"],
  ["Canterbury", 51.2802, 1.0789, "england"],
  ["Lancaster", 54.0466, -2.8007, "england"],
  ["Edinburgh", 55.9533, -3.1883, "scotland"],
  ["Glasgow", 55.8642, -4.2518, "scotland"],
  ["Aberdeen", 57.1497, -2.0943, "scotland"],
  ["Inverness", 57.4778, -4.2247, "scotland"],
  ["Fort William", 56.8198, -5.1052, "scotland"],
  ["Dundee", 56.462, -2.9707, "scotland"],
  ["Stirling", 56.1165, -3.9369, "scotland"],
  ["Perth", 56.395, -3.4308, "scotland"],
  ["Oban", 56.4152, -5.4718, "scotland"],
  ["Kirkwall", 58.9809, -2.9605, "scotland"],
  ["Lerwick", 60.1545, -1.1494, "scotland"],
  ["Stornoway", 58.209, -6.386, "scotland"],
  ["Cardiff", 51.4816, -3.1791, "wales"],
  ["Swansea", 51.6214, -3.9436, "wales"],
  ["Bangor", 53.228, -4.128, "wales"],
  ["Aberystwyth", 52.4153, -4.0829, "wales"],
  ["Wrexham", 53.046, -2.993, "wales"],
  ["Newport", 51.5842, -2.9977, "wales"],
  ["Holyhead", 53.309, -4.633, "wales"],
  ["Belfast", 54.5973, -5.9301, "ireland"],
  ["Derry", 54.9966, -7.3086, "ireland"],
  ["Dublin", 53.3498, -6.2603, "ireland"],
  ["Cork", 51.8985, -8.4756, "ireland"],
  ["Galway", 53.2707, -9.0568, "ireland"],
  ["Limerick", 52.6638, -8.6267, "ireland"],
  ["Waterford", 52.2593, -7.1101, "ireland"],
  ["Sligo", 54.2766, -8.4761, "ireland"],
  ["Killarney", 52.0599, -9.5044, "ireland"],
  ["Letterkenny", 54.9558, -7.7343, "ireland"],
  ["Newry", 54.1751, -6.3402, "ireland"],
  ["Douglas", 54.1523, -4.4861, "england"],
];

const roads = [
  ["M1 London–Leeds", [[51.52, -0.16], [52.04, -0.76], [52.63, -1.13], [53.38, -1.47], [53.8, -1.55]]],
  ["M6 Midlands–Carlisle", [[52.48, -1.9], [53.0, -2.18], [53.48, -2.24], [54.05, -2.8], [54.89, -2.93]]],
  ["M4 London–Swansea", [[51.5, -0.2], [51.46, -0.97], [51.48, -2.59], [51.58, -3.0], [51.62, -3.94]]],
  ["M5 Birmingham–Exeter", [[52.48, -1.9], [51.9, -2.08], [51.45, -2.59], [50.72, -3.53]]],
  ["M62 Liverpool–Hull", [[53.41, -2.99], [53.48, -2.24], [53.8, -1.55], [53.74, -0.34]]],
  ["A1 Newcastle–Edinburgh", [[54.98, -1.62], [55.77, -2.0], [55.95, -3.19]]],
  ["M8 Glasgow–Edinburgh", [[55.86, -4.25], [55.95, -3.19]]],
  ["A9 Perth–Inverness", [[56.4, -3.43], [56.82, -3.92], [57.48, -4.22]]],
  ["A82 Glasgow–Fort William", [[55.86, -4.25], [56.4, -4.63], [56.82, -5.11]]],
  ["A55 North Wales coast", [[53.23, -4.13], [53.28, -3.83], [53.19, -3.42], [53.05, -2.99]]],
  ["M4 / A48 South Wales", [[51.48, -3.18], [51.62, -3.94]]],
  ["M1 Dublin–Belfast", [[53.35, -6.26], [54.0, -6.4], [54.18, -6.34], [54.6, -5.93]]],
  ["M7 Dublin–Limerick", [[53.35, -6.26], [53.03, -7.3], [52.66, -8.63]]],
  ["M8 Dublin–Cork", [[53.35, -6.26], [52.65, -7.25], [51.9, -8.48]]],
  ["N6 Galway", [[53.35, -6.26], [53.42, -7.94], [53.27, -9.06]]],
  ["A1 Newry–Belfast", [[54.18, -6.34], [54.35, -6.27], [54.6, -5.93]]],
];

const rivers = [
  ["Thames", [[51.7, -1.26], [51.75, -1.26], [51.66, -1.0], [51.51, -0.13], [51.49, 0.3], [51.5, 0.7]]],
  ["Severn", [[52.5, -3.7], [52.7, -2.75], [52.38, -2.3], [52.19, -2.22], [51.86, -2.24], [51.58, -2.7]]],
  ["Trent", [[52.9, -2.1], [52.8, -1.6], [52.95, -1.15], [53.3, -0.9], [53.7, -0.7]]],
  ["Tyne", [[54.97, -2.1], [54.97, -1.7], [54.96, -1.6]]],
  ["Clyde", [[55.7, -3.8], [55.86, -4.25], [55.95, -4.76]]],
  ["Tay", [[56.6, -4.3], [56.45, -3.7], [56.46, -2.97]]],
  ["Shannon", [[54.1, -7.9], [53.7, -8.0], [53.27, -8.0], [52.7, -8.9], [52.6, -9.3]]],
  ["Bann", [[54.3, -6.4], [54.6, -6.5], [55.1, -6.67]]],
  ["Mersey", [[53.4, -2.2], [53.4, -2.7], [53.45, -3.0]]],
  ["Great Ouse", [[52.1, -0.7], [52.3, -0.2], [52.6, 0.3], [52.8, 0.4]]],
  ["Wye", [[52.3, -3.5], [52.0, -3.1], [51.7, -2.7], [51.61, -2.66]]],
  ["Tweed", [[55.6, -3.2], [55.7, -2.5], [55.77, -2.0]]],
  ["Spey", [[57.0, -4.4], [57.3, -3.6], [57.67, -3.1]]],
  ["Liffey", [[53.2, -6.5], [53.35, -6.26]]],
  ["Lee", [[51.9, -8.9], [51.9, -8.48]]],
];

const parks = [
  ["Lake District", 54.46, -3.09],
  ["Peak District", 53.35, -1.8],
  ["Yorkshire Dales", 54.23, -2.15],
  ["North York Moors", 54.38, -0.9],
  ["Dartmoor", 50.57, -3.92],
  ["Exmoor", 51.13, -3.7],
  ["Eryri / Snowdonia", 53.07, -3.95],
  ["Bannau Brycheiniog", 51.88, -3.44],
  ["Pembrokeshire Coast", 51.88, -5.1],
  ["Cairngorms", 57.08, -3.67],
  ["Loch Lomond", 56.25, -4.62],
  ["Northumberland", 55.35, -2.2],
  ["New Forest", 50.87, -1.6],
  ["South Downs", 50.9, -0.5],
  ["Killarney", 52.01, -9.55],
  ["Wicklow Mountains", 53.0, -6.4],
  ["Connemara", 53.5, -9.8],
  ["Ben Nevis", 56.8, -5.0],
  ["Scafell Pike", 54.45, -3.21],
  ["Yr Wyddfa", 53.07, -4.08],
];

function round(n) {
  return Math.round(n * 1000) / 1000;
}

function simplifyRing(ring) {
  const out = [];
  for (const [lon, lat] of ring) {
    const point = [round(lon), round(lat)];
    const prev = out[out.length - 1];
    if (!prev || prev[0] !== point[0] || prev[1] !== point[1]) out.push(point);
  }
  if (out.length > 2) {
    const first = out[0];
    const last = out[out.length - 1];
    if (first[0] !== last[0] || first[1] !== last[1]) out.push([first[0], first[1]]);
  }
  return out.length >= 4 ? out : null;
}

function polygonsOf(geometry) {
  if (!geometry) return [];
  if (geometry.type === "Polygon") return [geometry.coordinates];
  if (geometry.type === "MultiPolygon") return geometry.coordinates;
  return [];
}

function nationOf(props) {
  if (props.adm0_a3 === "IRL") return "ireland";
  if (props.region === "Northern Ireland") return "northern-ireland";
  if (props.region === "Highlands and Islands" || props.region === "Eastern" || props.region === "South Western" || props.region === "North Eastern") {
    return "scotland";
  }
  if (props.region === "West Wales and the Valleys" || props.region === "East Wales") return "wales";
  if (props.adm0_a3 === "GBR") return "england";
  return null;
}

async function load(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} ${response.status}`);
  return response.json();
}

const [countries, admin, riverData] = await Promise.all([load(COUNTRIES_URL), load(ADMIN_URL), load(RIVERS_URL)]);

const land = [];
for (const name of ["United Kingdom", "Ireland", "Isle of Man"]) {
  const feature = countries.features.find((item) => item.properties.ADMIN === name);
  if (!feature) throw new Error(`Missing ${name}`);
  for (const polygon of polygonsOf(feature.geometry)) {
    const rings = polygon.map(simplifyRing).filter(Boolean);
    if (rings.length) land.push({ name, rings });
  }
}

const borders = [];
for (const feature of admin.features) {
  const nation = nationOf(feature.properties);
  if (!nation) continue;
  for (const polygon of polygonsOf(feature.geometry)) {
    const ring = simplifyRing(polygon[0]);
    if (ring) borders.push({ name: feature.properties.name, nation, ring });
  }
}

const bbox = { west: -11.2, south: 49.7, east: 2.1, north: 61.0 };
function inBox(lon, lat) {
  return lon >= bbox.west && lon <= bbox.east && lat >= bbox.south && lat <= bbox.north;
}

const extractedRivers = [];
for (const feature of riverData.features) {
  const name = feature.properties.name;
  if (!name || !["Thames", "Severn", "Trent", "Shannon"].includes(name)) continue;
  const lines = feature.geometry.type === "LineString" ? [feature.geometry.coordinates] : feature.geometry.coordinates;
  for (const line of lines) {
    const clipped = line.filter(([lon, lat]) => inBox(lon, lat)).map(([lon, lat]) => [round(lon), round(lat)]);
    if (clipped.length > 2) extractedRivers.push({ name, line: clipped });
  }
}

const payload = {
  source: "Natural Earth 1:10m admin boundaries, public domain. Rivers, roads, towns, and parks compiled for offline use.",
  bbox,
  land,
  borders,
  places: places.map(([name, lat, lon, region]) => ({ name, lat, lon, region })),
  roads: roads.map(([name, line]) => ({ name, line: line.map(([lat, lon]) => [lon, lat]) })),
  rivers: [
    ...extractedRivers,
    ...rivers
      .filter(([name]) => !extractedRivers.some((river) => river.name === name))
      .map(([name, line]) => ({ name, line: line.map(([lat, lon]) => [lon, lat]) })),
  ],
  parks: parks.map(([name, lat, lon]) => ({ name, lat, lon })),
};

await mkdir(dirname(outFile), { recursive: true });
await writeFile(outFile, JSON.stringify(payload));
console.log(
  `Wrote ${outFile} land=${land.length} borders=${borders.length} places=${payload.places.length} rivers=${payload.rivers.length} bytes=${JSON.stringify(payload).length}`,
);
