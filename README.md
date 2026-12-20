# UK Offline Survival Guide (Survival-DB)

Offline-first survival encyclopedia, scenario playbook, wild-plant library, and field toolkit for Britain and Ireland. After the first load, the app is designed to remain usable with no network.

## Run

```bash
npm install
npm run fetch-plants   # refresh bundled Wikimedia plant photographs
npm run fetch-species  # refresh bundled fungi, coast, freshwater, medical, and medicine photographs
npm run fetch-tiles    # refresh the bundled UK and Ireland zoom 5–8 terrain overview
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
- A region switcher for All UK & Ireland, England, Scotland, Wales, and Ireland, with local emergency contacts and hazards
- An offline all-terrain tactical map of Britain and Ireland with topographic tiles, street and satellite layers, pins, grid references, distance, and downloadable local terrain packs
- An off-grid comms guide for PMR446, Meshtastic, CB, amateur radio, marine VHF, broadcast radio, and rally points
- An off-grid power guide for UK solar, power banks, LiFePO4 stations, and long-battery devices
- A Save to Phone install card for iPhone and Android, with persistent offline storage
- A coastal and regional hub with photographed fish and shellfish, fishing rigs, baits, tides, and preservation, including Newquay detail
- Sanitation, winter heat, home security, barter, inland fishing, livestock, field repairs, and extreme-scenario guides
- Deep survival guides for emergency childbirth, dental care, animal first aid, vehicle salvage, long-term water, food preservation, seed saving, weather, navigation, 12V electrics, and morale
- FM and AM radio repair, a zero-power crystal radio, and signal-boosting aerials
- A UK and Ireland herbal remedies compendium, searchable by ailment and plant
- An entertainment reference with spoken games, card rules, drawable boards, and riddles
- Fifty essential encyclopedia topics covering craft, homestead food, fieldcraft, trauma care, and reference tables, browsable in five sections
- An inland freshwater library with photographed trout, perch, pike, carp, roach, eel, and signal crayfish
- A UK mushroom library with deadly lookalikes and side-by-side comparisons
- Zero-power cooking, clay and pit ovens, improvised grills, treeless Cornwall fuels, and fast Cornish survival crops
- DIY field tools, flint and scrap blades, hafted axes, and sharpening without a shop stone
- Long-term food storage, Mylar packing, home canning, UK bulk buying, seawater distillation, and Cornish sea salt
- Theme-aware SVG field diagrams for ovens, tools, solar charging, stoves, rigs, filters, shelters, first aid, house water, and 12V solar
- Interactive tools: water calculator, Morse signaler, knot guide, ration calculator, sun and tide estimator, CPR metronome, unit and grid converter, checklists, decision wizard, field vault, and a printable family emergency card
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
