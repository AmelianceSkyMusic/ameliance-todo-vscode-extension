# Changelog

## 0.0.1

First rewrite of the extension.

- Lossless Markdown parser and serializer: unchanged cards, spacing, markers, indents, frontmatter
  and Obsidian Kanban settings are written back byte for byte
- Stable card ids across external edits, undo and redo
- Minimal `WorkspaceEdit` per board action, saved right away (`ameliance-todo.saveOnEdit`)
- Undo / redo from the board, the delete toast and the keyboard
- Board opens by default only for `*.todo.md`, `*.kanban.md` and `._TODO*.md`
- Notion-style interface: status tones, side peek with subtasks and notes, card and column menus,
  search, tag filter, collapsible columns, column drag and drop, empty-board start
- English and Ukrainian interface
- Styles ship inside the package (`out/webview.css`)
