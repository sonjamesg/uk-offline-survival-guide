import { mkdir, readFile, writeFile, stat } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const plantsPath = path.join(root, "src/data/plants.ts");
const extraPlantsPath = path.join(root, "src/data/plants-extra.ts");
const outDir = path.join(root, "public/images/plants");
const metaPath = path.join(root, "src/data/plant-images.json");
const cacheDir = path.join(root, ".cache/plant-images");

const UA =
  "SurvivalDB-UK/1.0 (offline educational plant library; Wikimedia Commons reuse; https://commons.wikimedia.org)";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function parsePlants(source) {
  const plants = [];
  const blocks = source.split(/\n  \{\n/).slice(1);
  for (const block of blocks) {
    const id = block.match(/id: "([^"]+)"/)?.[1];
    const wikiTitle = block.match(/wikiTitle: "([^"]+)"/)?.[1];
    const commonName = block.match(/commonName: "([^"]+)"/)?.[1];
    if (id && wikiTitle) plants.push({ id, wikiTitle, commonName });
  }
  return plants;
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(`${response.status} ${url}`);
  }
  return response.json();
}

async function fetchBuffer(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "image/*,*/*" },
    redirect: "follow",
  });
  if (!response.ok) {
    throw new Error(`${response.status} ${url}`);
  }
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
      [
        "-y",
        "-i",
        input,
        "-vf",
        "scale='min(760,iw)':-2",
        "-c:v",
        "libwebp",
        "-quality",
        "74",
        output,
      ],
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

async function resolveImage(plant) {
  const wiki = await wikipediaThumb(plant.wikiTitle);
  if (wiki) {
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
  const searched =
    (await commonsSearch(`${plant.wikiTitle} plant`)) ||
    (await commonsSearch(plant.commonName || plant.wikiTitle));
  if (!searched) throw new Error(`No open image found for ${plant.id}`);
  return searched;
}

async function main() {
  await mkdir(outDir, { recursive: true });
  await mkdir(cacheDir, { recursive: true });
  const plants = [
    ...parsePlants(await readFile(plantsPath, "utf8")),
    ...parsePlants(await readFile(extraPlantsPath, "utf8")),
  ];
  if (plants.length < 75) {
    throw new Error(`Expected at least 75 plants, found ${plants.length}`);
  }

  const previous = JSON.parse(await readFile(metaPath, "utf8").catch(() => "{}"));
  const metadata = {};
  const failures = [];

  for (const plant of plants) {
    const dest = path.join(outDir, `${plant.id}.webp`);
    try {
      const existing = await stat(dest).catch(() => null);
      if (existing && existing.size >= 2000 && previous[plant.id]) {
        metadata[plant.id] = { ...previous[plant.id], bytes: existing.size };
        console.log(`keep ${plant.id} ${existing.size}`);
        continue;
      }
      const image = await resolveImage(plant);
      const rawPath = path.join(cacheDir, `${plant.id}.src`);
      if (!existing || existing.size < 2000) {
        const buffer = await fetchBuffer(image.thumb);
        await writeFile(rawPath, buffer);
        await runFfmpeg(rawPath, dest);
      }
      const saved = await stat(dest);
      if (saved.size < 1500) throw new Error("optimised image too small");
      metadata[plant.id] = {
        id: plant.id,
        file: `/images/plants/${plant.id}.webp`,
        sourceTitle: image.fileName,
        sourceUrl: image.sourceUrl,
        artist: image.artist,
        license: image.license,
        licenseUrl: image.licenseUrl,
        bytes: saved.size,
      };
      console.log(`ok ${plant.id} ${saved.size} ${image.license}`);
    } catch (error) {
      const existing = await stat(dest).catch(() => null);
      if (existing && existing.size >= 2000 && previous[plant.id]) {
        metadata[plant.id] = { ...previous[plant.id], bytes: existing.size };
        console.error(`keep-after-fail ${plant.id}: ${error.message}`);
      } else {
        failures.push(`${plant.id}: ${error.message}`);
        console.error(`fail ${plant.id}: ${error.message}`);
      }
    }
    await sleep(250);
  }

  await writeFile(metaPath, JSON.stringify(metadata, null, 2) + "\n");
  if (failures.length) {
    console.error(`Failed ${failures.length}/${plants.length}`);
    for (const failure of failures) console.error(failure);
    process.exitCode = 1;
  } else {
    const total = Object.values(metadata).reduce((sum, item) => sum + item.bytes, 0);
    console.log(`Saved ${plants.length} images, ${(total / 1048576).toFixed(2)} MB`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
