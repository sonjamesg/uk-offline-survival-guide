# Survival-DB · UK

Offline-first survival encyclopedia, scenario playbook, UK wild-plant library, and field toolkit for Britain. After the first load, the app is designed to remain usable with no network.

## Run

```bash
npm install
npm run fetch-plants   # refresh bundled Wikimedia plant photographs
npm run ingest         # refresh the bundled public-domain / open-license library
npm run build
npm run preview
```

Development server:

```bash
npm run dev
```

## What is bundled

- UK-focused field guides, emergency protocols, and scenario playbooks
- An illustrated UK wild plant, berry, seaweed, and deadly-lookalike library with locally stored photographs
- Interactive tools: water calculator, Morse signaler, knot guide, checklists, decision wizard, field vault
- A local reference library ingested at build time from Project Gutenberg, Internet Archive public-domain scans, Wikipedia, and Wikibooks
- An offline importer for your own PDF, TXT, and Markdown manuals

Unreachable sources are skipped and recorded in `src/data/library/ingest-report.json`. Historical manuals are labelled as historical. The UK guides are the preferred source for current British emergency practice.

Plant photographs are openly licensed Wikimedia Commons / Wikipedia images. Attribution and licence for each photograph are stored in `src/data/plant-images.json` and shown on the plant page.

## Display modes

- Tactical Dark
- Daylight Field
- Red-Light Night Vision

Search with the header bar or Ctrl/Cmd+K.

## Licence notes

Project Gutenberg texts and Creative Commons Wikipedia/Wikibooks/Wikimedia material are attributed in the library and plant pages. This project does not reproduce copyrighted commercial manuals.
