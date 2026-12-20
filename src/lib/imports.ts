export interface ImportedDoc {
  id: string;
  name: string;
  kind: "pdf" | "txt" | "md";
  text: string;
  importedAt: string;
  note?: string;
}

const DB_NAME = "survival-db-imports";
const STORE = "documents";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function listImportedDocs(): Promise<ImportedDoc[]> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const request = tx.objectStore(STORE).getAll();
    request.onsuccess = () => {
      const rows = (request.result as ImportedDoc[]).sort((a, b) => b.importedAt.localeCompare(a.importedAt));
      resolve(rows);
    };
    request.onerror = () => reject(request.error);
  });
}

export async function saveImportedDoc(doc: ImportedDoc): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(doc);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function deleteImportedDoc(id: string): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export const MAX_PDF_PAGES = 80;

async function extractPdfText(file: File): Promise<{ text: string; pageCount: number; pagesRead: number; truncated: boolean }> {
  const pdfjs = await import("pdfjs-dist");
  const worker = await import("pdfjs-dist/build/pdf.worker.min.mjs?url");
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  const data = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjs.getDocument({ data }).promise;
  const pages: string[] = [];
  const pagesRead = Math.min(pdf.numPages, MAX_PDF_PAGES);
  for (let pageNumber = 1; pageNumber <= pagesRead; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    const text = content.items
      .map((item) => ("str" in item ? item.str : ""))
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
    if (text) pages.push(text);
  }
  return {
    text: pages.join("\n\n"),
    pageCount: pdf.numPages,
    pagesRead,
    truncated: pdf.numPages > pagesRead,
  };
}

export async function importLocalFile(file: File): Promise<ImportedDoc> {
  const lower = file.name.toLowerCase();
  let kind: ImportedDoc["kind"];
  let text = "";
  let note: string | undefined;
  if (lower.endsWith(".pdf")) {
    kind = "pdf";
    const extracted = await extractPdfText(file);
    text = extracted.text;
    if (extracted.truncated) {
      note = `This PDF has ${extracted.pageCount} pages. Only the first ${extracted.pagesRead} pages were imported, so a huge file cannot freeze the browser.`;
    }
  } else if (lower.endsWith(".md") || lower.endsWith(".txt") || file.type.startsWith("text/")) {
    kind = lower.endsWith(".md") ? "md" : "txt";
    text = await file.text();
  } else {
    throw new Error("Use a .pdf, .txt, or .md file.");
  }
  const cleaned = text.replace(/\u0000/g, "").trim();
  if (!cleaned) throw new Error("No readable text was found in that file.");
  const doc: ImportedDoc = {
    id: `import-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: file.name,
    kind,
    text: cleaned.slice(0, 400000),
    importedAt: new Date().toISOString(),
    note,
  };
  await saveImportedDoc(doc);
  return doc;
}
