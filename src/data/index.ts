import type { Article, LibraryVolume, SearchDoc } from "./types";
import { protocols } from "./protocols";
import { medicineGuides } from "./medicine";
import { waterGuides } from "./water";
import { fireShelterGuides } from "./fire-shelter";
import { foodNavGuides } from "./food-nav";
import { plants } from "./plants";
import plantImages from "./plant-images.json";
import { fungi } from "./fungi";
import fungiImages from "./fungi-images.json";
import { coastSpecies } from "./coast";
import coastImages from "./coast-images.json";
import { playbooks } from "./playbooks";
import { selfSufficiencyGuides } from "./selfsufficiency";
import { checklists } from "./checklists";
import { ukGuides } from "./uk";
import { coastalGuides, cornwallGuides } from "./coastal";
import { sanitationGuides } from "./sanitation";
import { winterGuides } from "./winter";
import { securityGuides } from "./security";
import { homesteadGuides } from "./homestead";
import { catastropheGuides } from "./catastrophe";
import { freshwaterSpecies } from "./freshwater";
import freshwaterImages from "./freshwater-images.json";
import { cookingGuides } from "./cooking";
import { growingGuides } from "./growing";
import { storageGuides } from "./storage";
import { storageFoods } from "./storage-foods";
import { seawaterGuides } from "./seawater";
import { commsGuides } from "./comms";
import { v5Guides } from "./v5-guides";
import { radioGuides } from "./radio-guides";
import { v6Guides, v6Sections } from "./v6";
import { remedies, ailmentLabel } from "./remedies";
import { boardGames, cardGames, riddles, spokenGames } from "./games";
import { medicalLibrary } from "./medical";
import { GRID_DOWN } from "./gridDown";
import { prolongedCareGuide } from "./prolongedCare";
import medicalImages from "./medical-images.json";
import { medicineLibrary } from "./medicines";
import medicineImages from "./medicine-images.json";

export { plants, fungi, coastSpecies, freshwaterSpecies, checklists, protocols, playbooks };
export { plantImages, fungiImages, coastImages, freshwaterImages, medicalImages, medicineImages };
export { medicalLibrary, medicineLibrary };
export { coastalGuides, cornwallGuides, cookingGuides, growingGuides, storageGuides, storageFoods, seawaterGuides };
export { sanitationGuides, winterGuides, securityGuides, homesteadGuides, catastropheGuides };
export { v5Guides, radioGuides, remedies, v6Guides, v6Sections };
export { boardGames, cardGames, riddles, spokenGames };

export const guides: Article[] = [
  ...medicineGuides,
  ...waterGuides,
  ...fireShelterGuides,
  ...foodNavGuides,
  ...selfSufficiencyGuides,
  ...ukGuides,
  ...coastalGuides,
  ...cookingGuides,
  ...growingGuides,
  ...storageGuides,
  ...seawaterGuides,
  ...commsGuides,
  ...sanitationGuides,
  ...winterGuides,
  ...securityGuides,
  ...homesteadGuides,
  ...catastropheGuides,
  ...v5Guides,
  ...radioGuides,
  ...v6Guides,
  prolongedCareGuide,
];

export const allArticles: Article[] = [...protocols, ...guides, ...playbooks];

export const domains = [
  { id: "medicine", title: "Emergency Medicine", blurb: "Injury, illness, insulin, and what to do when medicines run out." },
  { id: "water", title: "Water", blurb: "Find, treat, and store water, including UK loft tanks." },
  { id: "fire", title: "Fire", blurb: "Wet British wood, ignition, and carbon monoxide safety." },
  { id: "shelter", title: "Shelter", blurb: "Stay warm and dry in UK wind, rain, and snow." },
  { id: "food", title: "Food & Foraging", blurb: "UK wild plants, fungi, coast, and deadly lookalikes." },
  { id: "navigation", title: "Navigation & Signalling", blurb: "OS and Irish grids, rescue, off-grid radio, and being found." },
  { id: "selfsufficiency", title: "Self-Sufficiency", blurb: "Garden, portable solar, cordage, field tools, community." },
  { id: "coastal", title: "Coastal & Regional", blurb: "UK and Ireland coasts, tides, baits, and regional hazards." },
  { id: "sanitation", title: "Sanitation & Hygiene", blurb: "Twin-bucket toilets, soap, laundry, care hygiene, and pest-proof stores." },
  { id: "winter", title: "Winter Without Power", blurb: "One-room heat, carbon monoxide rules, and freeze-proof plumbing." },
  { id: "security", title: "Security & Barter", blurb: "Door hardening, light discipline, trade goods, and street mutual aid." },
  { id: "scenarios", title: "Extreme Scenarios", blurb: "Fallout, chemical smoke, floods, heatwave, and bug-in or bug-out." },
  { id: "cooking", title: "Zero-Power Cooking", blurb: "Fuel, clay and pit ovens, rocket stoves, haybox, and cold food." },
  { id: "growing", title: "Survival Crops", blurb: "Fast calories, with notes for each UK and Irish region." },
  { id: "storage", title: "Food Storage", blurb: "Long-life staples, Mylar, canning, and UK bulk buying." },
  { id: "playbooks", title: "Scenario Playbooks", blurb: "What to do in a named crisis." },
] as const;

