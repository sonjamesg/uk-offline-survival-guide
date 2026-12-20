export type CalloutKind =
  | "critical"
  | "warning"
  | "step"
  | "tip"
  | "improvised"
  | "note";

export type Severity = "critical" | "high" | "routine";

export type DocKind =
  | "guide"
  | "playbook"
  | "protocol"
  | "plant"
  | "fungus"
  | "coast"
  | "medical"
  | "medicine"
  | "remedy"
  | "game"
  | "tool"
  | "manual"
  | "encyclopedia"
  | "wikibook"
  | "agency";

export interface Callout {
  kind: CalloutKind;
  title: string;
  text: string;
}

export interface TableBlock {
  headers: string[];
  rows: string[][];
}

export interface Section {
  heading: string;
  body?: string[];
  steps?: string[];
  bullets?: string[];
  callouts?: Callout[];
  table?: TableBlock;
  checklist?: string[];
  diagram?: string;
}

export interface Article {
  id: string;
  kind: "guide" | "playbook" | "protocol";
  domain: string;
  title: string;
  summary: string;
  severity: Severity;
  tags: string[];
  minutes: number;
  sections: Section[];
  related: string[];
}

export type PlantStatus = "edible" | "prepare" | "medicinal" | "toxic" | "deadly";

export type PlantCategory = "greens" | "berries" | "coastal" | "deadly";

export type PlantHabitat =
  | "hedgerow"
  | "woodland"
  | "moorland"
  | "coast"
  | "wasteland"
  | "urban"
  | "riverbank";

export type PlantBenefitTag =
  | "vitamin-c"
  | "minerals"
  | "first-aid"
  | "high-calorie"
  | "tea"
  | "hydration"
  | "cordage"
  | "tinder";

export interface PlantEntry {
  id: string;
  commonName: string;
  scientificName: string;
  wikiTitle: string;
  status: PlantStatus;
  category: PlantCategory;
  habitats: PlantHabitat[];
  months: number[];
  seasonNote: string;
  benefits: string[];
  benefitTags: PlantBenefitTag[];
  identification: string[];
  partsUsed: string;
  preparation: string;
  lookalikeIds: string[];
  lookalikeNotes: string[];
  warning: string;
}

export interface PlantImageMeta {
  id: string;
  file: string;
  sourceTitle: string;
  sourceUrl: string;
  artist: string;
  license: string;
  licenseUrl: string;
}

export type SpeciesImageMeta = PlantImageMeta;

export type FungusStatus = "edible" | "caution" | "toxic" | "deadly";

export interface FungusEntry {
  id: string;
  commonName: string;
  scientificName: string;
  wikiTitle: string;
  status: FungusStatus;
  months: number[];
  seasonNote: string;
  habitat: string;
  identification: string[];
  lookalikeIds: string[];
  lookalikeNotes: string[];
  preparation: string;
  warning: string;
}

export type MedicalCategory = "injury" | "emergency" | "illness" | "environment" | "bite";

export interface MedicalEntry {
  id: string;
  name: string;
  wikiTitle: string;
  category: MedicalCategory;
  severity: Severity;
  summary: string;
  lookFor: string[];
  whatToDo: string[];
  doNot: string[];
  callHelp: string;
  warning: string;
  relatedGuide?: string;
  imageQuery?: string;
}

export type MedicineCategory = "critical" | "chronic" | "infection" | "device";

export interface MedicineEntry {
  id: string;
  name: string;
  wikiTitle: string;
  category: MedicineCategory;
  severity: Severity;
  summary: string;
  whatItDoes: string;
  ifSupplyStops: string[];
  whatYouCanDo: string[];
  cannotReplace: string[];
  dangerSigns: string[];
  callHelp: string;
  warning: string;
  relatedGuide?: string;
}

export type CoastKind = "fish" | "shellfish";

export interface CoastEntry {
  id: string;
  commonName: string;
  scientificName: string;
  wikiTitle: string;
  kind: CoastKind;
  months: number[];
  seasonNote: string;
  habitat: string;
  marks: string;
  bait: string;
  identification: string[];
  legalSafety: string;
  preparation: string;
  lookalikeIds: string[];
  lookalikeNotes: string[];
  warning: string;
}

export interface LibraryChapter {
  id: string;
  title: string;
  text: string;
}

export interface LibraryVolume {
  id: string;
  title: string;
  author: string;
  year?: string;
  license: string;
  attribution: string;
  sourceUrl: string;
  kind: string;
  note?: string;
  chapters: LibraryChapter[];
}

export interface SearchDoc {
  id: string;
  title: string;
  kind: DocKind;
  domain: string;
  severity: Severity;
  href: string;
  summary: string;
  text: string;
  tags: string[];
}
