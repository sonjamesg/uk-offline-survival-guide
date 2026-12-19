#!/usr/bin/env node
/**
 * Survival-DB build-time ingestion.
 *
 * Fetches public-domain and open-license survival references, cleans them,
 * and writes structured JSON into src/data/library/. Unreachable sources are
 * recorded and skipped so the rest of the library still builds.
 *
 * Usage: node scripts/scrape-sources.mjs
 */

import { mkdir, writeFile, readFile, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "src/data/library");
const UA =
  "SurvivalDB/1.0 (offline survival encyclopedia; educational build-time ingest; +https://localhost)";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchText(url, { timeoutMs = 45000, accept = "*/*" } = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        "User-Agent": UA,
        Accept: accept,
      },
      redirect: "follow",
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} for ${url}`);
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchJson(url) {
  const text = await fetchText(url, { accept: "application/json" });
  return JSON.parse(text);
}

function decodeEntities(text) {
  return text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) =>
      String.fromCharCode(parseInt(n, 16)),
    );
}

function stripHtml(html) {
  let text = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ");
  const main =
    text.match(/<main[\s\S]*?<\/main>/i)?.[0] ||
    text.match(/<article[\s\S]*?<\/article>/i)?.[0] ||
    text.match(/id="mw-content-text"[\s\S]*$/i)?.[0] ||
    text;
  text = main
    .replace(/<\/(p|div|h[1-6]|li|tr|section|article)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<li[^>]*>/gi, "\n• ")
    .replace(/<[^>]+>/g, " ");
  return decodeEntities(text);
}

function cleanWhitespace(text) {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function cleanOcr(text) {
  let t = text.replace(/\r\n/g, "\n").replace(/\f/g, "\n");
  t = t.replace(/(\w)-\n(\w)/g, "$1$2");
  t = t.replace(/[ \t]+\n/g, "\n");
  // Drop obvious scan noise lines that are mostly punctuation.
  t = t
    .split("\n")
    .filter((line) => {
      const s = line.trim();
      if (!s) return true;
      const letters = (s.match(/[A-Za-z]/g) || []).length;
      if (s.length > 8 && letters / s.length < 0.35) return false;
      return true;
    })
    .join("\n");
  return cleanWhitespace(t);
}

function stripGutenberg(text) {
  const start = text.search(/\*\*\*\s*START OF (THE|THIS) PROJECT GUTENBERG/i);
  const end = text.search(/\*\*\*\s*END OF (THE|THIS) PROJECT GUTENBERG/i);
  let body = text;
  if (start >= 0) {
    const nl = text.indexOf("\n", start);
    body = text.slice(nl + 1);
  }
  if (end >= 0) {
    const endInBody = body.search(/\*\*\*\s*END OF (THE|THIS) PROJECT GUTENBERG/i);
    if (endInBody >= 0) body = body.slice(0, endInBody);
  }
  return cleanWhitespace(body);
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function splitByHeadings(text, headingRe, { minChars = 280, maxChars = 18000 } = {}) {
  const lines = text.split("\n");
  const chapters = [];
  let current = { title: "Front matter", lines: [] };

  const pushCurrent = () => {
    const body = cleanWhitespace(current.lines.join("\n"));
    if (body.length >= minChars) {
      chapters.push({ title: current.title, text: body });
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (headingRe.test(trimmed) && trimmed.length < 120) {
      pushCurrent();
      current = { title: trimmed.replace(/\s+/g, " "), lines: [] };
    } else {
      current.lines.push(line);
    }
  }
  pushCurrent();

  // If heading detection failed, chunk by size so the reader still works.
  if (chapters.length < 2) {
    return chunkText(text, maxChars);
  }

  const expanded = [];
  for (const ch of chapters) {
    if (ch.text.length <= maxChars) {
      expanded.push(ch);
      continue;
    }
    const parts = chunkText(ch.text, maxChars);
    parts.forEach((part, i) => {
      expanded.push({
        title: parts.length > 1 ? `${ch.title} (${i + 1}/${parts.length})` : ch.title,
        text: part.text,
      });
    });
  }
  return expanded;
}

function chunkText(text, maxChars) {
  const paras = cleanWhitespace(text).split(/\n\n+/);
  const chunks = [];
  let buf = "";
  let n = 1;
  for (const p of paras) {
    if ((buf + "\n\n" + p).length > maxChars && buf) {
      chunks.push({ title: `Section ${n++}`, text: buf.trim() });
      buf = p;
    } else {
      buf = buf ? `${buf}\n\n${p}` : p;
    }
  }
  if (buf.trim()) chunks.push({ title: `Section ${n}`, text: buf.trim() });
  return chunks;
}

function capText(text, max = 120000) {
  if (text.length <= max) return text;
  return `${text.slice(0, max)}\n\n[Excerpt truncated for the offline bundle. Consult the cited source for the remainder.]`;
}

async function writeJson(path, data) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, JSON.stringify(data, null, 2) + "\n", "utf8");
}

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  sources: [],
};

function record(entry) {
  report.sources.push(entry);
  const mark = entry.ok ? "OK " : "SKIP";
  console.log(`${mark}  ${entry.id}  ${entry.detail || ""}`);
}

async function ingestGutenberg(book) {
  const urls = [
    `https://www.gutenberg.org/cache/epub/${book.id}/pg${book.id}.txt`,
    `https://www.gutenberg.org/files/${book.id}/${book.id}-0.txt`,
    `https://www.gutenberg.org/ebooks/${book.id}.txt.utf-8`,
  ];
  let lastErr = "";
  for (const url of urls) {
    try {
      const raw = await fetchText(url);
      if (raw.length < 2000 || /Access Denied/i.test(raw.slice(0, 200))) {
        throw new Error("response too small or blocked");
      }
      const body = stripGutenberg(raw);
      const chapters = splitByHeadings(
        body,
        /^(CHAPTER|Chapter|PART|Part|SECTION)\b.{0,80}$|^(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX)\.\s+\S/,
      ).map((ch, i) => ({
        id: `${book.slug}-${i + 1}`,
        title: ch.title,
        text: capText(ch.text, 24000),
      }));
      const doc = {
        id: book.slug,
        title: book.title,
        author: book.author,
        year: book.year,
        license: "Public domain (Project Gutenberg)",
        attribution: `Project Gutenberg eBook #${book.id}. ${book.author}, ${book.title}${book.year ? ` (${book.year})` : ""}.`,
        sourceUrl: `https://www.gutenberg.org/ebooks/${book.id}`,
        retrievedFrom: url,
        kind: "manual",
        chapters,
      };
      await writeJson(join(OUT, `${book.slug}.json`), doc);
      record({
        id: book.slug,
        ok: true,
        detail: `${chapters.length} chapters, ${body.length} chars`,
        url,
      });
      return doc;
    } catch (err) {
      lastErr = err instanceof Error ? err.message : String(err);
    }
  }
  record({ id: book.slug, ok: false, detail: lastErr });
  return null;
}

