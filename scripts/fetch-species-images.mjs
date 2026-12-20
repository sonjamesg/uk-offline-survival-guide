import { mkdir, readFile, writeFile, stat } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const UA =
  "SurvivalDB-UK/2.0 (offline educational species library; Wikimedia Commons reuse; https://commons.wikimedia.org)";

const libraries = {
  fungi: {
    source: path.join(root, "src/data/fungi.ts"),
    outDir: path.join(root, "public/images/fungi"),
    metaPath: path.join(root, "src/data/fungi-images.json"),
    publicPrefix: "/images/fungi",
    minCount: 12,
  },
  coast: {
    source: path.join(root, "src/data/coast.ts"),
    outDir: path.join(root, "public/images/coast"),
    metaPath: path.join(root, "src/data/coast-images.json"),
    publicPrefix: "/images/coast",
    minCount: 14,
  },
  medical: {
    source: path.join(root, "src/data/medical.ts"),
    outDir: path.join(root, "public/images/medical"),
    metaPath: path.join(root, "src/data/medical-images.json"),
    publicPrefix: "/images/medical",
    minCount: 60,
    preferPhoto: true,
  },
  medicines: {
    source: path.join(root, "src/data/medicines.ts"),
    outDir: path.join(root, "public/images/medicines"),
    metaPath: path.join(root, "src/data/medicine-images.json"),
    publicPrefix: "/images/medicines",
    minCount: 18,
    preferPhoto: true,
  },
  freshwater: {
    source: path.join(root, "src/data/freshwater.ts"),
    outDir: path.join(root, "public/images/freshwater"),
    metaPath: path.join(root, "src/data/freshwater-images.json"),
    publicPrefix: "/images/freshwater",
    minCount: 7,
    preferPhoto: true,
  },
};

const medicalQueries = {
  "severe-bleeding": "tourniquet first aid training",
  "wound-infection": "wound dressing first aid",
  "burns-scalds": "burn first aid cooling water",
  fracture: "arm splint first aid",
  sprain: "ankle sprain bandage",
  "head-injury": "head injury first aid",
  "spinal-injury": "cervical collar first aid",
  "eye-injury": "eye wash first aid",
  "knocked-out-tooth": "knocked out tooth",
  nosebleed: "nosebleed first aid",
  "chest-injury": "rib fracture bandage",
  cpr: "CPR chest compressions training",
  choking: "heimlich maneuver first aid",
  "unconscious-breathing": "recovery position first aid",
  anaphylaxis: "adrenaline autoinjector",
  "heart-attack": "heart attack chest pain",
  stroke: "FAST stroke face arm speech",
  seizure: "seizure first aid recovery",
  "asthma-attack": "asthma inhaler spacer",
  hypoglycaemia: "glucose tablets diabetes",
  shock: "shock position first aid legs raised",
  hypothermia: "hypothermia emergency blanket",
  frostbite: "frostbite fingers",
  "heat-illness": "heat stroke cooling",
  "dehydration-diarrhoea": "oral rehydration salts",
  sepsis: "sepsis rash glass test",
  meningitis: "meningitis rash glass test",
  "carbon-monoxide": "carbon monoxide alarm",
  "tick-lyme": "tick removal tweezers",
  "adder-bite": "Vipera berus adder",
  "jellyfish-weever": "greater weever fish",
  "food-poisoning": "food poisoning illness",
  "chest-infection": "pneumonia patient oxygen",
  poisoning: "poison warning bottle",
  drowning: "lifebuoy water rescue",
  dislocation: "shoulder dislocation sling",
  "crush-injury": "crush injury rescue",
  amputation: "tourniquet limb first aid",
  "impaled-object": "impaled object first aid dressing",
  "internal-bleeding": "abdominal trauma first aid",
  "electric-shock": "electrical burn first aid",
  "chemical-burn": "chemical burn eye wash",
  "smoke-inhalation": "smoke inhalation oxygen mask",
  "lightning-strike": "lightning strike injury",
  "animal-bite": "dog bite wound",
  "bee-wasp-sting": "bee sting skin",
  "insect-bites": "mosquito bite skin",
  sunburn: "sunburn skin",
  blisters: "foot blister plaster",
  "trench-foot": "trench foot",
  fever: "clinical thermometer fever",
  vomiting: "sick person vomiting care",
  "abdominal-pain": "abdominal pain patient",
  "urinary-infection": "urine sample medical",
  hyperglycaemia: "blood glucose meter",
  "dental-abscess": "dental abscess swelling",
  earache: "ear examination otoscope",
  "sore-throat": "sore throat examination",
  "allergic-rash": "urticaria hives skin",
  "pregnancy-emergency": "pregnant woman clinic",
  "mental-health-crisis": "supportive conversation counselling",
  "panic-attack": "calm breathing support",
  "broken-nose": "broken nose swelling",
  "diabetic-ketoacidosis": "insulin pen diabetes emergency",
  "adrenal-crisis": "hydrocortisone injection emergency",
};

