export interface WizardOption {
  id: string;
  label: string;
  next?: string;
  result?: string;
}

export interface WizardNode {
  id: string;
  prompt: string;
  help?: string;
  options: WizardOption[];
}

export interface WizardResult {
  id: string;
  title: string;
  urgency: "critical" | "high" | "routine";
  actions: string[];
  links: Array<{ href: string; label: string }>;
}

export const wizardNodes: WizardNode[] = [
  {
    id: "start",
    prompt: "What is your situation right now?",
    help: "Choose the closest match. If someone is dying in front of you, pick the life-threat option.",
    options: [
      { id: "bleed", label: "Severe bleeding or major trauma", result: "trauma" },
      { id: "breath", label: "Not breathing, choking, or drowning", result: "cpr" },
      { id: "coldheat", label: "Dangerous cold or heat illness", result: "coldheat" },
      { id: "lost", label: "Lost outdoors", next: "biome" },
      { id: "disaster", label: "Storm, quake, fire, or flood happening now", next: "disaster" },
      { id: "grid", label: "Power, water, or services are down", next: "grid" },
      { id: "nuclear", label: "Nuclear, fallout, or chemical hazard", result: "nuclear" },
      { id: "vehicle", label: "Stranded in a vehicle", next: "vehicle" },
      { id: "sick", label: "Outbreak, diarrhoea, or quarantine", result: "outbreak" },
    ],
  },
  {
    id: "biome",
    prompt: "Where are you lost?",
    options: [
      { id: "forest", label: "Temperate forest or hills", result: "lost-forest" },
      { id: "snow", label: "Snow, alpine, or whiteout", result: "lost-snow" },
      { id: "desert", label: "Desert or extreme heat", result: "lost-desert" },
      { id: "jungle", label: "Jungle or humid tropics", result: "lost-jungle" },
      { id: "sea", label: "Coast or open water", result: "lost-sea" },
    ],
  },
  {
    id: "disaster",
    prompt: "Which hazard is happening?",
    options: [
      { id: "quake", label: "Earthquake or tsunami risk", result: "quake" },
      { id: "wind", label: "Tornado or hurricane", result: "wind" },
      { id: "flood", label: "Flood or flash flood", result: "flood" },
      { id: "fire", label: "Wildfire or building fire", result: "fire" },
      { id: "winter", label: "Blizzard or ice storm", result: "winter" },
    ],
  },
  {
    id: "grid",
    prompt: "What is the main problem with the outage?",
    options: [
      { id: "home", label: "I am at home and the building is safe", result: "blackout" },
      { id: "water", label: "I have no safe drinking water", result: "water" },
      { id: "leave", label: "I may need to leave the city or get home", result: "urban" },
    ],
  },
  {
    id: "vehicle",
    prompt: "What kind of vehicle emergency?",
    options: [
      { id: "snowcar", label: "Stuck in snow or extreme cold", result: "car-cold" },
      { id: "hotcar", label: "Broken down in heat", result: "car-heat" },
      { id: "sink", label: "Vehicle is in water or sinking", result: "car-water" },
    ],
  },
];