async function ingestArchiveText(item) {
  try {
    const raw = await fetchText(item.url, { timeoutMs: 60000 });
    if (raw.length < 4000) throw new Error("archive text too small");
    const body = cleanOcr(raw);
    const chapters = splitByHeadings(body, item.headingRe, {
      minChars: 400,
      maxChars: 16000,
    }).map((ch, i) => ({
      id: `${item.slug}-${i + 1}`,
      title: ch.title,
      text: capText(ch.text, 20000),
    }));
    const doc = {
      id: item.slug,
      title: item.title,
      author: item.author,
      year: item.year,
      license: item.license,
      attribution: item.attribution,
      sourceUrl: item.sourceUrl,
      retrievedFrom: item.url,
      kind: "manual",
      note: item.note,
      chapters,
    };
    await writeJson(join(OUT, `${item.slug}.json`), doc);
    record({
      id: item.slug,
      ok: true,
      detail: `${chapters.length} chapters, ${body.length} chars`,
      url: item.url,
    });
    return doc;
  } catch (err) {
    record({
      id: item.slug,
      ok: false,
      detail: err instanceof Error ? err.message : String(err),
      url: item.url,
    });
    return null;
  }
}

async function wikiExtract(langHost, title) {
  const api = `https://${langHost}/w/api.php`;
  const params = new URLSearchParams({
    action: "query",
    prop: "extracts|info",
    explaintext: "1",
    exsectionformat: "plain",
    inprop: "url",
    redirects: "1",
    format: "json",
    titles: title,
  });
  const data = await fetchJson(`${api}?${params.toString()}`);
  const page = Object.values(data.query.pages)[0];
  if (!page || page.missing !== undefined) {
    throw new Error(`missing page ${title}`);
  }
  const extract = cleanWhitespace(page.extract || "");
  if (extract.length < 400) throw new Error(`extract too short for ${title}`);
  return {
    title: page.title,
    url: page.fullurl || `https://${langHost}/wiki/${encodeURIComponent(title)}`,
    extract: capText(extract, 60000),
  };
}

