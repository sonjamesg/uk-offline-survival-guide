# Survival-DB

Offline-first survival encyclopedia, scenario playbook, and field toolkit. After the first load, the app is designed to remain usable with no network.

## Run

```bash
npm install
npm run ingest   # refresh the bundled public-domain / open-license library
npm run build
npm run preview
```

Development server:

```bash
npm run dev
```

## What is bundled

- Original field guides, emergency protocols, and scenario playbooks
- Interactive tools: water calculator, Morse signaler, knot guide, checklists, decision wizard, field vault
- A local reference library ingested at build time from Project Gutenberg, Internet Archive public-domain scans, Wikipedia, Wikibooks, NOAA National Weather Service, and Ready.gov where those sources respond

Unreachable sources are skipped and recorded in `src/data/library/ingest-report.json`. Historical manuals are labelled as historical. Modern encyclopedia articles are the preferred source for current medical and water-treatment practice.

## Display modes

- Tactical Dark
- Daylight Field
- Red-Light Night Vision

Search with the header bar or Ctrl/Cmd+K.

## Licence notes

Project Gutenberg texts, U.S. government works, and Creative Commons Wikipedia/Wikibooks material are attributed in the library. This project does not reproduce copyrighted commercial manuals.