export const wizardResults: WizardResult[] = [
  {
    id: "trauma",
    title: "Control bleeding and assess trauma",
    urgency: "critical",
    actions: [
      "Make the scene as safe as you can.",
      "Stop life-threatening bleeding with pressure, packing, or a tourniquet.",
      "Open the airway and check breathing.",
      "Keep the casualty warm and still. Evacuate.",
    ],
    links: [
      { href: "#/protocol/act-severe-bleeding", label: "Severe bleeding protocol" },
      { href: "#/guide/march-assessment", label: "MARCH assessment" },
    ],
  },
  {
    id: "cpr",
    title: "Airway and CPR now",
    urgency: "critical",
    actions: [
      "If choking and conscious, alternate back blows and thrusts.",
      "If unresponsive and not breathing normally, start CPR.",
      "Send someone for an AED and emergency help if any exists.",
    ],
    links: [
      { href: "#/protocol/act-cpr-choking", label: "CPR & choking protocol" },
      { href: "#/guide/cpr-airway", label: "Full CPR guide" },
    ],
  },
  {
    id: "coldheat",
    title: "Treat cold or heat emergency",
    urgency: "critical",
    actions: [
      "For cold: dry, insulate, protect from wind, handle gently.",
      "For heatstroke: cool immediately and evacuate.",
      "Do not give alcohol. Do not give drink to a confused casualty.",
    ],
    links: [
      { href: "#/protocol/act-cold-heat", label: "Hypothermia & heatstroke" },
      { href: "#/guide/heat-illness", label: "Heat illness guide" },
    ],
  },
  {
    id: "lost-forest",
    title: "Stop, shelter, and signal",
    urgency: "high",
    actions: [
      "Stop moving unless the site is dangerous.",
      "Build shelter and ground insulation before dark.",
      "Treat water. Signal with whistle, contrast, and fire if safe.",
    ],
    links: [
      { href: "#/playbook/lost-temperate", label: "Temperate forest playbook" },
      { href: "#/guide/signaling", label: "Signaling" },
    ],
  },
  {
    id: "lost-snow",
    title: "Get out of the wind and stay dry",
    urgency: "critical",
    actions: [
      "Stop in whiteout. Build wind shelter.",
      "Insulate from snow. Keep a vent in any snow cave.",
      "Melt snow for water. Watch for frostbite.",
    ],
    links: [
      { href: "#/playbook/lost-alpine", label: "Alpine playbook" },
      { href: "#/guide/snow-shelters", label: "Snow shelters" },
    ],
  },
  {
    id: "lost-desert",
    title: "Shade, water, and no midday march",
    urgency: "critical",
    actions: [
      "Create shade and rest through the hottest hours.",
      "Sip water. Do not drink urine or seawater.",
      "Signal and stay with a vehicle if you have one.",
    ],
    links: [
      { href: "#/playbook/lost-desert", label: "Desert playbook" },
      { href: "#/protocol/act-cold-heat", label: "Heatstroke protocol" },
    ],
  },
  {
    id: "lost-jungle",
    title: "Treat water and get off the wet ground",
    urgency: "high",
    actions: [
      "Treat all drinking water.",
      "Build a raised bed before dark.",
      "Protect skin and signal from a clearing.",
    ],
    links: [{ href: "#/playbook/lost-jungle", label: "Jungle playbook" }],
  },
  {
    id: "lost-sea",
    title: "Stay afloat, stay with wreckage, signal",
    urgency: "critical",
    actions: [
      "Get out of the water if you can.",
      "Do not drink seawater.",
      "Shade, rain collection, and signaling come next.",
    ],
    links: [
      { href: "#/playbook/lost-coastal", label: "Coast and ocean playbook" },
      { href: "#/guide/emergency-radio", label: "Emergency radio" },
    ],
  },
  {
    id: "quake",
    title: "Protect yourself, then check coast and gas",
    urgency: "critical",
    actions: [
      "Drop, Cover, and Hold On during shaking.",
      "After shaking, expect aftershocks and check for fire or gas.",
      "If the coast shook hard or long, move to high ground.",
    ],
    links: [
      { href: "#/protocol/act-storm-quake", label: "Storm & quake protocol" },
      { href: "#/playbook/tsunami", label: "Tsunami playbook" },
    ],
  },
  {
    id: "wind",
    title: "Shelter from wind and surge",
    urgency: "critical",
    actions: [
      "Tornado: lowest interior room, away from windows.",
      "Hurricane: evacuate surge zones; otherwise shelter inland from glass.",
      "The eye of a hurricane is not the end.",
    ],
    links: [{ href: "#/playbook/hurricane-tornado", label: "Hurricane & tornado" }],
  },
  {
    id: "flood",
    title: "Get to higher ground",
    urgency: "critical",
    actions: [
      "Leave rising water immediately.",
      "Do not walk or drive through floodwater.",
      "Treat any water that may be contaminated.",
    ],
    links: [{ href: "#/playbook/flood", label: "Flood playbook" }],
  },
  {
    id: "fire",
    title: "Leave early if wildfire threatens",
    urgency: "critical",
    actions: [
      "Evacuate when ordered or when smoke and fire threaten your route.",
      "Take medicines, documents, and pets.",
      "Do not drive through flames.",
    ],
    links: [{ href: "#/playbook/wildfire", label: "Wildfire playbook" }],
  },
  {
    id: "winter",
    title: "Stay put and heat safely",
    urgency: "high",
    actions: [
      "Stay indoors or with the vehicle.",
      "Heat one room. Never use charcoal indoors.",
      "Keep exhaust clear if running a vehicle for heat.",
    ],
    links: [
      { href: "#/playbook/blizzard", label: "Blizzard playbook" },
      { href: "#/guide/fire-safety", label: "Carbon monoxide safety" },
    ],
  },
  {
    id: "blackout",
    title: "Stabilise the household",
    urgency: "high",
    actions: [
      "Check people, medicines, and fridge time.",
      "Secure water while pressure remains.",
      "Light and heat safely. Get radio information.",
    ],
    links: [
      { href: "#/playbook/grid-down", label: "Grid-down playbook" },
      { href: "#/checklists/home-stockpile", label: "Home stockpile" },
    ],
  },
  {
    id: "water",
    title: "Find and treat water",
    urgency: "critical",
    actions: [
      "Use stored water first.",
      "Drain a water heater only after shutting off power or gas.",
      "Boil or bleach questionable water.",
    ],
    links: [
      { href: "#/protocol/act-water", label: "Emergency water protocol" },
      { href: "#/tools/water", label: "Water calculator" },
    ],
  },
  {
    id: "urban",
    title: "Decide stay or go",
    urgency: "high",
    actions: [
      "Leave only for fire, flood, structural danger, or a clear safer destination.",
      "If you must move, take water, documents, and a get-home plan.",
      "Avoid crowds and rumour.",
    ],
    links: [
      { href: "#/playbook/urban-crisis", label: "Urban crisis playbook" },
      { href: "#/checklists/get-home-bag", label: "Get-home bag" },
    ],
  },
  {
    id: "nuclear",
    title: "Get inside and stay shielded",
    urgency: "critical",
    actions: [
      "Enter the heaviest nearby building immediately.",
      "Go to the centre or basement. Stay sheltered.",
      "Remove outer clothing if you were outside after fallout arrived.",
    ],
    links: [
      { href: "#/protocol/act-fallout", label: "Fallout protocol" },
      { href: "#/playbook/nuclear-fallout", label: "Nuclear playbook" },
    ],
  },
  {
    id: "car-cold",
    title: "Stay with the vehicle and manage exhaust",
    urgency: "critical",
    actions: [
      "Stay with the vehicle unless shelter is close and visible.",
      "Clear the exhaust pipe before running the engine.",
      "Signal and keep moving inside the vehicle.",
    ],
    links: [{ href: "#/playbook/stranded-vehicle", label: "Stranded vehicle" }],
  },
  {
    id: "car-heat",
    title: "Shade and water, do not walk at noon",
    urgency: "critical",
    actions: [
      "Create shade. Stay with the vehicle if it is your best signal.",
      "Ration effort, not just water.",
      "Signal with mirror and bright cloth.",
    ],
    links: [{ href: "#/playbook/lost-desert", label: "Desert playbook" }],
  },
  {
    id: "car-water",
    title: "Escape the vehicle now",
    urgency: "critical",
    actions: [
      "Unbuckle and open windows immediately.",
      "Get everyone out and to the surface.",
      "Do not wait for the cabin to fill if a window still opens.",
    ],
    links: [{ href: "#/playbook/stranded-vehicle", label: "Submerged vehicle escape" }],
  },
  {
    id: "outbreak",
    title: "Isolate, hydrate, and watch danger signs",
    urgency: "high",
    actions: [
      "Separate the sick person if you can.",
      "Start oral rehydration for diarrhoea.",
      "Seek urgent care for breathing difficulty, confusion, or severe dehydration.",
    ],
    links: [
      { href: "#/playbook/pandemic", label: "Pandemic playbook" },
      { href: "#/guide/ors-recipe", label: "ORS recipe" },
    ],
  },
];