const libraryModules = import.meta.glob<{ default: LibraryVolume }>("./library/*.json", {
  eager: true,
});

const DEMOTED_LIBRARY = /^(ready-|nws-|wikibooks-outdoor-survival-water-in-the-desert)/;

export const library: LibraryVolume[] = Object.entries(libraryModules)
  .filter(([path]) => !path.endsWith("catalog.json") && !path.endsWith("ingest-report.json"))
  .map(([, mod]) => mod.default)
  .filter((doc) => doc && Array.isArray(doc.chapters))
  .filter((doc) => !DEMOTED_LIBRARY.test(doc.id))
  .sort((a, b) => a.title.localeCompare(b.title));

export function articleText(article: Article): string {
  return article.sections
    .map((section) =>
      [
        section.heading,
        ...(section.body ?? []),
        ...(section.steps ?? []),
        ...(section.bullets ?? []),
        ...(section.checklist ?? []),
        ...(section.callouts ?? []).map((c) => `${c.title} ${c.text}`),
        ...(section.table
          ? [...section.table.headers, ...section.table.rows.flat()]
          : []),
      ].join(" "),
    )
    .join(" ");
}

export function buildSearchDocs(): SearchDoc[] {
  const docs: SearchDoc[] = [];

  for (const article of allArticles) {
    const href =
      article.kind === "protocol"
        ? `#/protocol/${article.id}`
        : article.kind === "playbook"
          ? `#/playbook/${article.id}`
          : `#/guide/${article.id}`;
    docs.push({
      id: article.id,
      title: article.title,
      kind: article.kind,
      domain: article.domain,
      severity: article.severity,
      href,
      summary: article.summary,
      text: articleText(article),
      tags: article.tags,
    });
  }

  for (const plant of plants) {
    docs.push({
      id: plant.id,
      title: plant.commonName,
      kind: "plant",
      domain: "food",
      severity: plant.status === "deadly" || plant.status === "toxic" ? "critical" : "routine",
      href: `#/plants/${plant.id}`,
      summary: `${plant.scientificName}. ${plant.habitats.join(", ")}`,
      text: [
        plant.scientificName,
        plant.seasonNote,
        plant.partsUsed,
        plant.preparation,
        plant.warning,
        ...plant.identification,
        ...plant.benefits,
        ...plant.lookalikeNotes,
        ...plant.habitats,
      ].join(" "),
      tags: [plant.status, plant.category, ...plant.benefitTags, ...plant.habitats, "plant", "foraging", "uk"],
    });
  }

  for (const fungus of fungi) {
    docs.push({
      id: fungus.id,
      title: fungus.commonName,
      kind: "fungus",
      domain: "food",
      severity: fungus.status === "deadly" || fungus.status === "toxic" ? "critical" : "high",
      href: `#/fungi/${fungus.id}`,
      summary: `${fungus.scientificName}. ${fungus.habitat}`,
      text: [
        fungus.scientificName,
        fungus.habitat,
        fungus.seasonNote,
        fungus.preparation,
        fungus.warning,
        ...fungus.identification,
        ...fungus.lookalikeNotes,
      ].join(" "),
      tags: [fungus.status, "fungus", "mushroom", "foraging", "uk"],
    });
  }

  for (const species of coastSpecies) {
    docs.push({
      id: species.id,
      title: species.commonName,
      kind: "coast",
      domain: "coastal",
      severity: "routine",
      href: `#/coast/${species.id}`,
      summary: `${species.scientificName}. ${species.marks}`,
      text: [
        species.scientificName,
        species.habitat,
        species.marks,
        species.bait,
        species.seasonNote,
        species.legalSafety,
        species.preparation,
        species.warning,
        ...species.identification,
        ...species.lookalikeNotes,
      ].join(" "),
      tags: [species.kind, "cornwall", "newquay", "fishing", "shellfish", "coast"],
    });
  }

  for (const species of freshwaterSpecies) {
    docs.push({
      id: `freshwater-${species.id}`,
      title: species.commonName,
      kind: "coast",
      domain: "food",
      severity: species.id === "european-eel" || species.id === "signal-crayfish" ? "high" : "routine",
      href: `#/freshwater/${species.id}`,
      summary: `${species.scientificName}. ${species.marks}`,
      text: [
        species.scientificName,
        species.habitat,
        species.marks,
        species.bait,
        species.seasonNote,
        species.legalSafety,
        species.preparation,
        species.warning,
        ...species.identification,
        ...species.lookalikeNotes,
      ].join(" "),
      tags: [species.kind, "freshwater", "fishing", "river", "canal", "uk", "ireland"],
    });
  }

  for (const entry of medicalLibrary) {
    docs.push({
      id: `medical-${entry.id}`,
      title: entry.name,
      kind: "medical",
      domain: "medicine",
      severity: entry.severity,
      href: `#/medical/${entry.id}`,
      summary: entry.summary,
      text: [
        entry.summary,
        entry.callHelp,
        entry.warning,
        ...entry.lookFor,
        ...entry.whatToDo,
        ...entry.doNot,
        ...(GRID_DOWN[entry.id]
          ? [
              ...GRID_DOWN[entry.id].position,
              ...GRID_DOWN[entry.id].handsOn,
              ...GRID_DOWN[entry.id].monitor,
              ...GRID_DOWN[entry.id].doNot,
              ...GRID_DOWN[entry.id].move,
            ]
          : []),
      ].join(" "),
      tags: [entry.category, entry.severity, "medical", "first aid", "illness", "injury", "uk", "grid down", "no ambulance"],
    });
  }

  for (const entry of medicineLibrary) {
    docs.push({
      id: `medicine-${entry.id}`,
      title: entry.name,
      kind: "medicine",
      domain: "medicine",
      severity: entry.severity,
      href: `#/medicines/${entry.id}`,
      summary: entry.summary,
      text: [
        entry.whatItDoes,
        entry.summary,
        entry.callHelp,
        entry.warning,
        ...entry.ifSupplyStops,
        ...entry.whatYouCanDo,
        ...entry.cannotReplace,
        ...entry.dangerSigns,
      ].join(" "),
      tags: [entry.category, entry.severity, "medicine", "pharmacy", "prescription", "insulin", "uk"],
    });
  }

  for (const food of storageFoods) {
    docs.push({
      id: `storage-${food.id}`,
      title: food.name,
      kind: "guide",
      domain: "storage",
      severity: "routine",
      href: "#/storage/foods",
      summary: `${food.shelfLife}. ${food.caloriesPerKg} kcal/kg.`,
      text: `${food.name} ${food.shelfLife} ${food.caloriesPerKg} ${food.storage} ${food.notes}`,
      tags: [food.category, "food storage", "stockpile", "uk"],
    });
  }

  for (const list of checklists) {
    docs.push({
      id: list.id,
      title: list.title,
      kind: "tool",
      domain: "tools",
      severity: "routine",
      href: `#/checklists/${list.id}`,
      summary: list.summary,
      text: list.items.map((item) => `${item.category} ${item.label}`).join(" "),
      tags: ["checklist", "gear"],
    });
  }

  const tools = [
    ["water-tool", "Water Purification Calculator", "#/tools/water", "bleach boiling altitude hydration"],
    ["morse-tool", "Morse Code Signaler", "#/tools/morse", "morse sos flashlight"],
    ["knots-tool", "Knot & Lashing Guide", "#/tools/knots", "bowline clove hitch lashing"],
    ["wizard-tool", "Scenario Decision Wizard", "#/tools/wizard", "what is your situation triage"],
    ["vault-tool", "Field Notes & Offline Vault", "#/vault", "notes rally radio backup"],
    ["map-tool", "UK & Ireland Tactical Map", "#/map", "offline map pins grid reference distance bearing"],
    ["ration-tool", "Food & Water Ration Calculator", "#/tools/ration", "stockpile rice pasta oats tins litres kcal how long will my stock last"],
    ["sun-tool", "Sun, Daylight, Moon & Tide Estimator", "#/tools/sun", "sunrise sunset solar noon daylight moon spring neap tide true south"],
    ["cpr-tool", "CPR Metronome & Casualty Timers", "#/tools/cpr", "cpr 110 bpm tourniquet vitals avpu pulse breathing"],
    ["convert-tool", "Field Units & OS Grid Converter", "#/tools/convert", "celsius fahrenheit miles gallons psi bar os grid irish grid"],
    ["family-card", "Print 1-Page Family Emergency Card", "#/family-card", "print family contacts blood type allergies rally pmr446 3-3-3 grid"],
    ["survival-pack", "All-Scenarios Survival Pack", "#/survival", "childbirth dental veterinary vehicle water preservation seed weather navigation electrics morale"],
    ["radio-hub", "FM AM and Long-Wave Radio", "#/radio", "fm am lw radio repair crystal radio dipole ferrite aerial signal boost"],
    ["remedies-hub", "Natural and Herbal Remedies", "#/remedies", "infusion decoction poultice salve tincture oxymel herbal remedy"],
    ["games-hub", "Entertainment and Games", "#/games", "riddles card games chess draughts charades morale children"],
    ["essentials-hub", "UK and Ireland Survival Encyclopedia", "#/essentials", "cordage cob forge seaweed tracks weever shutoffs braille pemmican"],
    ...v6Sections.map((section) => [
      `essentials-${section.id}`,
      section.title,
      `#/essentials/${section.id}`,
      section.blurb,
    ] as const),
  ];

  for (const [id, title, href, text] of tools) {
    docs.push({
      id,
      title,
      kind: "tool",
      domain: "tools",
      severity: "routine",
      href,
      summary: text,
      text,
      tags: ["tool"],
    });
  }

  for (const remedy of remedies) {
    const plantNames = remedy.plantIds.map((id) => plants.find((plant) => plant.id === id)?.commonName ?? id);
    docs.push({
      id: `remedy-${remedy.id}`,
      title: remedy.name,
      kind: "remedy",
      domain: "medicine",
      severity: "routine",
      href: `#/remedies/${remedy.id}`,
      summary: remedy.preparation,
      text: [
        remedy.preparation,
        remedy.dose,
        remedy.cautions,
        remedy.contraindications,
        remedy.redFlags,
        ...plantNames,
        ...remedy.ailments.map((id) => ailmentLabel[id]),
      ].join(" "),
      tags: ["remedy", "herbal", ...remedy.ailments, ...plantNames],
    });
  }

  for (const game of spokenGames) {
    docs.push({
      id: `game-${game.id}`,
      title: game.title,
      kind: "game",
      domain: "morale",
      severity: "routine",
      href: `#/games/spoken/${game.id}`,
      summary: game.players,
      text: `${game.players} ${game.rules.join(" ")} ${game.example}`,
      tags: ["game", "spoken", "morale", "children"],
    });
  }

  for (const game of cardGames) {
    docs.push({
      id: `game-${game.id}`,
      title: game.title,
      kind: "game",
      domain: "morale",
      severity: "routine",
      href: `#/games/cards/${game.id}`,
      summary: game.setup,
      text: `${game.players} ${game.setup} ${game.rules.join(" ")} ${game.scoring}`,
      tags: ["game", "cards", "morale"],
    });
  }

  for (const game of boardGames) {
    docs.push({
      id: `game-${game.id}`,
      title: game.title,
      kind: "game",
      domain: "morale",
      severity: "routine",
      href: `#/games/boards/${game.id}`,
      summary: game.rules[0] ?? game.title,
      text: game.rules.join(" "),
      tags: ["game", "board", "paper", "morale"],
    });
  }

  for (const riddle of riddles) {
    docs.push({
      id: `riddle-${riddle.id}`,
      title: riddle.question,
      kind: "game",
      domain: "morale",
      severity: "routine",
      href: "#/games/riddles",
      summary: riddle.kind,
      text: `${riddle.question} ${riddle.answer}`,
      tags: ["riddle", riddle.kind, "puzzle", "morale"],
    });
  }

  for (const volume of library) {
    for (const chapter of volume.chapters) {
      docs.push({
        id: `${volume.id}:${chapter.id}`,
        title: `${volume.title}: ${chapter.title}`,
        kind: (volume.kind as SearchDoc["kind"]) || "manual",
        domain: "library",
        severity: "routine",
        href: `#/library/${volume.id}/${chapter.id}`,
        summary: volume.attribution,
        text: chapter.text.slice(0, 8000),
        tags: [volume.author, volume.license, "library", "manual"],
      });
    }
  }

  return docs;
}

export function findArticle(id: string): Article | undefined {
  return allArticles.find((article) => article.id === id);
}

export const corpusStats = {
  guides: guides.length,
  playbooks: playbooks.length,
  protocols: protocols.length,
  plants: plants.length,
  remedies: remedies.length,
  games: spokenGames.length + cardGames.length + boardGames.length + riddles.length,
  fungi: fungi.length,
  coast: coastSpecies.length,
  freshwater: freshwaterSpecies.length,
  medical: medicalLibrary.length,
  medicines: medicineLibrary.length,
  manuals: library.length,
  chapters: library.reduce((sum, volume) => sum + volume.chapters.length, 0),
};