const fileOverrides = {
  medical: {
    stroke: "File:Cerebral infarction.jpg",
    shock: "File:US Navy 120203-N-CD652-004 U.S. Naval Hospital Guantanamo Bay emergency technician (EMT) trainees work with Naval Station Guantanamo Bay firemen to.jpg",
    "heat-illness": "File:The British Army in the Middle East 1943 E26027.jpg",
    "dehydration-diarrhoea": "File:Oral rehydration salts - Packet.jpg",
    "carbon-monoxide": "File:Carbon monoxide alarm.jpg",
    poisoning: "File:Poison.jpg",
    drowning: "File:Lifebuoy.jpg",
    "pregnancy-emergency": "File:PregnantWoman.jpg",
    "urinary-infection": "File:Pyuria.JPG",
    "dental-abscess": "File:Abces parulique.jpg",
    vomiting: "File:49-aspetti di vita quotidiana, vomito,Taccuino Sanitatis, Ca.jpg",
    "abdominal-pain": "File:Abdominal ultrasound examination.jpg",
    "mental-health-crisis": "File:Counseling.jpg",
    "knocked-out-tooth": "File:Fracturedtooth.jpg",
    cpr: "File:CPR training-04.jpg",
    "diabetic-ketoacidosis": "File:Insulin pen (labeled).jpg",
    "panic-attack": "File:Anxiety.jpg",
    fever: "File:Symptoms-fever.jpg",
    hypoglycaemia: "File:Glucometer.jpg",
    "unconscious-breathing": "File:Recovery position.jpg",
    anaphylaxis: "File:Epipen.jpg",
  },
  medicines: {
    insulin: "File:Insulin pen (labeled).jpg",
    "diabetes-tablets": "File:Glucophage.jpg",
    "steroids-adrenal": "File:Sandoz.Methylprednisolone.4mg.jpg",
    "epilepsy-medicines": "File:Tegretol.jpg",
    "heart-blood-pressure": "File:Blood pressure cuff.jpg",
    "asthma-inhalers": "File:Metered-dose Inhaler.JPG",
    "adrenaline-allergy": "File:Epipen.jpg",
    "glaucoma-eye-drops": "File:Eye drop.jpg",
    "oxygen-dialysis": "File:Patient receiving dialysis 03.jpg",
    "contraception-hormones": "File:Pilule contraceptive.jpg",
    "medicine-fridge-storage": "File:Insulin pen inside a refridgerator.png",
    "mental-health-medicines": "File:Prescription drugs.jpg",
    "opioid-pain-medicines": "File:Prescription drugs.jpg",
    "transplant-immunosuppressants": "File:Prescription drugs.jpg",
    "parkinsons-medicines": "File:Prescription drugs.jpg",
    "antibiotics-infection": "File:Amoxil.jpg",
    "thyroid-hormone": "File:Prescription drugs.jpg",
    anticoagulants: "File:Prescription drugs.jpg",
  },
};