function wikiChapters(extract, slug) {
  // Wikipedia plaintext extracts use blank-line separated headings poorly;
  // split on lines that look like section titles (short, no ending period).
  const lines = extract.split("\n");
  const chapters = [];
  let current = { title: "Overview", lines: [] };
  const flush = () => {
    const text = cleanWhitespace(current.lines.join("\n"));
    if (text.length >= 200) chapters.push({ title: current.title, text });
  };
  for (const line of lines) {
    const t = line.trim();
    const looksHeading =
      t.length > 2 &&
      t.length < 80 &&
      !/[.!?]$/.test(t) &&
      /^[A-Z0-9]/.test(t) &&
      current.lines.join("").length > 80;
    if (looksHeading && t.split(" ").length <= 10) {
      flush();
      current = { title: t, lines: [] };
    } else {
      current.lines.push(line);
    }
  }
  flush();
  const usable = chapters.length ? chapters : [{ title: "Article", text: extract }];
  return usable.map((ch, i) => ({
    id: `${slug}-${i + 1}`,
    title: ch.title,
    text: capText(ch.text, 18000),
  }));
}

async function ingestWikiBatch(host, items, license, kind) {
  const docs = [];
  for (const item of items) {
    try {
      await sleep(120);
      const page = await wikiExtract(host, item.title);
      const slug = item.slug;
      const doc = {
        id: slug,
        title: page.title,
        author: host.includes("wikibooks") ? "Wikibooks contributors" : "Wikipedia contributors",
        license,
        attribution: `${page.title}. ${host}. ${license}. Retrieved for offline bundling.`,
        sourceUrl: page.url,
        kind,
        chapters: wikiChapters(page.extract, slug),
      };
      await writeJson(join(OUT, `${slug}.json`), doc);
      docs.push(doc);
      record({
        id: slug,
        ok: true,
        detail: `${doc.chapters.length} sections, ${page.extract.length} chars`,
        url: page.url,
      });
    } catch (err) {
      record({
        id: item.slug,
        ok: false,
        detail: err instanceof Error ? err.message : String(err),
      });
    }
  }
  return docs;
}

function extractWeatherText(html) {
  const text = cleanWhitespace(stripHtml(html));
  // Drop navigation chrome by keeping the densest central slice.
  const startMarkers = ["Flood Safety", "Tornado", "Hurricane", "Winter", "Heat", "Thunderstorm", "Lightning", "Wildfire", "Safety"];
  let start = 0;
  for (const m of startMarkers) {
    const i = text.indexOf(m);
    if (i >= 0) {
      start = i;
      break;
    }
  }
  return capText(text.slice(start), 24000);
}

async function ingestHtmlPage(item) {
  try {
    const html = await fetchText(item.url, {
      accept: "text/html,application/xhtml+xml",
    });
    if (/Access Denied/i.test(html.slice(0, 400))) {
      throw new Error("access denied");
    }
    const text = item.cleaner ? item.cleaner(html) : cleanWhitespace(stripHtml(html));
    if (text.length < 500) throw new Error("extracted text too short");
    const doc = {
      id: item.slug,
      title: item.title,
      author: item.author,
      license: item.license,
      attribution: item.attribution,
      sourceUrl: item.url,
      kind: "agency",
      chapters: chunkText(text, 12000).map((ch, i) => ({
        id: `${item.slug}-${i + 1}`,
        title: ch.title === "Section 1" ? item.title : `${item.title} — ${ch.title}`,
        text: ch.text,
      })),
    };
    await writeJson(join(OUT, `${item.slug}.json`), doc);
    record({
      id: item.slug,
      ok: true,
      detail: `${text.length} chars`,
      url: item.url,
    });
    return doc;
  } catch (err) {
    record({
      id: item.slug,
      ok: false,
      detail: err instanceof Error ? err.message : String(err),
      url: item.url,
    });
    return null;
  }
}

