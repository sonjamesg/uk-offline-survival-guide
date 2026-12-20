import { mkdir, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public/images/knots");
const metaPath = path.join(root, "src/data/knot-images.json");
const UA = "SurvivalDB-UK/1.0 (offline educational knot guide; Wikimedia Commons reuse)";

const FILES = {
  "bowline-hero": "Palstek.jpg",
  "bowline-1": "As de guia 1.jpg",
  "bowline-2": "As de guia 2.jpg",
  "bowline-3": "As de guia 3.jpg",
  "bowline-4": "As de guia 4.jpg",
  "bowline-5": "As de guia 5.jpg",
  "clove-hero": "Clove hitch on a pole.JPG",
  "clove-1": "Nœud de cabestan 65.JPG",
  "clove-2": "Nœud de cabestan 66.JPG",
  "clove-3": "Nœud de cabestan 67.JPG",
  "figure-eight-hero": "Achterknoten.jpg",
  "figure-eight-1": "Achterknoten knüpfen 1.JPG",
  "figure-eight-2": "Achterknoten gesteckt.jpg",
  "figure-eight-loop-hero": "Angeseilt mit Achter.jpg",
  "figure-eight-loop-1": "Achterknoten gesteckt 2.jpg",
  "reef-hero": "Barb. Kreuzknoten 01.jpg",
  "reef-1": "Barb. Kreuzknoten RüL LüR 01.jpg",
  "reef-2": "Barb. Kreuzknoten RüL LüR 02.jpg",
  "sheet-hero": "Sheet bend.jpg",
  "sheet-1": "Barb. Schotstek 01.jpg",
  "sheet-2": "Barb. Schotstek 04.jpg",
  "sheet-3": "Barb. Schotstek 08.jpg",
  "sheet-4": "Barb. Schotstek 13.jpg",
  "taut-hero": "Taut Line Hitch Final.jpg",
  "taut-1": "Taut Line Hitch HowTo.jpg",
  "taut-2": "Hitch-taut line-ABoK 1799-USCG.jpg",
  "trucker-hero": "Barb.07 English Trucker's Hitch (Dolly Knot) 6.jpg",
  "trucker-1": "Barb.02 English Trucker's Hitch (Dolly Knot) 1.jpg",
  "trucker-2": "Barb.03 English Trucker's Hitch (Dolly Knot) 2.jpg",
  "trucker-3": "Barb.04 English Trucker's Hitch (Dolly Knot) 3.jpg",
  "trucker-4": "Barb.05 English Trucker's Hitch (Dolly Knot) 4.jpg",
  "trucker-5": "Barb.06 English Trucker's Hitch (Dolly Knot) 5.jpg",
  "prusik-hero": "Klettern prusikknoten 5von5.jpg",
  "prusik-1": "Klettern prusikknoten 1von5.jpg",
  "prusik-2": "Klettern prusikknoten 2von5.jpg",
  "prusik-3": "Klettern prusikknoten 3von5.jpg",
  "prusik-4": "Klettern prusikknoten 4von5.jpg",
  "timber-hero": "Timber Hitch.jpg",
  "timber-1": "Timber Hitch HowTo.jpg",
  "timber-2": "Timber Hitch Final.jpg",
  "timber-3": "Zimmermannsschlag.jpg",
  "round-hero": "Barb03.Round turn and 2 Half Hitches.jpg",
  "round-1": "Barb01.Round turn and 2 Half Hitches.jpg",
  "round-2": "Barb02.Round turn and 2 Half Hitches.jpg",
  "square-lashing-hero": "Square Lashing.jpg",
  "square-lashing-1": "Square lashing with piece of wood.JPG",
  "diagonal-lashing-hero": "Lashing diagonal.jpg",
  "midship-hero": "MidshipmansKnot Completed.jpg",
  "midship-1": "MidshipmansKnot Step1.jpg",
  "midship-2": "MidshipmansKnot Step2.jpg",
  "midship-3": "MidshipmansKnot Step3.jpg",
  "midship-4": "MidshipmansKnot Step4.jpg",
  "midship-5": "MidshipmansKnot Step5.jpg",
  "midship-loose": "MidshipmansKnot Loose.jpg",
};

const ALLOWED = /^(public domain|cc0|cc by(?:-sa)?(?: \d(?:\.\d)?)?|pd)/i;

function stripHtml(value) {
  return String(value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, headers) {
  let last = "";
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const response = await fetch(url, { headers });
    if (response.ok) return response;
    last = `${response.status} ${url}`;
    if (response.status !== 429 && response.status < 500) break;
    await sleep(1500 * 2 ** attempt);
  }
  throw new Error(last || url);
}

async function fetchJson(url) {
  const response = await fetchWithRetry(url, { "User-Agent": UA, Accept: "application/json" });
  return response.json();
}

async function commonsInfo(fileName) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|mime|size|extmetadata&iiurlwidth=1400&titles=" +
    encodeURIComponent(`File:${fileName}`);
  const data = await fetchJson(url);
  const page = Object.values(data.query?.pages || {})[0];
  if (!page || page.missing !== undefined) throw new Error(`Missing ${fileName}`);
  const info = page.imageinfo?.[0];
  if (!info) throw new Error(`No imageinfo for ${fileName}`);
  const meta = info.extmetadata || {};
  const license = stripHtml(meta.LicenseShortName?.value || meta.License?.value || "");
  if (!ALLOWED.test(license)) throw new Error(`Licence not allowed for ${fileName}: ${license}`);
  return {
    fileName,
    license,
    artist: stripHtml(meta.Artist?.value || meta.Credit?.value || "Wikimedia Commons"),
    pageUrl: info.descriptionurl,
    downloadUrl: info.thumburl || info.url,
    mime: info.mime,
  };
}

