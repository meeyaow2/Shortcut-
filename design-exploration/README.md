# Creative direction concepts

Two working visual directions for Shortcut, built as standalone HTML/CSS/JS so they can be previewed without deploying. They are not part of the Next.js build, and nothing here is served from GitHub Pages.

Each concept has the same three pages: `index.html` (homepage), `sheet.html` (Forms cheat sheet) and `compare.html` (modal vs drawer vs full page). The content is taken from the live site and abridged. Links to other pages, and search, open the live site.

| | Fieldbook (`fieldbook/`) | Studio (`studio/`) |
|---|---|---|
| Feel | A designer's notebook: warm, personal, calm | A studio wall: graphic, bold, playful |
| Type | Newsreader + Instrument Sans, Kalam for margin notes only | Anybody (variable width) + Instrument Sans, JetBrains Mono for measurements |
| Colour | Paper, ink, yellow as a highlighter, blue as a pencil | White, ink, full-bleed yellow, blueprint blue |
| Signature interactions | Marker sweeps, self-drawing pencil annotations, an annotated anatomy sketch, a measuring gauge | Type that stretches, a tangle cut by a straight line, an exploded field, a morphing pattern stage, the G-key grid |

All fonts are from Google Fonts (SIL Open Font License). The illustrations and icons are original inline SVG. There are no dependencies.

To preview locally, run `python3 -m http.server` in this folder and open `/fieldbook/`, `/studio/` or `/hybrid/`.

## Hybrid (refined direction)

`hybrid/` combines Fieldbook's editorial warmth with Studio's interactive diagrams, and follows the references more closely. It uses a warm near-white canvas, violet-tinted ink and stone surfaces. Ultramarine marks interaction, terracotta marks notes and things to avoid, and blush appears once per page. Yellow is only a small dot. Type pairs a light Newsreader serif with Instrument Sans and Geist Mono labels. The pages use pill navigation, chapter rows, a sticky reading index, and step-through figure cards. Interactions explain something: a field assembling part by part, a height ruler, a placeholder comparison, state scrubbing and a single invoice window that becomes a modal, drawer or page.
