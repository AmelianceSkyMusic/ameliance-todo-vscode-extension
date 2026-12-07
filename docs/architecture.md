# Architecture

Ameliance Todo Kanban is a VS Code `CustomTextEditorProvider`. The Markdown file is the only source
of truth; the board is a view of it. This document records the decisions every change must respect.

## 1. Lossless document model

`parseBoard(text)` (`src/markdown/parse/`) turns a file into a `BoardDocument`:

```text
frontmatter   raw lines between leading --- fences (kept verbatim)
preamble      raw lines before the first column heading (an H1 here becomes the board title)
columns[]     one per heading after the board start; each has
              headingLine, level, title
              blankAfterHeading   blank lines between heading and content
              intro[]             raw lines before the first card (e.g. Obsidian **Complete**)
              cards[]             each card keeps its raw lines
              outro[]             raw non-card content after the last card
              blankAfter          blank lines before the next heading
              loose               cards separated by blank lines
postamble     raw lines from `%% kanban:settings` to the end
eol, finalNewline, style          CRLF/LF, trailing newline, detected bullet and indent
```

Board start: if the document has exactly one H1, it is the first heading and another heading
follows, the H1 is the board title and columns start at the next heading. Otherwise every heading is
a column. Headings inside fenced code blocks are ignored.

A card is a list item at indent 0 (`-`, `*`, `+`, `1.`, `1)`), with an optional checkbox `[c]`
where `c` is any single character (`x`, `X`, `/`, `-`, …). Its **title** is the rest of the first
line; its **body** is every following indented line (plus lazy continuation lines), de-indented by
the first body line's indent. Subtasks, notes and tags are _derived_ from title and body by
`src/shared/card/` and never stored separately.

`serializeBoard(board, document)` (`src/markdown/serialize/`) writes the file back:

- a card whose id exists in the document and whose `marker`, `check`, `title`, `body` are unchanged
  is written from its raw lines, byte for byte
- a changed or new card is rendered canonically with its own marker and indent (or the file style)
- a column heading is reused when `level` and `title` are unchanged
- frontmatter, preamble, intro, outro and postamble are written verbatim
- an empty column writes only `blankAfter`; the last column ends with the document's end gap

**Invariant:** `serializeBoard(parseBoard(text).board, parseBoard(text)) === text` for every file.
Round-trip tests in `src/markdown/**/*.test.ts` guard it.

## 2. Stable ids

Ids live only in memory. When the host parses a new version of the text it calls
`reconcileDocument(previousBoard, nextDocument)` (`src/markdown/reconcile/`):

1. columns match by `level + title`, then by position
2. cards match by `check + title + body`, then by `title`, preferring the same column
3. the rest get fresh ids

So an undo, a redo or an edit in the raw text keeps React keys stable and layout animations work.

## 3. Protocol and sync

Messages are typed in `src/shared/protocol/` and validated with type guards on both sides — never
cast.

```text
host → webview   init { board, fileName, locale, settings } · update { board } · settings { settings }
webview → host   ready · edit { board } · undo · redo · openLink { url } · openMarkdown
```

The webview owns no persistence. Every user action produces a new `Board` (pure functions in
`src/webview/operations/`) that is rendered optimistically and sent as `edit`. The host:

1. serializes it against the current `BoardDocument`
2. computes the minimal changed range (`src/markdown/diff/`), applies one `vscode.WorkspaceEdit`
3. re-parses the new text and reconciles ids against the webview board
4. remembers the text as `syncedText`

`onDidChangeTextDocument` ignores changes whose text equals `syncedText` (our own echo). Any other
change (raw editor, undo, redo, git checkout) is parsed, reconciled and sent as `update`. Edits are
processed through a promise queue so two quick edits never interleave.

## 4. Saving, undo and redo

- `ameliance-todo.saveOnEdit` (default `true`): the host calls `document.save()` after each board
  edit and after undo/redo of the document
- One board action is one `WorkspaceEdit`, so it is one step in the VS Code undo stack
- `Ctrl+Z` / `Ctrl+Shift+Z` outside text fields go to VS Code's own undo for the custom editor.
  Inside text fields the webview stops the key event, so the field keeps its local undo
- Undo / redo buttons and the toast action send `undo` / `redo`; the host runs the built-in `undo` /
  `redo` commands while the board is the active editor

## 5. Which files open as a board

- `contributes.customEditors` selector: `*.todo.md`, `*.kanban.md`, `._TODO*.md`, priority
  `default`
- Any other Markdown file: the board icon in the editor title bar, the explorer context menu or
  `Reopen Editor With…`. `vscode.openWith` accepts the view type for any file
- From the board: the Markdown icon in the title bar or the top bar opens the raw text

## 6. Webview stack

- React 19 (no `forwardRef`), Zustand with narrow selectors, `@dnd-kit/react` for columns and
  cards, `motion/react` for presence animations, `lucide-react` icons
- Drag and drop moves the element itself, never an overlay clone: dnd-kit lifts the card into the
  top layer and animates the same element back on drop, so landing cannot flash. Card previews
  follow the pointer in `onDragOver` (`move` from `@dnd-kit/helpers`), column order is committed in
  `onDragEnd`, and the file changes once per drop (`src/webview/components/board/use-board-dnd.ts`)
- CSS files sit next to their components and are imported from them; esbuild bundles
  `out/webview.css`. Tokens are built on VS Code theme variables (`docs/design.md`). Zero borders:
  separation by fill only
- Inline Markdown is tokenized by `src/shared/inline/` and rendered as React nodes; there is no
  `innerHTML`
- Locale: English or Ukrainian from `vscode.env.language` (`src/webview/i18n/`)
- UI state (search, tag filter, collapsed columns) is kept with `vscode.setState`, never in the file

## 7. Folders

```text
src/extension.ts            activation: provider + commands
src/commands/               openKanban, openMarkdown, newBoard
src/editor/                 provider, html, board session, message handlers
src/markdown/               parse/, serialize/, reconcile/, diff/ — pure, tested
src/shared/                 types/, protocol/, card/, inline/, column/ — used by host and webview
src/webview/                index.tsx, App.tsx, bridge/, store/ (+ actions/), operations/, filters/,
                            markdown/, i18n/, hooks/, motion/, components/<area>/, styles/
scripts/build.mjs           esbuild for extension, webview and css (watch, production)
scripts/preview/            browser harness with a mocked VS Code API
```

One component or helper per file, named after it.
