# Yuri Odagiri · Mathematical research

[Portfolio](https://ixixi.github.io/) · [Research map](https://ixixi.github.io/#atlas) · [Interactive lab](https://ixixi.github.io/#experiment) · [Bibliography](https://ixixi.github.io/publications.html)

The site presents 26 preprints, grouped by subject. Each reading page opens with a question and a short explanation, then offers an experiment, a statement of the result, source links and related reading. The six featured papers provide different ways into the collection. Connections are editorial observations about related problems, techniques or examples. They do not imply citation, dependence or priority.

The DOI links identify the archived editions on Zenodo. GitHub links follow the current manuscripts, code and notes on formalization. The scope of each Lean development is documented in the corresponding source repository. Small experiments illustrate selected ideas and do not replace the arguments in the papers.

## Run locally

Serve this directory with any static web server. For example, run `python3 -m http.server 8000` and open [localhost](http://localhost:8000/). There are no build steps or third-party runtime dependencies. GitHub Pages serves the root of `main` directly.

## Maintain the collection

- `catalog.js` holds stable identifiers, archival dates, DOI suffixes, full titles and source paths. A link such as [#paper/tt](https://ixixi.github.io/#paper/tt) uses the identifier.
- `notebook.js` contains topic labels, the featured selection, per-paper explanations, formulas and the undirected edges of the map. Each connection has a short explanation. `terms.js` maps each paper to a small glossary. The six reading paths in `trails.js` visit all 26 papers exactly once across the collection.
- `illustrations.js` draws the six card illustrations and the 3D tensor. `labs.js` implements the small experiments. `knot.js` draws the interactive frontispiece with WebGL 2 or Canvas 2D.
- `app.js` handles navigation, the map layouts, search and citations. Keep the order of the coordinate lists in sync with the catalog. If the number of papers changes, update displayed counts and the collection-size assertion.
- The public interface is English. The first four fields of each reading note contain Japanese and English variants in that order. The English text occupies index 1. Some interface translations are stored in `data-ja` and `data-ja-label`. The lab, navigation, glossary and connection text would also need localization before adding a public Japanese switch.
- Run `node tools/check.cjs` after content changes. This checks the graph, the identifiers and experiment outputs, then regenerates `odagiri.bib` and `publications.html`. Commit these generated files with their sources. Open [the viewport preview](tools/viewports.html) locally to check the responsive layout. The script checks interface invariants only. It does not run any Lean builds.

## Typography

Fraunces, DM Sans and DM Mono are served locally. Their SIL Open Font License texts are included in their respective directories under `fonts/`.