const medicineQueries = {
  insulin: "insulin pen cartridge",
  "diabetes-tablets": "metformin tablets",
  "steroids-adrenal": "prednisolone tablets",
  "epilepsy-medicines": "antiepileptic medicine tablets",
  "heart-blood-pressure": "blood pressure tablets",
  anticoagulants: "warfarin tablets",
  "asthma-inhalers": "asthma inhaler",
  "thyroid-hormone": "levothyroxine tablets",
  "transplant-immunosuppressants": "immunosuppressant medicine",
  "parkinsons-medicines": "levodopa tablets",
  "mental-health-medicines": "prescription medicine bottles",
  "opioid-pain-medicines": "morphine prescription medicine",
  "antibiotics-infection": "antibiotic capsules",
  "adrenaline-allergy": "adrenaline autoinjector",
  "glaucoma-eye-drops": "eye drops bottle",
  "oxygen-dialysis": "home oxygen concentrator",
  "contraception-hormones": "contraceptive pill packet",
  "medicine-fridge-storage": "insulin storage fridge",
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function parseEntries(source) {
  const entries = [];
  const blocks = source.split(/\n  \{\n/).slice(1);
  for (const block of blocks) {
    const id = block.match(/id: "([^"]+)"/)?.[1];
    const wikiTitle = block.match(/wikiTitle: "([^"]+)"/)?.[1];
    const commonName = block.match(/commonName: "([^"]+)"/)?.[1] || block.match(/name: "([^"]+)"/)?.[1];
    const imageQuery = block.match(/imageQuery: "([^"]+)"/)?.[1] || medicalQueries[id] || medicineQueries[id];
    if (id && wikiTitle) entries.push({ id, wikiTitle, commonName, imageQuery });
  }
  return entries;
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.json();
}

async function fetchBuffer(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "image/*,*/*" },
    redirect: "follow",
  });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return Buffer.from(await response.arrayBuffer());
}

function stripHtml(value) {
  return String(value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

async function wikipediaThumb(title) {
  const url =
    "https://en.wikipedia.org/w/api.php?action=query&redirects=1&format=json&prop=pageimages|info&inprop=url&piprop=thumbnail|name&pithumbsize=900&titles=" +
    encodeURIComponent(title);
  const data = await fetchJson(url);
  const page = Object.values(data.query?.pages || {})[0];
  if (!page || page.missing !== undefined) return null;
  const fileName = page.pageimage;
  const thumb = page.thumbnail?.source;
  if (!fileName || !thumb) return null;
  return {
    fileName,
    thumb,
    pageUrl: page.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`,
  };
}

async function commonsMeta(fileName) {
  const title = fileName.startsWith("File:") ? fileName : `File:${fileName}`;
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|user&iiurlwidth=900&titles=" +
    encodeURIComponent(title);
  const data = await fetchJson(url);
  const page = Object.values(data.query?.pages || {})[0];
  const info = page?.imageinfo?.[0];
  if (!info) return null;
  const meta = info.extmetadata || {};
  return {
    thumb: info.thumburl || info.url,
    sourceUrl: info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(title)}`,
    artist: stripHtml(meta.Artist?.value || meta.Credit?.value || info.user || "Unknown"),
    license: stripHtml(meta.LicenseShortName?.value || meta.License?.value || "See source"),
    licenseUrl: meta.LicenseUrl?.value || "",
  };
}

async function commonsSearch(query) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch=" +
    encodeURIComponent(query) +
    "&prop=imageinfo&iiprop=url|mime|extmetadata|user&iiurlwidth=900";
  const data = await fetchJson(url);
  const pages = Object.values(data.query?.pages || {});
  for (const page of pages) {
    const info = page.imageinfo?.[0];
    if (!info) continue;
    if (!/^image\/(jpeg|png|webp|tiff)$/i.test(info.mime || "")) continue;
    if (/\.(pdf|svg|djvu)$/i.test(page.title || "")) continue;
    const meta = info.extmetadata || {};
    const license = stripHtml(meta.LicenseShortName?.value || "");
    if (/fair use|non-free|all rights reserved/i.test(license)) continue;
    return {
      fileName: page.title,
      thumb: info.thumburl || info.url,
      sourceUrl: info.descriptionurl,
      artist: stripHtml(meta.Artist?.value || info.user || "Unknown"),
      license: license || "See source",
      licenseUrl: meta.LicenseUrl?.value || "",
    };
  }
  return null;
}

function runFfmpeg(input, output) {
  return new Promise((resolve, reject) => {
    const child = spawn(
      "ffmpeg",
      ["-y", "-i", input, "-vf", "scale='min(760,iw)':-2", "-c:v", "libwebp", "-quality", "74", output],
      { stdio: ["ignore", "ignore", "pipe"] },
    );
    let err = "";
    child.stderr.on("data", (chunk) => {
      err += chunk;
    });
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(err.slice(-400) || `ffmpeg exit ${code}`));
    });
  });
}

