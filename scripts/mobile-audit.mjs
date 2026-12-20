import { chromium } from "playwright-core";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const base = process.env.AUDIT_URL || "http://127.0.0.1:4173";
const width = 360;
const height = 800;

function idsFrom(file, pattern = /\bid:\s*"([^"]+)"/g) {
  const text = readFileSync(join(root, file), "utf8");
  return [...text.matchAll(pattern)].map((match) => match[1]);
}

function articleRoutes() {
  const files = readdirSync(join(root, "src/data")).filter((name) => name.endsWith(".ts"));
  const routes = [];
  for (const file of files) {
    const text = readFileSync(join(root, "src/data", file), "utf8");
    const blocks = text.split(/\n\s*\{\s*\n/);
    for (const block of blocks) {
      const id = block.match(/\bid:\s*"([^"]+)"/)?.[1];
      const kind = block.match(/\bkind:\s*"(guide|playbook|protocol)"/)?.[1];
      if (id && kind) routes.push(`#/${kind}/${id}`);
    }
  }
  return routes;
}

function lookalikeRoutes() {
  const text = readFileSync(join(root, "src/data/plants.ts"), "utf8") + readFileSync(join(root, "src/data/plants-extra.ts"), "utf8");
  const routes = [];
  const entries = text.split(/\n\s*\{\s*\n\s*id:/);
  for (const entry of entries) {
    const id = entry.match(/^\s*"([^"]+)"/)?.[1];
    const looks = entry.match(/lookalikeIds:\s*\[([^\]]*)\]/)?.[1] ?? "";
    if (!id) continue;
    for (const look of looks.matchAll(/"([^"]+)"/g)) routes.push(`#/plants/${id}/vs/${look[1]}`);
  }
  return routes;
}

function libraryRoutes() {
  const catalog = JSON.parse(readFileSync(join(root, "src/data/library/catalog.json"), "utf8"));
  const routes = ["#/library"];
  for (const volume of catalog) {
    routes.push(`#/library/${volume.id}`);
    for (const chapter of volume.chapters ?? []) routes.push(`#/library/${volume.id}/${chapter.id}`);
  }
  return routes;
}

const staticRoutes = [
  "#/",
  "#/act",
  "#/map",
  "#/medical",
  "#/medicines",
  "#/coastal",
  "#/cornwall",
  "#/coast",
  "#/freshwater",
  "#/hygiene",
  "#/winter",
  "#/security",
  "#/homestead",
  "#/scenarios",
  "#/radio",
  "#/survival",
  "#/remedies",
  "#/games",
  "#/games/spoken",
  "#/games/cards",
  "#/games/boards",
  "#/games/riddles",
  "#/cooking",
  "#/growing",
  "#/storage",
  "#/storage/foods",
  "#/fungi",
  "#/plants",
  "#/encyclopedia",
  "#/essentials",
  "#/essentials/craft",
  "#/essentials/food",
  "#/essentials/field",
  "#/essentials/medical",
  "#/essentials/reference",
  "#/playbooks",
  "#/tools",
  "#/tools/water",
  "#/tools/morse",
  "#/tools/knots",
  "#/tools/wizard",
  "#/tools/ration",
  "#/tools/sun",
  "#/tools/cpr",
  "#/tools/convert",
  "#/checklists",
  "#/family-card",
  "#/vault",
  "#/settings",
];

const routes = [
  ...staticRoutes,
  ...["water", "fire", "shelter", "food", "navigation", "selfsufficiency", "coastal", "medicine", "sanitation", "winter", "security", "scenarios", "cooking", "growing", "storage", "playbooks"].map((id) => `#/encyclopedia/${id}`),
  ...articleRoutes(),
  ...idsFrom("src/data/plants.ts").concat(idsFrom("src/data/plants-extra.ts")).map((id) => `#/plants/${id}`),
  ...lookalikeRoutes(),
  ...idsFrom("src/data/fungi.ts").map((id) => `#/fungi/${id}`),
  ...idsFrom("src/data/coast.ts").map((id) => `#/coast/${id}`),
  ...idsFrom("src/data/freshwater.ts").map((id) => `#/freshwater/${id}`),
  ...idsFrom("src/data/medical.ts").map((id) => `#/medical/${id}`),
  ...idsFrom("src/data/medicines.ts").map((id) => `#/medicines/${id}`),
  ...idsFrom("src/data/remedies.ts").map((id) => `#/remedies/${id}`),
  ...idsFrom("src/data/games.ts").flatMap((id) => [`#/games/spoken/${id}`, `#/games/cards/${id}`, `#/games/boards/${id}`]),
  ...["bug-out-bag", "get-home-bag", "home-stockpile", "first-aid-kit"].map((id) => `#/checklists/${id}`),
  ...libraryRoutes(),
];

const uniqueRoutes = [...new Set(routes)];

