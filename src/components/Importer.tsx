import { useEffect, useState } from "react";
import { deleteImportedDoc, importLocalFile, listImportedDocs, type ImportedDoc } from "../lib/imports";

export function ImporterPanel({
  onChange,
}: {
  onChange?: (docs: ImportedDoc[]) => void;
}) {
  const [docs, setDocs] = useState<ImportedDoc[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  async function refresh() {
    const next = await listImportedDocs();
    setDocs(next);
    onChange?.(next);
  }

  useEffect(() => {
    refresh().catch(() => setMessage("Could not open the offline document store."));
  }, []);

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setMessage("");
    try {
      for (const file of Array.from(files)) {
        await importLocalFile(file);
      }
      await refresh();
      setMessage("Imported and stored on this device for offline search.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Import failed.");
    } finally {
      setBusy(false);
    }
  }

  const open = docs.find((doc) => doc.id === openId);

  return (
    <section className="panel importer">
      <h2>Import your own PDFs / manuals (offline)</h2>
      <p>
        Drop a local PDF, text, or Markdown file. Text is extracted in this browser and stored on the device.
        Nothing is uploaded. Imported manuals then appear in offline search.
      </p>
      <label
        className="dropzone"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          void onFiles(event.dataTransfer.files);
        }}
      >
        <input
          type="file"
          accept=".pdf,.txt,.md,text/plain,text/markdown,application/pdf"
          multiple
          hidden
          onChange={(event) => void onFiles(event.target.files)}
        />
        {busy ? "Extracting text…" : "Choose or drop PDF, TXT, or MD files"}
      </label>
      {message && <p>{message}</p>}
      {docs.length === 0 && <p>No personal manuals imported yet.</p>}
      <div className="card-grid">
        {docs.map((doc) => (
          <article key={doc.id} className="card">
            <div className="meta"><span>{doc.kind}</span><span>{new Date(doc.importedAt).toLocaleDateString("en-GB")}</span></div>
            <h3>{doc.name}</h3>
            <p>{doc.text.slice(0, 140)}…</p>
            <div className="toolbar">
              <button className="ghost-btn" onClick={() => setOpenId(doc.id)}>Read</button>
              <button
                className="ghost-btn"
                onClick={() => {
                  void deleteImportedDoc(doc.id).then(refresh);
                }}
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
      {open && (
        <article className="article">
          <h2>{open.name}</h2>
          <div className="library-text">{open.text}</div>
          <button className="ghost-btn" onClick={() => setOpenId(null)}>Close</button>
        </article>
      )}
    </section>
  );
}