function toWebp(input, output) {
  return new Promise((resolve, reject) => {
    const child = spawn("python3", ["-c", `
from PIL import Image
im = Image.open(${JSON.stringify(input)}).convert("RGB")
im.thumbnail((1200, 1200))
im.save(${JSON.stringify(output)}, "WEBP", quality=78, method=6)
print(im.size[0], im.size[1])
`], { stdio: ["ignore", "pipe", "pipe"] });
    let out = "";
    let err = "";
    child.stdout.on("data", (chunk) => { out += chunk; });
    child.stderr.on("data", (chunk) => { err += chunk; });
    child.on("close", (code) => {
      if (code === 0) resolve(out.trim());
      else reject(new Error(err || `webp failed ${code}`));
    });
  });
}

await mkdir(outDir, { recursive: true });
const { access } = await import("node:fs/promises");
const meta = {};
for (const [id, fileName] of Object.entries(FILES)) {
  const destExisting = path.join(outDir, `${id}.webp`);
  try {
    await access(destExisting);
    const info = await commonsInfo(fileName);
    meta[id] = {
      src: `/images/knots/${id}.webp`,
      fileName,
      license: info.license,
      artist: info.artist,
      pageUrl: info.pageUrl,
      size: "cached",
    };
    console.log("cached", id, info.license);
    continue;
  } catch {
    // Download below.
  }
  await sleep(800);
  const info = await commonsInfo(fileName);
  const response = await fetchWithRetry(info.downloadUrl, { "User-Agent": UA });
  const raw = path.join(outDir, `${id}.src`);
  await writeFile(raw, Buffer.from(await response.arrayBuffer()));
  const dest = path.join(outDir, `${id}.webp`);
  const size = await toWebp(raw, dest);
  const { unlink } = await import("node:fs/promises");
  await unlink(raw);
  meta[id] = {
    src: `/images/knots/${id}.webp`,
    fileName,
    license: info.license,
    artist: info.artist,
    pageUrl: info.pageUrl,
    size,
  };
  console.log("ok", id, info.license, size);
}
await writeFile(metaPath, JSON.stringify(meta, null, 2) + "\n");
console.log("wrote", Object.keys(meta).length, "knot images");