async function main() {
  await mkdir(OUT, { recursive: true });

  const gutenberg = [
    {
      id: 24579,
      slug: "nessmuk-woodcraft",
      title: "Woodcraft",
      author: "George W. Sears (Nessmuk)",
      year: "1884",
    },
    {
      id: 34607,
      slug: "nessmuk-woodcraft-and-camping",
      title: "Woodcraft and Camping",
      author: "George W. Sears (Nessmuk)",
      year: "1920",
    },
    {
      id: 13510,
      slug: "verrill-knots-splices-rope-work",
      title: "Knots, Splices and Rope Work",
      author: "A. Hyatt Verrill",
      year: "1917",
    },
  ];

  for (const book of gutenberg) {
    await ingestGutenberg(book);
    await sleep(200);
  }

  await ingestArchiveText({
    slug: "fm-21-76-survival",
    title: "FM 21-76 Survival Manual",
    author: "Headquarters, Department of the Army",
    year: "1992",
    license: "Public domain (work of the United States federal government)",
    attribution:
      "U.S. Army Field Manual FM 21-76, Survival (1992). Public domain U.S. government work. Digitized text via Internet Archive.",
    sourceUrl: "https://archive.org/details/Fm21-76SurvivalManual",
    url: "https://archive.org/download/Fm21-76SurvivalManual/FM21-76_SurvivalManual_djvu.txt",
    headingRe: /^(CHAPTER|Chapter|APPENDIX|Appendix)\b.{0,90}$/,
    note: "OCR text from a public scan. Historical 1992 edition. Verify critical medical doses against current guidance when communications exist; the field protocols remain the bundled reference.",
  });

  await ingestArchiveText({
    slug: "kephart-camping-and-woodcraft",
    title: "The Book of Camping and Woodcraft",
    author: "Horace Kephart",
    year: "1910",
    license: "Public domain (published 1910)",
    attribution:
      "Horace Kephart, The Book of Camping and Woodcraft (Outing Publishing Company, 1910). Public domain. Digitized text via Internet Archive / Library of Congress.",
    sourceUrl: "https://archive.org/details/bookofcampingwoo01keph",
    url: "https://archive.org/download/bookofcampingwoo01keph/bookofcampingwoo01keph_djvu.txt",
    headingRe: /^(CHAPTER|Chapter)\b.{0,90}$|^[A-Z][A-Z \-]{8,60}$/,
    note: "OCR text from a public-domain scan. Some archaic advice is retained as historical reference; follow the modern encyclopedia articles for current medical and water-treatment practice.",
  });

  const wikipedia = [
    ["Survival_skills", "wiki-survival-skills"],
    ["Bushcraft", "wiki-bushcraft"],
    ["Foraging", "wiki-foraging"],
    ["First_aid", "wiki-first-aid"],
    ["Wilderness_first_aid", "wiki-wilderness-first-aid"],
    ["Water_purification", "wiki-water-purification"],
    ["Solar_disinfection", "wiki-solar-water-disinfection"],
    ["Cardiopulmonary_resuscitation", "wiki-cpr"],
    ["Choking", "wiki-choking"],
    ["Tourniquet", "wiki-tourniquet"],
    ["Hypothermia", "wiki-hypothermia"],
    ["Heat_stroke", "wiki-heat-stroke"],
    ["Frostbite", "wiki-frostbite"],
    ["Nuclear_fallout", "wiki-nuclear-fallout"],
    ["Potassium_iodide", "wiki-potassium-iodide"],
    ["Morse_code", "wiki-morse-code"],
    ["Oral_rehydration_therapy", "wiki-oral-rehydration"],
    ["Emergency_management", "wiki-emergency-management"],
    ["Wound", "wiki-wound"],
    ["Burn", "wiki-burn"],
    ["Bone_fracture", "wiki-bone-fracture"],
    ["Anaphylaxis", "wiki-anaphylaxis"],
    ["Food_preservation", "wiki-food-preservation"],
    ["Compass", "wiki-compass"],
    ["Distress_signal", "wiki-distress-signal"],
    ["Shelter_in_place", "wiki-shelter-in-place"],
    ["Emergency_kit", "wiki-emergency-kit"],
    ["Lean-to", "wiki-lean-to"],
    ["Bow_drill", "wiki-bow-drill"],
    ["Edible_plant", "wiki-edible-plant"],
    ["Lightning", "wiki-lightning"],
    ["Earthquake", "wiki-earthquake"],
    ["Tsunami", "wiki-tsunami"],
    ["Wildfire", "wiki-wildfire"],
    ["Flood", "wiki-flood"],
  ].map(([title, slug]) => ({ title, slug }));

  await ingestWikiBatch(
    "en.wikipedia.org",
    wikipedia,
    "Creative Commons Attribution-ShareAlike 4.0",
    "encyclopedia",
  );

  const wikibooks = [
    "Outdoor Survival",
    "Outdoor Survival/Emergency Situations",
    "Outdoor Survival/Fire",
    "Outdoor Survival/First Aid",
    "Outdoor Survival/Food",
    "Outdoor Survival/Preparedness",
    "Outdoor Survival/Quinzhee",
    "Outdoor Survival/Shelter",
    "Outdoor Survival/Signals",
    "Outdoor Survival/Survival Kit",
    "Outdoor Survival/Water",
    "Outdoor Survival/Water in the desert",
    "Backpack Camping and Woodland Survival/Skills/Water Purification",
  ].map((title) => ({
    title,
    slug: `wikibooks-${slugify(title)}`,
  }));

  await ingestWikiBatch(
    "en.wikibooks.org",
    wikibooks,
    "Creative Commons Attribution-ShareAlike 4.0",
    "wikibook",
  );

  const weatherPages = [
    ["flood", "Flood safety"],
    ["tornado", "Tornado safety"],
    ["hurricane", "Hurricane safety"],
    ["winter", "Winter weather safety"],
    ["heat", "Heat safety"],
    ["thunderstorm", "Thunderstorm safety"],
    ["lightning-safety", "Lightning safety"],
    ["wildfire", "Wildfire safety"],
    ["cold", "Cold safety"],
  ];

  for (const [path, title] of weatherPages) {
    await ingestHtmlPage({
      slug: `nws-${path}`,
      title: `National Weather Service: ${title}`,
      author: "NOAA National Weather Service",
      license: "Public domain (work of the United States federal government)",
      attribution: `NOAA National Weather Service, ${title}. https://www.weather.gov/safety/${path}`,
      url: `https://www.weather.gov/safety/${path}`,
      cleaner: extractWeatherText,
    });
    await sleep(150);
  }

  // Ready.gov, FEMA, and CDC frequently block automated fetches. Try them,
  // and keep going if they refuse.
  const agencyPages = [
    {
      slug: "ready-kit",
      title: "Ready.gov: Build a Kit",
      author: "U.S. Department of Homeland Security",
      license: "Public domain (work of the United States federal government)",
      attribution: "Ready.gov, Build a Kit. U.S. Department of Homeland Security.",
      url: "https://www.ready.gov/kit",
    },
    {
      slug: "ready-earthquakes",
      title: "Ready.gov: Earthquakes",
      author: "U.S. Department of Homeland Security",
      license: "Public domain (work of the United States federal government)",
      attribution: "Ready.gov, Earthquakes. U.S. Department of Homeland Security.",
      url: "https://www.ready.gov/earthquakes",
    },
    {
      slug: "cdc-make-water-safe",
      title: "CDC: Make Water Safe in an Emergency",
      author: "U.S. Centers for Disease Control and Prevention",
      license: "Public domain (work of the United States federal government)",
      attribution: "CDC, Make Water Safe in an Emergency.",
      url: "https://www.cdc.gov/water-emergency/about/how-to-make-water-safe-in-an-emergency.html",
    },
    {
      slug: "fema-are-you-ready",
      title: "FEMA: Are You Ready?",
      author: "Federal Emergency Management Agency",
      license: "Public domain (work of the United States federal government)",
      attribution: "FEMA, Are You Ready? An In-depth Guide to Citizen Preparedness.",
      url: "https://www.fema.gov/sites/default/files/2020-03/areyouready_full.pdf",
    },
  ];

  for (const page of agencyPages) {
    await ingestHtmlPage(page);
    await sleep(150);
  }

  // Build a compact catalog the app can import.
  const { readdir } = await import("node:fs/promises");
  const files = (await readdir(OUT)).filter((f) => f.endsWith(".json") && f !== "catalog.json" && f !== "ingest-report.json");
  const catalog = [];
  for (const file of files) {
    try {
      const doc = JSON.parse(await readFile(join(OUT, file), "utf8"));
      if (!doc?.id || !Array.isArray(doc.chapters)) continue;
      catalog.push({
        id: doc.id,
        title: doc.title,
        author: doc.author || "",
        license: doc.license || "",
        attribution: doc.attribution || "",
        sourceUrl: doc.sourceUrl || "",
        kind: doc.kind || "manual",
        note: doc.note || "",
        chapterCount: doc.chapters.length,
        chapters: doc.chapters.map((ch) => ({
          id: ch.id,
          title: ch.title,
          chars: (ch.text || "").length,
        })),
      });
    } catch {
      // skip malformed
    }
  }
  catalog.sort((a, b) => a.title.localeCompare(b.title));
  await writeJson(join(OUT, "catalog.json"), catalog);
  await writeJson(join(OUT, "ingest-report.json"), report);

  const ok = report.sources.filter((s) => s.ok).length;
  const skip = report.sources.filter((s) => !s.ok).length;
  console.log(`\nIngest complete: ${ok} sources stored, ${skip} skipped, ${catalog.length} library volumes.`);

  if (catalog.length < 8) {
    console.error("Library is thinner than expected. Existing files were kept where present.");
    if (!(await exists(join(OUT, "catalog.json")))) process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