function auditPage() {
  const vw = window.innerWidth;
  const issues = [];
  const scrollWidth = document.documentElement.scrollWidth;
  if (scrollWidth > vw + 1) issues.push(`page overflow ${scrollWidth} > ${vw}`);

  const header = document.querySelector(".topbar");
  const nav = document.querySelector(".bottom-nav");
  const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
  const navVisible = nav && getComputedStyle(nav).display !== "none";
  const navTop = navVisible ? nav.getBoundingClientRect().top : window.innerHeight;

  const visible = (el) => {
    if (el.closest("[aria-hidden='true'], .drawer-root:not(.open)")) return false;
    const style = getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  };

  const horizontalScroller = (el) => {
    let node = el.parentElement;
    while (node && node !== document.body) {
      const style = getComputedStyle(node);
      if ((style.overflowX === "auto" || style.overflowX === "scroll") && node.scrollWidth > node.clientWidth + 1) {
        const box = node.getBoundingClientRect();
        if (box.left >= -1 && box.right <= vw + 1) return node;
      }
      node = node.parentElement;
    }
    return null;
  };

  for (const el of document.querySelectorAll("select, button, input, textarea, a.ghost-btn, a.solid-btn, .filters, .plant-filters")) {
    if (!visible(el)) continue;
    const rect = el.getBoundingClientRect();
    const isSelect = el.tagName === "SELECT" || el.classList.contains("filters") || el.classList.contains("plant-filters");
    if (rect.right > vw + 1 || rect.left < -1) {
      if (isSelect || !horizontalScroller(el)) {
        issues.push(`${el.tagName.toLowerCase()} outside viewport right=${Math.round(rect.right)} left=${Math.round(rect.left)} ${el.className || el.getAttribute("aria-label") || ""}`.trim());
      }
    }
    let parent = el.parentElement;
    while (parent && parent !== document.documentElement) {
      const style = getComputedStyle(parent);
      const clips = style.overflowX === "hidden" || style.overflowX === "clip";
      if (clips) {
        const box = parent.getBoundingClientRect();
        if (rect.right > box.right + 1 || rect.left < box.left - 1) {
          issues.push(`${el.tagName.toLowerCase()} clipped by .${String(parent.className).split(" ")[0] || parent.tagName}`);
          break;
        }
      }
      parent = parent.parentElement;
    }
  }

  const heading = document.querySelector(".main h1, .main h2");
  if (heading && window.scrollY < 2 && !document.querySelector(".tactical-map")) {
    const rect = heading.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < headerBottom - 1) issues.push(`heading under header top=${Math.round(rect.top)} header=${Math.round(headerBottom)}`);
  }

  if (navVisible && !document.querySelector(".tactical-map")) {
    const main = document.querySelector(".main");
    if (main) {
      const last = [...main.querySelectorAll("h1, h2, p, button, a, select, input, li")].filter(visible).at(-1);
      if (last) {
        const rect = last.getBoundingClientRect();
        const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        if (atBottom && rect.bottom > navTop + 1 && rect.top < navTop) {
          issues.push(`content under bottom nav bottom=${Math.round(rect.bottom)} nav=${Math.round(navTop)}`);
        }
      }
    }
  }

  const plantSelects = [...document.querySelectorAll(".plant-filters select")].map((el) => ({
    label: el.options[el.selectedIndex]?.text ?? "",
    right: Math.round(el.getBoundingClientRect().right),
    width: Math.round(el.getBoundingClientRect().width),
  }));

  return { issues, plantSelects, scrollWidth, vw };
}

const browser = await chromium.launch({
  executablePath: "/usr/local/bin/google-chrome",
  args: ["--no-sandbox", "--disable-gpu"],
});
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
const failures = [];

console.log(`auditing ${uniqueRoutes.length} routes at ${width}x${height}`);
for (const route of uniqueRoutes) {
  await page.goto(`${base}/${route}`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(route === "#/map" ? 700 : 180);
  let result = await page.evaluate(auditPage);
  if (result.issues.length === 0 && route !== "#/map") {
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(40);
    const bottom = await page.evaluate(auditPage);
    result = { ...result, issues: bottom.issues };
    await page.evaluate(() => window.scrollTo(0, 0));
  }
  if (result.issues.length) {
    failures.push({ route, issues: result.issues.slice(0, 8) });
    console.log("FAIL", route, result.issues.slice(0, 4).join(" | "));
  }
}

await page.goto(`${base}/#/plants`, { waitUntil: "domcontentloaded" });
await page.waitForTimeout(200);
const plants = await page.evaluate(auditPage);
console.log("plant filters", JSON.stringify(plants.plantSelects));

await page.goto(`${base}/#/`, { waitUntil: "domcontentloaded" });
await page.click(".search-launch");
await page.waitForTimeout(150);
const search = await page.evaluate(auditPage);
if (search.issues.length) {
  failures.push({ route: "#/ search", issues: search.issues.slice(0, 8) });
  console.log("FAIL search", search.issues.slice(0, 4).join(" | "));
}
await page.keyboard.press("Escape");
await page.click(".menu-launch");
await page.waitForTimeout(320);
const drawer = await page.evaluate(auditPage);
if (drawer.issues.length) {
  failures.push({ route: "#/ menu", issues: drawer.issues.slice(0, 8) });
  console.log("FAIL menu", drawer.issues.slice(0, 4).join(" | "));
}
const drawerBox = await page.locator(".app-drawer").boundingBox();
if (!drawerBox || drawerBox.x < -1 || drawerBox.x + drawerBox.width > width + 1) {
  failures.push({ route: "#/ menu", issues: [`drawer outside viewport ${JSON.stringify(drawerBox)}`] });
  console.log("FAIL menu drawer box", drawerBox);
}

await browser.close();
console.log(`checked ${uniqueRoutes.length} routes, failures ${failures.length}`);
if (failures.length) {
  console.log(JSON.stringify(failures.slice(0, 40), null, 2));
  process.exit(1);
}
