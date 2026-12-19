import { loadJson, saveJson } from "./storage";

export type RegionId = "all" | "england" | "scotland" | "wales" | "ireland";

export interface RegionProfile {
  id: RegionId;
  label: string;
  shortLabel: string;
  emergency: string;
  urgent: string;
  rescue: string;
  flood: string;
  weather: string;
  hazards: string[];
  growing: string;
  climate: string;
  mapFocus: { lat: number; lon: number; zoom: number };
}

export const REGIONS: RegionProfile[] = [
  {
    id: "all",
    label: "All UK & Ireland",
    shortLabel: "UK & Ireland",
    emergency: "999 or 112",
    urgent: "NHS 111 in England, Wales, and Northern Ireland; NHS 24 on 111 in Scotland; HSE services in the Republic",
    rescue: "Coastguard, RNLI or Irish Coast Guard, and mountain rescue tasked by police",
    flood: "Floodline 0345 988 1188 in England, plus SEPA, Natural Resources Wales, and local Irish flood warnings",
    weather: "Met Office warnings in the UK; Met Éireann warnings in Ireland",
    hazards: [
      "Cold-wet exposure kills at ordinary British and Irish temperatures when wind and rain strip heat.",
      "Atlantic swell, fast tides, and cut-off causeways are the coastal dangers from Cornwall to Donegal.",
      "Moor, bog, and winter hills need a route plan, a grid reference, and kit for the top, not the car park.",
    ],
    growing: "Match crops to the local season. Mild south-west coasts grow for longer; Highland, upland, and exposed Atlantic gardens need windbreaks and a shorter outdoor window.",
    climate: "Britain and Ireland share wet, windy weather, but frost, daylight, and growing season change sharply from the south-west to the northern isles.",
    mapFocus: { lat: 54.6, lon: -4.2, zoom: 6 },
  },
  {
    id: "england",
    label: "England",
    shortLabel: "England",
    emergency: "999 or 112",
    urgent: "NHS 111",
    rescue: "Police task Mountain Rescue England and Wales. Coastguard and the RNLI cover the coast.",
    flood: "Environment Agency Floodline 0345 988 1188",
    weather: "Met Office weather warnings",
    hazards: [
      "Lowland floods, urban housing failures, and moorland exposure are the usual English emergencies.",
      "South-west and Cornwall coasts are mild and maritime, with treeless cliff, hedge, and gorse fuel rather than deep woodland.",
      "Check tide and swell before rock fishing or shore foraging.",
    ],
    growing: "Southern and western England can keep hardy leaves late. Northern and upland gardens need a shorter season, wind protection, and stored staples.",
    climate: "England runs from mild maritime Cornwall to colder northern uplands. Plan fuel and crops for the county you are in.",
    mapFocus: { lat: 52.6, lon: -1.8, zoom: 7 },
  },
  {
    id: "scotland",
    label: "Scotland",
    shortLabel: "Scotland",
    emergency: "999 or 112",
    urgent: "NHS 24 on 111",
    rescue: "Police Scotland tasks Scottish Mountain Rescue. HM Coastguard covers the coast.",
    flood: "SEPA flood warnings",
    weather: "Met Office warnings, with Highland wind, snow, and whiteout treated as life-threatening",
    hazards: [
      "Highland winter exposure and hypothermia can arrive while the glen still looks merely wet.",
      "Midges are a summer nuisance on still, damp evenings; cover up and use a net or repellent.",
      "Peat and heather can be emergency fuel where woodland is thin, used sparingly and never left smouldering.",
      "The Scottish Outdoor Access Code expects responsible access. Bothies are basic shelter, not hotels.",
    ],
    growing: "The Scottish growing season is shorter. Favour hardy potatoes, kale, and protected leaves, and expect wind on exposed coasts and islands.",
    climate: "Scotland is cooler, windier, and darker in winter than southern Britain. Daylight and heat are the limiting factors.",
    mapFocus: { lat: 57.2, lon: -4.2, zoom: 7 },
  },
  {
    id: "wales",
    label: "Wales",
    shortLabel: "Wales",
    emergency: "999 or 112",
    urgent: "NHS 111 Wales",
    rescue: "Police task Mountain Rescue. HM Coastguard covers the Welsh coast.",
    flood: "Natural Resources Wales flood warnings",
    weather: "Met Office warnings; wet upland weather can close paths quickly",
    hazards: [
      "Eryri and Bannau Brycheiniog hold cloud, rain, and wind even when the coast is merely damp.",
      "Slate tips, steep valleys, and coastal cliffs are poor ground for a rushed descent.",
      "Rivers in spate cut valley roads and footpaths after heavy rain.",
    ],
    growing: "Welsh gardens are often wet and windy. Raised beds, windbreaks, and hardy brassicas beat tender crops.",
    climate: "Wales is mild on the coast and much wetter in the uplands. Waterproofing matters more than summer heat.",
    mapFocus: { lat: 52.3, lon: -3.7, zoom: 8 },
  },
  {
    id: "ireland",
    label: "Ireland",
    shortLabel: "Ireland",
    emergency: "999 or 112",
    urgent: "HSE services in the Republic; NI Direct and GP out-of-hours in Northern Ireland",
    rescue: "Irish Coast Guard, RNLI, and Mountain Rescue Ireland. In Northern Ireland, police task mountain rescue and HM Coastguard.",
    flood: "Local authority and Met Éireann warnings; OPW flood information in the Republic",
    weather: "Met Éireann warnings in the Republic; Met Office warnings in Northern Ireland",
    hazards: [
      "The Atlantic coast brings swell, fog, and sudden weather from Kerry to Donegal and Antrim.",
      "Bog and peat are soft, wet ground. Stay on firm tracks and do not drive onto cutaway bog.",
      "Irish Grid references are the local map language. A latitude and longitude still works for rescue.",
    ],
    growing: "Ireland’s mild, damp climate suits potatoes, kale, and oats, with wind and blight as the main limits. Peat and turf are traditional fuels; burn them dry and ventilated.",
    climate: "Ireland is mild, wet, and windy, with fewer hard frosts than inland Britain and a long grass season.",
    mapFocus: { lat: 53.4, lon: -7.9, zoom: 7 },
  },
];

export function isRegionId(value: string): value is RegionId {
  return REGIONS.some((region) => region.id === value);
}

export function loadRegion(): RegionId {
  const value = loadJson<string>("region", "all");
  return isRegionId(value) ? value : "all";
}

export function saveRegion(region: RegionId) {
  saveJson("region", region);
}

export function regionProfile(id: RegionId) {
  return REGIONS.find((region) => region.id === id) ?? REGIONS[0];
}
