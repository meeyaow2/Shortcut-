# Plan: Quick decision, In design systems, The wire

Status: proposal only. Nothing is implemented. Each section ships separately after approval.

## Design language (what the plan must keep)

- The marked-up canvas: dot grid, `.sel` selection marquee, `.rl` redlines, cursor tags and mono spec labels.
- Area tones (`--tone`, `--tone-tint`, `--tone-deep`) used as colour, not only as borders.
- Hard tone shadows on interactive cards.
- Playful, operable demos: the lab and the morph.
- The five references outrank skill defaults:
  - **Hex**: selection handles, mono labels over overlapping windows, mono ticker.
  - **Steep**: real UI fragments floating and cropped around the subject.
  - **User Interviews**: browser-window frames holding drawn vignettes.
  - **agentiquette**: glossy squircle tiles, dashed marquee glyphs, mono figure captions.
  - **Bajgart**: one dominant subject per view, with little chrome.

## Findings (evidence-backed)

| # | Problem | Evidence | Proposed change | Scope | Confidence |
|---|---|---|---|---|---|
| 1 | The quick decision map leaves its conditions and recommendations visually disconnected. Empty gaps open in short columns. | `PatternViews.tsx:26-43`: each column's list is `flex-1`, so short columns stretch to the tallest one. The "narrow mobile" rule maps to C, so C stacks two cards while the A and B connectors (`h-6 w-px`) float under empty space. The `bg-ink` result bars are the heaviest element below the header. Rendered at 1280 px (author screenshot 2). | Replace the columns with a compact matrix: one row per situation, columns A, B and C, and a tone mark in the recommended cell. Drop the connectors and the ink bars. | `DecisionMap`, shared by about 28 comparison patterns | High |
| 2 | "In design systems" is a name-and-sentence list with "Open" links. Nothing shows what each system's component looks like, so systems can't be compared at a glance. | `patterns/[id]/page.tsx:154-170` renders `divide-y` rows. The data has only `system`, `note` and `url` (`overlays.ts:65-70`). Rendered as plain text (author screenshot 1). | Side-by-side specimen frames that draw each system's named overlay parts and map them to A, B and C. This needs an optional data field (see proposal B). | Pattern page; data for one pattern first | High |
| 3 | The wire gives four equal-weight headlines in a column offset 15 rem right, leaving the heading's left gutter empty. Summary, category and kind exist but are unused. | `page.tsx:295-310`: `lg:ml-[calc(15rem+3rem)]`, with title and date only. `Update` has `summary`, `whyItMatters`, `category` and `kind`. Rendered (author screenshot 3). | Lead with one featured item and its summary. Show the other three as a dated rail. | Home only | High |

Two more issues were seen on the same page. They are recorded here, not planned yet:
- The live example's switch labels ("Modal / Drawer / Full page", `overlays.tsx:46`) differ from the page's option names ("Modal dialog / Drawer (side sheet) / Full page").
- The accessibility bullets say "must" without separating WCAG SC 2.1.2 and 2.4.3 from APG guidance.

## Creative proposals

### A. Quick decision becomes a situation picker (Hex handles + Steep fragments)

- **Layout:** a matrix with situations as rows and the A, B and C option chips as column heads in the page tone. The recommended cell holds a filled tone dot. A split recommendation ("full page or full-height sheet") shows a dot plus a mono note.
- **Interaction:**
  - The rows form a radio group.
  - Picking a situation draws a `.sel` marquee with handles around the row and its answer cell.
  - The pick also switches the "See it" invoice morph above to that option. The situation and the result then live in one place, and the duplicate demo below can later reuse the same names.
  - Keyboard: arrow keys move the pick. The selection is announced in a live region.
- **Mobile:** each row becomes one line, "situation → chip", with no horizontal table.
- **Without JS:** the static matrix is itself the text equivalent (a table with headers). The morph keeps its own control.
- **Cost:** reuses `OverlayMorph` state. No new library, and pattern pages have budget room.

### B. In design systems becomes a specimen shelf (User Interviews frames + agentiquette captions)

- **Frames:** one browser-style frame per system, side by side, with a horizontal scroll-snap rail on mobile. Each frame draws only the parts the linked page names, in neutral line art with `.rl` callouts in that system's own terms:

  | System | Parts drawn |
  |---|---|
  | Material 3 | dialog, side sheet, bottom sheet, full-screen dialog |
  | Atlassian | modal dialog, drawer |
  | Carbon | modal: passive, transactional, danger |
  | Apple | sheet, full-screen |

- **Mapping:** a strip under each frame maps the parts to A, B and C. Hovering or focusing a part lights the matching column in the matrix.
- **Honesty rules:**
  - no logos;
  - no copied component styling;
  - each part's name and variant is checked against its source page before it is drawn;
  - captions read "Drawn by Shortcut from the <system> docs" with the link.
- **Data:** an optional `parts: { label, maps }[]` on `systems` entries. Patterns without parts keep a tidied list, so nothing breaks.
- **Start:** `modal-drawer-page` only.

### C. The wire becomes a desk with one story and a rail (Steep + Hex ticker + agentiquette tiles)

- **Featured story:** the newest update. It shows:
  - a large preview tile: a drawn vignette chosen by `kind` (guideline, new, research, tool or updated), in that area's tone, with a dashed marquee glyph;
  - the title in the display face;
  - the summary;
  - "Why it matters", labelled as Shortcut's reading.
- **Rail:** the next three updates as mono date stamps on a vertical line. Each has a small squircle source tile with initials, the title and the category.
- **Layout:** the heading sits in the left gutter that is currently empty.
- **Honesty and performance:** no imitation screenshots of source sites, no card grid, server-rendered and CSS only. Home has about 0.8 KB of JS headroom, so this adds none.

## Across the site (direction for later passes, not this one)

- Keep numbered section prefixes only where the order is meaningful.
- Give each section one graphic that carries the point.
- Use tone fills in the key graphic.
- Later: turn the bullet runs (Accessibility, Mobile, Enterprise, Mistakes) into content-specific forms, such as "Common mistakes" as broken/fixed pairs taken from the lab.

## Order and checks

1. A (largest win, shared component)
2. C (home, small)
3. B (needs a source check per system)

After each, run:
- axe at 1280 and 390, light and dark;
- a keyboard check;
- a reduced-motion check;
- the perf budget;
- confirmation that search and saved data are untouched;
- before and after screenshots.

No merge or deploy without approval.

## Status (17 December 2026)

A, B and C are implemented on `design/pattern-sections`. B covers `modal-drawer-page` only, by decision.

## Future improvements: design systems shelf

The other 27 patterns keep the text list until each one gets a shelf. Do them one at a time. For each:
- read every linked system page;
- draw only parts and behaviour the page names;
- link each cell to the page that states it;
- mark any name whose behaviour differs from what it suggests.

Best candidates are the patterns where three or more systems document the options:
- `toast-banner-inline`: Atlassian, Material 3, Carbon, GOV.UK
- `tooltip-popover-dialog`: Carbon, Atlassian, Apple HIG
- `tabs-segmented`: Material 3, Carbon, Apple HIG
- `sidebar-topnav`: Material 3, GOV.UK, Apple HIG
- `table-cards-list`: Carbon, Material 3, GOV.UK
- `action-hierarchy`: Material 3, Carbon, GOV.UK

Patterns with one system, such as `charts-tables`, `bulk-individual` and `required-optional`, gain little from a shelf. Keep their list unless more systems are added.

Network note: carbondesignsystem.com is blocked in this environment. Carbon pages were read from the official `carbon-design-system/carbon-website` source on GitHub.
