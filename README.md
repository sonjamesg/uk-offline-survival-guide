# Survival-DB · UK

Offline-first survival encyclopedia, scenario playbook, UK wild-plant library, and field toolkit for Britain. After the first load, the app is designed to remain usable with no network.

## Run

```bash
npm install
npm run fetch-plants   # refresh bundled Wikimedia plant photographs
npm run fetch-species  # refresh bundled fungi, coast, medical, and medicine photographs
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
- A photographed medical library for injury and illness, with what you can do and when to call 999 or NHS 111
- A no-supply medicines library covering insulin, steroids, inhalers, and other pharmaceuticals that cannot be replaced with herbs or homemade substitutes
- An illustrated UK wild plant, berry, seaweed, and deadly-lookalike library with locally stored photographs
- A Cornwall and Newquay coastal hub with photographed fish and shellfish, fishing rigs, baits, tides, and preservation
- A UK mushroom library with deadly lookalikes and side-by-side comparisons
- Zero-power cooking, treeless Cornwall fuels, and fast Cornish survival crops
- Long-term food storage, Mylar packing, home canning, UK bulk buying, seawater distillation, and Cornish sea salt
- Theme-aware SVG field diagrams for stoves, rigs, filters, shelters, first aid, house water, and 12V solar
- Interactive tools: water calculator, Morse signaler, knot guide, checklists, decision wizard, field vault
- A local reference library ingested at build time from Project Gutenberg, Internet Archive public-domain scans, Wikipedia, and Wikibooks
- An offline importer for your own PDF, TXT, and Markdown manuals

Unreachable sources are skipped and recorded in `src/data/library/ingest-report.json`. Historical manuals are labelled as historical. The UK guides are the preferred source for current British emergency practice.

Plant, fungi, coastal, medical, and medicine photographs are openly licensed Wikimedia Commons / Wikipedia images. Attribution and licence are stored in `src/data/plant-images.json`, `src/data/fungi-images.json`, `src/data/coast-images.json`, `src/data/medical-images.json`, and `src/data/medicine-images.json`, and shown on each library page.

## Display modes

- Tactical Dark
- Daylight Field
- Red-Light Night Vision

Search with the header bar or Ctrl/Cmd+K.

## Licence notes

Project Gutenberg texts and Creative Commons Wikipedia/Wikibooks/Wikimedia material are attributed in the library and plant pages. This project does not reproduce copyrighted commercial manuals.