function isSvg(fileName) {
  return /\.svg(\?|$)/i.test(String(fileName || ""));
}

async function resolveOverride(fileName) {
  const commons = await commonsMeta(fileName);
  if (!commons?.thumb) return null;
  return {
    fileName,
    thumb: commons.thumb,
    sourceUrl: commons.sourceUrl,
    artist: commons.artist,
    license: commons.license,
    licenseUrl: commons.licenseUrl,
  };
}

async function resolveImage(entry, preferPhoto = false, overrideFile) {
  if (overrideFile) {
    const forced = await resolveOverride(overrideFile);
    if (forced) return forced;
  }
  const queries = [entry.imageQuery, entry.commonName, entry.wikiTitle].filter(Boolean);
  if (preferPhoto) {
    for (const query of queries) {
      const searched = await commonsSearch(query);
      if (searched && !isSvg(searched.fileName)) return searched;
    }
  }
  const wiki = await wikipediaThumb(entry.wikiTitle);
  if (wiki && !isSvg(wiki.fileName)) {
    const commons = await commonsMeta(wiki.fileName).catch(() => null);
    return {
      fileName: wiki.fileName,
      thumb: commons?.thumb || wiki.thumb,
      sourceUrl: commons?.sourceUrl || wiki.pageUrl,
      artist: commons?.artist || "Wikipedia / Wikimedia Commons contributor",
      license: commons?.license || "See Wikimedia Commons",
      licenseUrl: commons?.licenseUrl || "",
    };
  }
  for (const query of queries) {
    const searched = await commonsSearch(query);
    if (searched && !isSvg(searched.fileName)) return searched;
  }
  throw new Error(`No open image found for ${entry.id}`);
}

async function fetchLibrary(name, config) {
  await mkdir(config.outDir, { recursive: true });
  const cacheDir = path.join(root, ".cache", `${name}-images`);
  await mkdir(cacheDir, { recursive: true });
  const entries = parseEntries(await readFile(config.source, "utf8"));
  if (entries.length < config.minCount) {
    throw new Error(`Expected at least ${config.minCount} ${name} entries, found ${entries.length}`);
  }

  const metadata = {};
  const failures = [];

  for (const entry of entries) {
    const dest = path.join(config.outDir, `${entry.id}.webp`);
    try {
      const existing = await stat(dest).catch(() => null);
      const overrideFile = fileOverrides[name]?.[entry.id];
      const image = await resolveImage(entry, Boolean(config.preferPhoto), overrideFile);
      const rawPath = path.join(cacheDir, `${entry.id}.src`);
      if (overrideFile || !existing || existing.size < 2000) {
        const buffer = await fetchBuffer(image.thumb);
        await writeFile(rawPath, buffer);
        await runFfmpeg(rawPath, dest);
      }
      const saved = await stat(dest);
      if (saved.size < 1500) throw new Error("optimised image too small");
      metadata[entry.id] = {
        id: entry.id,
        file: `${config.publicPrefix}/${entry.id}.webp`,
        sourceTitle: image.fileName,
        sourceUrl: image.sourceUrl,
        artist: image.artist,
        license: image.license,
        licenseUrl: image.licenseUrl,
        bytes: saved.size,
      };
      console.log(`ok ${name} ${entry.id} ${saved.size} ${image.license}`);
    } catch (error) {
      failures.push(`${entry.id}: ${error.message}`);
      console.error(`fail ${name} ${entry.id}: ${error.message}`);
    }
    await sleep(250);
  }

  await writeFile(config.metaPath, JSON.stringify(metadata, null, 2) + "\n");
  if (failures.length) {
    console.error(`Failed ${failures.length}/${entries.length} ${name}`);
    for (const failure of failures) console.error(failure);
    return false;
  }
  const total = Object.values(metadata).reduce((sum, item) => sum + item.bytes, 0);
  console.log(`Saved ${entries.length} ${name} images, ${(total / 1048576).toFixed(2)} MB`);
  return true;
}

async function main() {
  const requested = process.argv[2];
  const names = requested ? [requested] : Object.keys(libraries);
  let ok = true;
  for (const name of names) {
    const config = libraries[name];
    if (!config) throw new Error(`Unknown library ${name}`);
    const result = await fetchLibrary(name, config);
    if (!result) ok = false;
  }
  if (!ok) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
