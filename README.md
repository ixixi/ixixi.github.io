# MathLab · Mathematics & computer science by Yuri Odagiri

[English](https://ixixi.github.io/?lang=en) · [日本語](https://ixixi.github.io/?lang=ja) · [Selected results](https://ixixi.github.io/#results) · [Interactive figures](https://ixixi.github.io/?figure=cantor&lang=en#explore) · [Visual guides](https://ixixi.github.io/?lang=en#figures) · [Reading paths](https://ixixi.github.io/?lang=en#reading) · [Bibliography](https://ixixi.github.io/publications.html)

The portfolio collects 35 preprints in seven subjects. Each entry explains the setting, motivation, result and scope of a Lean 4 formalization. Follow the declaration name to the corresponding Lean source. The ten selected results, nine featured papers and reading paths are editorial choices. Edges on the map indicate shared questions or techniques.

The DOI links identify editions archived on Zenodo. GitHub-only preprints use the repository URL in the bibliography until an archival DOI is available. PDF links follow the current manuscripts. Each step links to a pinned manuscript line. Where a step has a formal counterpart, the declaration names open the relevant Lean source lines at fixed commits. A single claim can summarize several lemmas, and some steps use a companion repository. The tree describes mathematical dependencies at the level of the paper. It is an editorial guide to the proof. When a source file changes, check the line references in the formalization records. The repositories give assumptions and build instructions.

## Interactive figures

All 35 studies can be opened in [one figure browser](https://ixixi.github.io/?lang=en&figure=tests#explore) and directly at `/papers/<id>/?lang=en#illustration`. Each has a short sequence to play or step through. Changing a control pauses playback. Switching languages keeps the current construction.

- [Rounded powers](https://ixixi.github.io/papers/hilbert/?lang=en#illustration) factors quintics over finite fields and shows how the cycle types force the full symmetric group. The new studies in `research-figures.js` also include circuit matching, graph obstructions and numerical roots of eigenpolynomials.
- [Signed digits](https://ixixi.github.io/?lang=en&figure=cantor#explore) lets you edit the same underlying bits for three paths. Compare cancellation inside and outside the sign-reversal block.
- [A missing rank](https://ixixi.github.io/?lang=en&figure=gaps#explore) enumerates all binary four-way arrays over the two-element field. Compare a shortest product decomposition with the three balanced matrix views.
- [Floor sequences](https://ixixi.github.io/?lang=en&figure=floors#explore) partitions a whole interval at rational boundaries. Remove a divisor to reveal intervals that would have been discarded.

The note under each figure describes which part of the argument it illustrates and what still requires proof.

## Research in 3D

Select a preview, use the arrows, or start the tour. A view links to its corresponding paper by subject. Share a view with the query parameter `view` set to `hilbert`, `returns`, `error`, `cycles`, `pisot`, `tt` or `nodes`. For each study, three settings vary one feature of the example. Drag to change perspective and use the expand icon for a closer look.

The [rounded quintic](https://ixixi.github.io/?view=hilbert&variant=38) uses the same normalized complex plane on both sides. Each panel animates one whole permutation. The outside digits mark fixed root positions and the coloured labels identify sources. Set successive images to filter both groups, starting with the same constraint on root 1. The rows and the moving labels use the same permutation, with no image repeated. The five insets enlarge the geometric changes, all at one scale per exponent. Exact integer floors precede floating-point root finding. Independent modular factorizations certify the permutation groups for the three displayed exponents.

## Simultaneous approximation on a torus

[Simultaneous approximation](https://ixixi.github.io/papers/returns/?lang=en) concerns one positive integer q multiplying an infinite sequence. The opening curve shows just the first two products when the exponent ratio is two. Use q/x² and q/x as angles in turns on a torus. If x = a/b in lowest terms, letting q vary continuously from 0 to a²/b traces T(b,a). Select **Trace integer q** to see the integer samples, the first two products and the largest distance across the entire sequence.

[Compare two tolerances](https://ixixi.github.io/?lang=en&guide=returns&scene=6#figures) for x = 3/2. A decrease from 0.34 to 0.33 moves the first admissible multiplier from 4 to 45. The check uses exact fractions. Once a product is at most 1/2 the remaining distances decrease, so the maximum is determined by a finite prefix. The last frame plots the phase limit in Theorem 1.1.

[Matrix cuts](https://ixixi.github.io/?lang=en&guide=tests&scene=11#figures) shows the 15 explicit tests from [exampleCode](https://github.com/ixixi/tensor-flattening-tests/blob/main/TensorFlatteningTests/Construction.lean#L33). The display transposes the array so one row represents one test. The checks verify pair separation for the entire construction.

## Navigation

The first visit defaults to English. The language switch in the header, the paper reader and the print page remembers your preference. An explicit `?lang=ja` or `?lang=en` takes priority. The original publication titles and BibTeX are preserved.

Each paper has its own page, such as [Tensor train order](https://ixixi.github.io/papers/tt/). The main result at `#result` leads to the [proof structure](https://ixixi.github.io/papers/tt/?lang=en#proof). Read a tree from each conclusion down to the premises it uses. Hover or focus a statement to trace the argument in both directions. Select the statement for its proof or a Lean name beneath it for the code. Steps outside the formalization link directly to the manuscript. A dashed repeat points to the same passage in another branch. Every heading has a stable link, and each passage links to its premises, its applications and the manuscript. The verification scope and external inputs are at `#methodology`. Legacy links of the form `/#paper/tt` go to the full page. The publication status reports the archived preprint and the author’s journal submission plans. The formal verification and external assumptions sections specify the scope of the linked Lean sources. Novelty follows the contribution described by each manuscript.

Each visual guide plays twelve scenes in four chapters while in view and then holds the conclusion. Choose a chapter, step forward or back, or use the timeline. Open the transcript for a continuous reading and a direct link back to every diagram. The scene label distinguishes a definition, a worked case, a proof idea, and a theorem. Old step links still resolve to their corresponding scene. With focus on the diagram, Space toggles playback and the arrows switch steps. Drag to rotate the opening knot or the hypercube projection. The expand control uses native full screen where supported and a full-window dialog elsewhere. The link button shares the guide or the selected step when paused, including the selected tolerance in the [two-precision comparison](https://ixixi.github.io/?lang=en&guide=returns&scene=6&epsilon=0.34#figures). With reduced motion enabled the guide starts paused.

## Run and maintain

Serve the repository root with a static web server such as `python3 -m http.server 8000`. GitHub Pages serves `main` directly.

- `catalog.js` holds identifiers, bibliographic data and source paths. `notebook.js` holds bilingual notes, searchable expressions, Lean references, subject labels, featured IDs and thematic connections.
- `locale.js` manages language selection. `translations.js` supplies Japanese definitions, connections and worked examples. Other translations accompany their markup or graphics.
- `lessons.js` holds the text for six guides. `returns.js` computes exact returns and the limiting function. `studio.js` draws the parametric knots. `projection.js` renders the original 24 diagrams, `sequence.js` adds 48 more and `player.js` handles controls and timing.
- The interactive tensor train study in tensor.js builds the factors and each flattening from the selected indices. Its storage totals count scalars in dense cores. The shared controls and rendering helpers are in `examples.js` and `inquiry.css`. The 26 interactive figures each define an introduction, states for the automatic sequence, controls, interpretation and mathematical scope in `algebra.js`, `geometry.js`, `expansions.js`, `orbits.js` or `discrete.js`. Further background is in `comparisons.js`.
- The topic labels, connections, keyboard movement and responsive map layouts live in atlas.js. The selected-paper figures are drawn in illustrations.js. `terms.js` and `trails.js` connect papers to vocabulary and reading sequences.
- `app.js` handles navigation, the graph and bilingual search. The summaries are in `results.js`.
- `paper-core.js` supplies shared links, bibliographic data and citations. `paper.js` and `tools/paper.tpl` render each page. Update `methodology.js` when the scope, assumptions or source references change.
- `proof.js` renders the outlines. Each page loads its subject file in `proofs/`. Each outline starts with the Japanese and English introductions. Separate steps with a blank line. Start each heading with a stable key, optionally followed by a colon and comma-separated prerequisite keys. Then give the TeX line number (optionally prefixed with a file key) and pair the Japanese and English titles with ` / `. In `7:2,5 391`, step key 7 depends on keys 2 and 5 and refers to line 391. List premises before their uses. The file order determines displayed numbers. Retain existing keys when inserting a lemma so old links still work. Pair paragraphs in the same order. Use dollar signs for inline TeX and a leading equals sign for a shared display. Check the source commit and line numbers together when revising.
- The final argument of each `Proofs.add` is keyed by the same stable step keys. Each entry is `[Japanese statement, English statement, [[declaration, GitHub permalink], …]]`. Use full propositions with hypotheses and conclusions. Cite the declaration line at a 40-character commit SHA. Check the corresponding Lean statement and its hypotheses before adding a link. An empty list explicitly marks a manuscript-only argument. All appearances of a shared step inherit the same statement and sources.
- `Proofs.highlight` links secondary statements to stable keys. Its optional final map identifies alternative derivations of a step. The other premises remain shared. Keep the consecutive and arbitrary-exponent proofs on the Hilbert page distinct.
- Use `tools/figure-layout.html` over HTTP to check for changes in figure height across controls, breakpoints and languages. The mounted figure measures the guided frames in a hidden container at the live width. Independent heights are reserved for chart and controls when they stack.
- Run `node tools/check.cjs` and commit regenerated `papers/*/index.html`, `odagiri.bib` and `publications.html` with the sources. The checks cover connectedness, reading paths, source link structure, computed minima, figure transitions, reference counts, omitted-test witnesses, exact partitions and storyboard calculations. Lean builds live in the paper repositories.
- The print page template is `tools/list.tpl`. Open `tools/viewports.html` locally to review mobile and tablet layouts. Pass `?paper=tt` to check an individual paper.

Fraunces, DM Sans and DM Mono are served locally under the SIL Open Font License. See each family directory in `fonts/`.

Moving labels use ink.js to track canvas transforms with MathML. The same typesetting is embedded in SVG charts. Author formula labels as TeX between dollar signs and use plain text for non-mathematical captions. The 26 article formulas are in `scope.js`. The scene text, mathematical roles, TeX and theorem statements are in `lessons.js`. Write new inline mathematics between single dollar signs. `typeset.js` renders MathML using a local copy of Temml 0.14.1 (MIT), with Latin Modern Math (GUST Font License). Licenses are under `math/`.
