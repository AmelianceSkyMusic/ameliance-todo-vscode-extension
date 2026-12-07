# Design

Mode: **Operate**. The board is a working tool that lives in an editor tab next to code. It must
read as a Kanban board in the first second, then feel calmer and more precise than the category.

## Direction contract

- **THESIS** — the Markdown file is a quiet document; the board gives every status its own ink. It
  refuses the default of grey columns with one blue accent and bordered cards
- **OWN-WORLD** — VS Code's own ground and type; nine Notion-like status tones (gray, brown, orange,
  yellow, green, blue, purple, pink, red) that own whole columns as a faint wash, a tinted pill in
  the header and the colour of every checkbox inside. Separation by fill steps only, never a line
- **STORY** — the user sees where every task is, drags it to the next status, checks it off, opens it
  to edit subtasks and notes, filters by tag, and trusts that the `.md` file stays as they wrote it
- **FIRST VIEWPORT** — a slim top bar (board title + done/total, search, tag filter, undo/redo,
  Markdown view, new column), then the columns from the left edge at 288px each, cards at full
  density; the first column's "New task" row is the primary action
- **FORM** — Notion board view with a side peek, adapted to VS Code. `seed: none (pinned)`:
  «зробити по типу як Notion, Kanban», «STRICTLY ZERO BORDERS — ONLY FILL»
- **FINISH** — unreviewed and undocumented is unfinished; this build ends with the finish review,
  the verdict, DESIGN.md, and every shipping raster carrying its provenance

**Signature move — status ink.** A lifted card takes the tone of the column under it; a card moved
from a menu is washed in its new column's tone for a beat; checking a task draws the check stroke
and then draws the strike line across its title.

**Drag continuity.** The dragged card is the card itself, never a copy. It keeps the hover fill and
its actions from pick-up through landing, and keeps them until the pointer leaves it.

## Scene

A developer in a long VS Code session, usually a dark theme, sometimes light, sometimes high
contrast. The board never picks light or dark: every colour derives from the active theme.

## Tokens

All tokens live in `src/webview/styles/tokens.css` and are built on `--vscode-*` variables.

| Token                       | Value                                                | Use                       |
| --------------------------- | ---------------------------------------------------- | ------------------------- |
| `--ground`                  | `--vscode-editor-background`                         | page                      |
| `--ink` / `--ink-muted`     | editor foreground / `--vscode-descriptionForeground` | text                      |
| `--ink-faint`               | ink 45 % over transparent                            | placeholders, hints       |
| `--fill-1`                  | ink 3.5 % over ground                                | top bar inputs at rest    |
| `--fill-2`                  | ink 6.5 %                                            | cards                     |
| `--fill-3`                  | ink 10 %                                             | hover, inputs             |
| `--fill-4`                  | ink 14 %                                             | pressed, selected         |
| `--surface-raised`          | `--vscode-editorWidget-background` + ink 4 %         | menus, peek panel, toasts |
| `--accent` / `--accent-ink` | `--vscode-button-background` / `-foreground`         | primary action, focus     |
| `--tone`                    | per `data-tone`, separate values for light and dark  | column ink                |
| `--tone-pill`               | tone 18 % over transparent                           | header pill, tag pill     |
| `--tone-wash`               | tone 6 % over ground                                 | column field              |

Radii: columns 12px, cards 8px, controls 6px, pills 999px. Spacing scale: 2, 4, 6, 8, 12, 16, 24, 32. Elevation exists only for floating things (menus, panel, a dragged card): an offset soft shadow,
never a ring.

## Type

`--vscode-font-family` (Segoe UI / SF / system), base `--vscode-font-size` (13px). Board title 18px
/ 700 / −0.02em; column title 12.5px / 600; card title 13px / 500 / 1.45; meta 11.5px; counts use
tabular numerals. Sentence case everywhere in our own copy; user titles are shown as written.

## Components

- **Top bar** — 48px, ground colour, no divider. Title, then `done / total` and a 64px progress
  track in `--fill-3` with an accent fill. Search is a `--fill-1` field with a `/` key hint. Icon
  buttons 28px, `--fill-3` on hover
- **Column** — 288px, `--tone-wash` field, 12px radius, 8px padding. Header: tone pill with a dot
  and the title (emoji removed, shown in the pill tooltip), a muted count, hover actions `+` and
  `⋯`. Collapsed column: 44px vertical strip with the pill rotated
- **Card** — `--fill-2`, 8px radius, 10px 12px padding. Checkbox in the column tone, title with inline
  Markdown, tag pills, a subtask meter (`2/5` + 3px track), two-line notes preview in `--ink-muted`.
  Hover: `--fill-3`, quick actions appear (open, menu). Done: title `--ink-muted` with strike;
  cancelled `[-]`: strike + 60 % opacity; in progress `[/]`: half-filled box
- **Drag** — the place the card will land in is a tone-tinted slot of the same height; the lifted
  card stays level and unscaled (transforms blur text) and lifts with an offset shadow only
- **Peek panel** — right side, 460px (100 % below 640px), `--surface-raised`, scrim of ground at
  40 %. Title as a growing textarea, property rows (Status, Checkbox, Tags), checklist, notes with
  preview / edit
- **Menu** — `--surface-raised`, 8px radius, 4px padding, 28px rows, icon + label, danger row in
  `--vscode-errorForeground`
- **Toast** — bottom centre, `--surface-raised`, message + Undo action, 5s
- **Empty board** — centred: "No columns yet", one sentence on how headings become columns, primary
  "Create Backlog, In progress, Review, Done", secondary "Add a column"
- **Empty column** — muted "No tasks"; while dragging it becomes a `--tone-pill` drop zone

## Motion

Ease `cubic-bezier(0.16, 1, 0.3, 1)`; feedback 120ms, state 200ms, overlay 320ms; exits faster than
entrances. Cards: enter fade + 6px rise, exit fade + scale 0.96, layout animation for reorders that
come from undo or the raw file (disabled while a drag is active). Panel slides 32px, menus scale
from 0.96, toasts rise 12px. `prefers-reduced-motion`: no movement, opacity and colour only.

## Focus and browser surfaces

Focus-visible is a fill: the element takes `--accent` at 22 % over its own fill. Selection uses
`--vscode-editor-selectionBackground`, the caret `--accent`, scrollbars are thin `--fill-4` thumbs.
