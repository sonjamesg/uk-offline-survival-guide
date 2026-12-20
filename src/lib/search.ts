import type { SearchDoc, Severity } from "../data/types";

export interface SearchHit {
  doc: SearchDoc;
  score: number;
  snippet: string;
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s/+.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokens(value: string): string[] {
  return normalize(value)
    .split(" ")
    .filter((t) => t.length > 1);
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (Math.abs(a.length - b.length) > 2) return 99;
  const prev = new Array(b.length + 1);
  const curr = new Array(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

function fuzzyTokenScore(queryToken: string, hayTokens: string[]): number {
  let best = 0;
  for (const token of hayTokens) {
    if (token === queryToken) return 8;
    if (token.startsWith(queryToken) || queryToken.startsWith(token)) {
      best = Math.max(best, 5);
      continue;
    }
    if (queryToken.length >= 4 && token.includes(queryToken)) {
      best = Math.max(best, 4);
      continue;
    }
    if (queryToken.length >= 5 && levenshtein(queryToken, token) <= 1) {
      best = Math.max(best, 3);
    }
  }
  return best;
}

const EMPTY_PRIORITY = [
  "act-severe-bleeding",
  "medical-severe-bleeding",
  "act-cpr-choking",
  "medical-cpr",
  "uk-emergency-help",
  "act-water",
  "map-tool",
];

function emptySearchScore(doc: SearchDoc): number {
  const rank = EMPTY_PRIORITY.indexOf(doc.id);
  if (rank >= 0) return 100 - rank;
  if (doc.kind === "protocol") return 40;
  if (doc.severity === "critical") return 30;
  if (doc.kind === "medical" || doc.kind === "guide" || doc.kind === "playbook") return 16;
  if (doc.kind === "game") return 1;
  return 8;
}

function snippetFor(text: string, query: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const q = normalize(query);
  const lower = clean.toLowerCase();
  const idx = q ? lower.indexOf(q.split(" ")[0] || q) : -1;
  const start = idx > 40 ? idx - 40 : 0;
  const slice = clean.slice(start, start + 180);
  return `${start > 0 ? "…" : ""}${slice}${start + 180 < clean.length ? "…" : ""}`;
}

export function searchCorpus(
  docs: SearchDoc[],
  query: string,
  filters: { kind?: string; severity?: Severity | ""; domain?: string },
  limit = 40,
): SearchHit[] {
  const q = query.trim();
  const qTokens = tokens(q);
  const hits: SearchHit[] = [];

  for (const doc of docs) {
    if (filters.kind && doc.kind !== filters.kind) continue;
    if (filters.severity && doc.severity !== filters.severity) continue;
    if (filters.domain && doc.domain !== filters.domain) continue;

    if (!q) {
      hits.push({ doc, score: emptySearchScore(doc), snippet: doc.summary });
      continue;
    }

    const title = normalize(doc.title);
    const summary = normalize(doc.summary);
    const tags = normalize(doc.tags.join(" "));
    const body = normalize(doc.text.slice(0, 12000));
    const hayTokens = tokens(`${doc.title} ${doc.summary} ${doc.tags.join(" ")} ${doc.text.slice(0, 4000)}`);

    let score = 0;
    if (title === normalize(q)) score += 80;
    if (title.startsWith(normalize(q))) score += 40;
    if (title.includes(normalize(q))) score += 24;
    if (summary.includes(normalize(q))) score += 10;
    if (tags.includes(normalize(q))) score += 12;
    if (body.includes(normalize(q))) score += 6;

    for (const token of qTokens) {
      score += fuzzyTokenScore(token, tokens(doc.title)) * 3;
      score += fuzzyTokenScore(token, tokens(doc.tags.join(" "))) * 2;
      score += fuzzyTokenScore(token, hayTokens);
      if (body.includes(token)) score += 1.5;
    }

    if (score <= 0) continue;

    if (doc.severity === "critical") score += 1.5;
    const titleHasAllTokens = qTokens.length > 0 && qTokens.every((token) => title.includes(token));
    if (titleHasAllTokens) score += 28;
    if (doc.kind === "protocol") score += 36;
    if (doc.kind === "guide" || doc.kind === "playbook") score += 22;
    if (doc.kind === "plant" || doc.kind === "fungus" || doc.kind === "coast" || doc.kind === "medical" || doc.kind === "medicine" || doc.kind === "tool") score += 16;
    if (doc.domain === "import") score += 18;
    if (doc.domain === "library") score -= 10;

    if (score > 4) {
      hits.push({
        doc,
        score,
        snippet: snippetFor(`${doc.summary} ${doc.text}`, q) || doc.summary,
      });
    }
  }

  hits.sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title));
  return hits.slice(0, limit);
}

export function highlight(text: string, query: string): Array<string | { mark: string }> {
  const q = query.trim();
  if (!q) return [text];
  const parts = q
    .split(/\s+/)
    .filter((p) => p.length > 1)
    .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!parts.length) return [text];
  const re = new RegExp(`\\b(${parts.join("|")})\\b`, "ig");
  const out: Array<string | { mark: string }> = [];
  let last = 0;
  for (const match of text.matchAll(re)) {
    const index = match.index ?? 0;
    if (index > last) out.push(text.slice(last, index));
    out.push({ mark: match[0] });
    last = index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
