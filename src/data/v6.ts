import { v6CraftGuides } from "./v6-craft";
import { v6FieldGuides } from "./v6-field";
import { v6FoodGuides } from "./v6-food";
import { v6MedicalGuides } from "./v6-medical";
import { v6ReferenceGuides } from "./v6-reference";

export const v6Guides = [
  ...v6CraftGuides,
  ...v6FoodGuides,
  ...v6FieldGuides,
  ...v6MedicalGuides,
  ...v6ReferenceGuides,
];

export const v6Sections = [
  {
    id: "craft",
    title: "Craft, Building & Homestead",
    blurb: "Cordage, baskets, earth walls, joinery, forge work, leather, lamps, charcoal, carving, and dyes.",
    ids: v6CraftGuides.map((article) => article.id),
  },
  {
    id: "food",
    title: "Food, Dairy, Baking & Pantry",
    blurb: "Sourdough, dairy, vinegar, rations, acorn flour, sprouts, bees, seaweed, butchery, and a solar dryer.",
    ids: v6FoodGuides.map((article) => article.id),
  },
  {
    id: "field",
    title: "Wildlife, Tracking, Water & Fieldcraft",
    blurb: "Tracks, birds, hazards, river crossings, bog and ice, hills, wells, water tricks, firecraft, and trees.",
    ids: v6FieldGuides.map((article) => article.id),
  },
  {
    id: "medical",
    title: "Medical, Trauma & Special Needs",
    blurb: "Splints and carries, eyes and ears, burns and cold injury, isolation, chronic illness, wounds, and poisoning.",
    ids: v6MedicalGuides.map((article) => article.id),
  },
  {
    id: "reference",
    title: "Reference Tables, Codes & Rebuild",
    blurb: "Radio bands, signals, BSL and Braille, formulas, conversions, stars, shutoffs, documents, kits, and group rules.",
    ids: v6ReferenceGuides.map((article) => article.id),
  },
] as const;
