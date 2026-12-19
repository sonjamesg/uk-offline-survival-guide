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
import { cornwallGuides } from "./cornwall";
import { cookingGuides } from "./cooking";
import { growingGuides } from "./growing";
import { storageGuides } from "./storage";
import { storageFoods } from "./storage-foods";
import { seawaterGuides } from "./seawater";
import { commsGuides } from "./comms";
import { medicalLibrary } from "./medical";
import medicalImages from "./medical-images.json";
import { medicineLibrary } from "./medicines";
import medicineImages from "./medicine-images.json";

export { plants, fungi, coastSpecies, checklists, protocols, playbooks };
export { plantImages, fungiImages, coastImages, medicalImages, medicineImages };
export { medicalLibrary, medicineLibrary };
export { cornwallGuides, cookingGuides, growingGuides, storageGuides, storageFoods, seawaterGuides };

export const guides: Article[] = [
  ...medicineGuides,
  ...waterGuides,
  ...fireShelterGuides,
  ...foodNavGuides,
  ...selfSufficiencyGuides,
  ...ukGuides,
  ...cornwallGuides,
  ...cookingGuides,
  ...growingGuides,
  ...storageGuides,
  ...seawaterGuides,
  ...commsGuides,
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
  { id: "cornwall", title: "Coastal & Regional", blurb: "UK and Ireland coasts, tides, baits, and regional hazards." },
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
      domain: "cornwall",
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
      ].join(" "),
      tags: [entry.category, entry.severity, "medical", "first aid", "illness", "injury", "uk"],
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
  ] as const;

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
  fungi: fungi.length,
  coast: coastSpecies.length,
  medical: medicalLibrary.length,
  medicines: medicineLibrary.length,
  manuals: library.length,
  chapters: library.reduce((sum, volume) => sum + volume.chapters.length, 0),
};
