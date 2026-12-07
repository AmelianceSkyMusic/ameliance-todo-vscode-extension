# Ameliance Todo Kanban (`ameliance-todo`)

A Notion-style Kanban board for Markdown TODO files in VS Code. The `.md` file stays the single
source of truth: the board reads it, writes it back without touching what you did not change, and
every action is one step in VS Code's own undo history.

## Features

- **Columns from headings, tasks from list items.** `## 🟨 IN PROGRESS` becomes a column with a
  yellow status pill; `- [ ] task` becomes a card
- **Lossless sync.** Untouched cards, blank lines, `*`/`+`/`1.` markers, tab indents, frontmatter,
  code blocks and Obsidian Kanban settings are written back byte for byte
- **Drag and drop** cards between columns and columns between each other. Dropping into a done
  column (`DONE`, `Готово`, `✅`…) checks the task; moving it out unchecks it
- **Side peek** (click a card): edit the title, status, checkbox state, subtasks and Markdown notes
- **Inline Markdown** on cards: bold, italic, `code`, links, `[[wiki links]]`, Obsidian dates
  `@{2026-12-01}` and clickable `#tags`
- **Search and tag filter** with the same counts everywhere
- **Status ink:** every column takes a tone from its leading emoji square (`⬜ 🟨 🟦 🟩 🟥 🟧 🟪 🟫`)
  or from its name, and its cards, checkboxes and pills follow it
- **Undo / redo** from the top bar, the toast after a delete, or `Ctrl+Z` / `Ctrl+Shift+Z`
- Follows the active VS Code theme (dark, light, high contrast); English and Ukrainian interface

## File format

```markdown
# Optional board title

## ⬜ BACKLOG

- [ ] A task with a #tag
      Notes are indented lines under the task.
   - [ ] A subtask
   - [x] A finished subtask

## 🟨 IN PROGRESS

- [/] In progress (`[/]`), cancelled (`[-]`) and plain `- items` work too

## 🟩 DONE

- [x] Shipped
```

## Which files open as a board

- `*.todo.md`, `*.kanban.md` and `._TODO*.md` open as a board by default
- Any other Markdown file: the board icon in the editor title bar, **Open as Kanban Board** in the
  explorer context menu, or **Reopen Editor With… → Kanban Board**
- From the board, the Markdown icon (title bar or top bar) opens the raw text

## Commands

| Command                        | What it does                                    |
| ------------------------------ | ----------------------------------------------- |
| `Kanban: Open as Kanban Board` | Opens the current Markdown file as a board      |
| `Kanban: Open as Markdown`     | Opens the board's file in the text editor       |
| `Kanban: New Kanban Board`     | Creates a `*.todo.md` with four default columns |

## Settings

| Setting                                | Default | Meaning                                                  |
| -------------------------------------- | ------- | -------------------------------------------------------- |
| `ameliance-todo.saveOnEdit`            | `true`  | Save the file after every board action, undo and redo    |
| `ameliance-todo.autoCheckInDoneColumn` | `true`  | Check tasks entering a done column, uncheck leaving ones |
| `ameliance-todo.language`              | `auto`  | Interface language: `auto`, `en` or `uk`                 |

## Keyboard

| Key                         | Action                                      |
| --------------------------- | ------------------------------------------- |
| `/`                         | Search                                      |
| `n`                         | New task at the top of the first column     |
| `Enter` on a card           | Open the side peek                          |
| `Space` on a card or column | Pick up, move with arrows, `Space` to drop  |
| `Esc`                       | Close the peek, a menu or clear the search  |
| `Ctrl+Z` / `Ctrl+Shift+Z`   | Undo / redo (inside a text field: the text) |

## Development

```bash
pnpm install
pnpm build        # extension + webview bundles in out/
pnpm watch        # rebuild on change; press F5 to start the Extension Development Host
pnpm test         # Vitest: parser round-trips, operations, filters, protocol guards
pnpm preview      # builds out/preview/index.html: the board in a browser with a mocked host
pnpm package      # VSIX in releases/
```

Quality gates before every commit: `pnpm format`, `pnpm lint`, `pnpm typecheck`, `pnpm test`,
`pnpm build`. Architecture: [docs/architecture.md](docs/architecture.md). Design:
[docs/design.md](docs/design.md).

## License

[MIT](LICENSE) © Ameliance SkyMusic
