# Yuri Odagiri · Mathematics & computer science

[English](https://ixixi.github.io/?lang=en) · [日本語](https://ixixi.github.io/?lang=ja) · [Animated lab](https://ixixi.github.io/?lang=en#experiment) · [Reading paths](https://ixixi.github.io/?lang=en#reading) · [Bibliography](https://ixixi.github.io/publications.html)

Twenty-six preprints across five subjects. Each paper has an explanation, a glossary, a small experiment, a result and links to its sources. The six featured papers and reading paths are editorial choices. Connections on the map can be about ideas or techniques, and need not be citation links.

The DOI links identify the editions archived on Zenodo. GitHub links follow the current manuscripts and formalizations. The corresponding repositories describe the scope of each Lean development. The experiments illustrate selected mathematical ideas. The papers contain the precise assumptions and proofs.

## Using the site

The language switch in the navigation bar, the reader and the print page uses a saved browser preference. A `?lang=ja` or `?lang=en` link always opens in that language. The first visit defaults to English. Original publication titles and BibTeX are preserved.

Six short lessons play in sequence while the lab is visible. Choose a topic, select any numbered step, or scrub to inspect a transition. On the canvas, Space toggles playback and the left and right arrows switch steps. Drag the cube or the projection of the hypercube to rotate it. The expand control uses full-screen playback where supported and a window-filling dialog elsewhere. The link button shares the lesson, or the selected step when paused. Each of the six associated papers links back to its lesson. With reduced motion enabled, the player starts paused. The individual paper experiments also provide manual controls and a button that plays a sequence of examples.

A lesson link can include a paper identifier, such as [Mills numbers](https://ixixi.github.io/?lang=en&lab=mills#experiment). Append an optional step from 1 to 4 before the fragment to start paused, as in [the 42-term calculation](https://ixixi.github.io/?lang=ja&lab=error&step=4#experiment).

## Run and maintain

Serve the root of the repository with any static web server, for example `python3 -m http.server 8000`. GitHub Pages serves `main` directly. No build service or runtime dependencies are required.

- `catalog.js` holds stable identifiers, bibliographic data and source paths. `notebook.js` contains the paired Japanese and English notes, subject labels, formulas, the six featured IDs, and the 36 connections.
- `locale.js` manages language selection. `translations.js` contains Japanese definitions, reading paths, connections and experiment labels. Additional bilingual text lives alongside the relevant markup, drawings and calculation outputs.
- `lessons.js` contains the 24 narrated steps. `studio.js` draws the parametric knots and supplies drawing primitives. `projection.js` renders six seekable scenes. `player.js` handles time, visibility and interaction.
- `illustrations.js` draws the selected-paper illustrations. `labs.js` provides the 26 small experiments. `terms.js` and `trails.js` associate papers with vocabulary and reading sequences.
- `app.js` handles navigation, the graph, full-text search across both languages, and citations. If adding papers, also update the graph coordinates, the reader, the displayed totals and the collection-size tests.
- Run `node tools/check.cjs` after changes and commit regenerated `odagiri.bib` and `publications.html` with the sources. The script checks graph connectivity, reading coverage, slider outputs and animation calculations in both languages. It does not run Lean. The print page template is in `tools/list.tpl`.
- Open `tools/viewports.html` locally to review mobile and tablet layouts.

Fraunces, DM Sans and DM Mono are served locally under the SIL Open Font License. See each family directory in `fonts/`.

