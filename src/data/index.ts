import type { Article, LibraryVolume, SearchDoc } from "./types";
import { protocols } from "./protocols";
import { medicineGuides } from "./medicine";
import { waterGuides } from "./water";
import { fireShelterGuides } from "./fire-shelter";
import { foodNavGuides, plants } from "./food-nav";
import { playbooks } from "./playbooks";
import { selfSufficiencyGuides } from "./selfsufficiency";
import { checklists } from "./checklists";

export { plants, checklists, protocols, playbooks };

export const guides: Article[] = [
  ...medicineGuides,
  ...waterGuides,
  ...fireShelterGuides,
  ...foodNavGuides,
  ...selfSufficiencyGuides,
];

export const allArticles: Article[] = [...protocols, ...guides, ...playbooks];

export const domains = [
  { id: "medicine", title: "Emergency Medicine", blurb: "Trauma, illness, and field care." },
  { id: "water", title: "Water", blurb: "Find, filter, disinfect, and store." },
  { id: "fire", title: "Fire", blurb: "Ignition, wet weather, and safety." },
  { id: "shelter", title: "Shelter", blurb: "Site, build, and stay warm or cool." },
  { id: "food", title: "Food & Foraging", blurb: "Edibility, traps, and preservation." },
  { id: "navigation", title: "Navigation & Signaling", blurb: "Find direction and be found." },
  { id: "selfsufficiency", title: "Self-Sufficiency", blurb: "Garden, power, cordage, community." },
  { id: "playbooks", title: "Scenario Playbooks", blurb: "What to do in a named crisis." },
] as const;

const libraryModules = import.meta.glob<{ default: LibraryVolume }>("./library/*.json", {
  eager: true,
});

export const library: LibraryVolume[] = Object.entries(libraryModules)
  .filter(([path]) => !path.endsWith("catalog.json") && !path.endsWith("ingest-report.json"))
  .map(([, mod]) => mod.default)
  .filter((doc) => doc && Array.isArray(doc.chapters))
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
      severity: plant.edibility === "deadly" || plant.edibility === "toxic" ? "critical" : "routine",
      href: `#/plants/${plant.id}`,
      summary: `${plant.scientificName}. ${plant.habitat}`,
      text: [
        plant.scientificName,
        plant.habitat,
        plant.edibleParts,
        plant.preparation,
        plant.warning,
        ...plant.identification,
        ...plant.lookalikes,
      ].join(" "),
      tags: [plant.edibility, ...plant.regions, "plant", "foraging"],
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
  manuals: library.length,
  chapters: library.reduce((sum, volume) => sum + volume.chapters.length, 0),
};
