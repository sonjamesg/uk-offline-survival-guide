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
    const commonName = block.match(/commonName: "([^"]+)"/)?.[1];
    if (id && wikiTitle) entries.push({ id, wikiTitle, commonName });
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

async function resolveImage(entry) {
  const wiki = await wikipediaThumb(entry.wikiTitle);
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
    (await commonsSearch(entry.wikiTitle)) ||
    (await commonsSearch(entry.commonName || entry.wikiTitle));
  if (!searched) throw new Error(`No open image found for ${entry.id}`);
  return searched;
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
      const image = await resolveImage(entry);
      const rawPath = path.join(cacheDir, `${entry.id}.src`);
      if (!existing || existing.size < 2000) {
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
