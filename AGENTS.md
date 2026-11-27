# Instructions for AI Agents (AGENTS.md)

This file contains rules and requirements for development, code formatting, and commit message styling in the `ameliance-todo-vscode-extension` repository. All AI assistants must strictly follow these instructions.

## 📝 Commit Message Formatting Rules

All commits must follow the **Conventional Commits** standard with the following formatting rules:

- **Subject**:
   - Format: `<type>(<scope>): <lowercase description in English>`
   - The `<scope>` is optional but recommended (e.g., `webview`, `parser`, `editor`, `ui`, `lint`).
   - **No trailing period** at the end of the subject.
   - Subject length should be up to 50 characters (maximum 72).
- **Body**:
   - Starts after one blank line following the subject.
   - Use a hyphen `-` as the list bullet.
   - Each bullet item must start with a **capital letter**.
   - Use backticks \` \` to denote filenames, methods, classes, CLI commands, or variables (e.g., `markdown-parser.ts`, `useBoardStore`, `pnpm build`).
   - The text of each bullet item must end **without a trailing period**.
   - **Line Length**: Each line in the body (including bullet points) must not exceed **100 characters** (maximum 72 characters is recommended).
      - If a bullet item is too long, wrap it to the next line and indent it with two spaces to keep it under the limit.

### Example of a correct commit message:

```git
feat(webview): add frameless kanban card drag and drop

- Implement `@dnd-kit/core` and `@dnd-kit/sortable` for multi-column movement
- Add smooth physics animations via `motion/react`
- Extract `#tags` into soft filled pill badges without borders
```

### Presenting Commits to the User

- **Never Commit Directly**: The assistant must **NEVER** run `git commit`, `git push`, or `git add` directly, even if explicitly asked to commit. Commits must always be executed by the user.
- When the user asks to commit, prepare commit messages, or review commits, always present each logical change group with its explicit staging command immediately followed by the commit message:

```bash
git add src/path/to/file.ts src/path/to/file.tsx
```

```git
type(scope): lowercase description

- Capitalized bullet item with backticks like `MyComponent`
- Another bullet item without trailing period
```

# Verification & Quality Gate Rules

Before completing any task and reporting back to the user, always run and verify the following quality checks across the workspace:

1. `pnpm format` (or `pnpm lint:fix`) — Apply automatic formatting via Prettier and ESLint autofixes.
2. `pnpm lint` — ESLint validation across entire workspace (`eslint-config-ameliance`, perfectionist import sorting, no unused variables).
3. `npx tsc --noEmit` — TypeScript typecheck (0 errors).
4. `pnpm build` — Build extension and webview bundles (`esbuild`).

# Architecture & Code Style Guidelines

1. **Functional programming & strict decomposition**: Always write code in a functional style with maximum decomposition.
   - Avoid creating large monolithic files or bloated functions that handle multiple concerns.
   - Separate distinct operations into small, single-responsibility functions and separate utility/component files.
   - **One component / helper per file**: Every helper function and React component must live in its own dedicated file named after the component or function. Never bundle unrelated logic into a single generic file.
   - **kebab-case file names**: Every file in `src/`, `scripts/` and `docs/` is named in kebab-case after what it exports: `SortableCard` → `sortable-card.tsx`, `useBoardStore` → `use-board-store.ts`, `EASE_OUT` → `ease-out.ts`, styles `sortable-card.css`, tests `parse-board.test.ts`. Identifiers inside the code keep their own casing. Exceptions: `README.md`, `CHANGELOG.md`, `AGENTS.md` and plan files of `ameliance-plan`.
   - Group related functions cleanly and keep files focused, modular, and readable.
2. **No uninformative single-letter abbreviations**: Never use cryptic or single-letter variable, parameter, or callback argument names (e.g. `t`, `m`, `s`, `p`, `u`, `r`, `c`, `e`). Always use descriptive, self-explanatory names (e.g. `title`, `message`, `user`, `record`, `column`, `card`, `error`, `param`, `element`).
3. **No unsafe type assertions (`as`, `any`)**: Avoid unsafe type casting such as `as SomeType`, `as any`, or `as unknown as Type` to force types without runtime guarantees. Prefer safe type-narrowing (type predicates `is`, `typeof`, `instanceof`) and discriminated unions to guarantee type safety at boundary points (e.g., VS Code webview message passing).
4. **Imports and formatting**: Adhere to `eslint-config-ameliance` rules:
   - Use `type` instead of `interface` for type declarations (`@typescript-eslint/consistent-type-definitions`).
   - Use `import type` for type-only imports (`@typescript-eslint/consistent-type-imports`).
   - Respect perfectionist import sorting rules and blank lines between import groups.

# React 19 & Webview UI Guidelines

1. **React 19 Ref & Props standard (No `forwardRef`)**: In React 19, `ref` is a standard first-class prop on function components. Do NOT use `forwardRef`.
2. **UI Design System: STRICTLY ZERO BORDERS — ONLY FILL (Заливка)**:
   - **No border lines (`border: none !important;`)**: Visual distinction, hierarchy, and separation must be achieved exclusively through different levels/tones of solid background fill (`--fill-column`, `--fill-card`, `--fill-input`, etc.).
   - Cards, columns, tags, search bars, and modals must never have borders or strokes.
   - Use smooth rounded corners (e.g. 12px for columns, 8px for cards, 999px for tag pills) and subtle elevation contrast.
3. **Icons & Animation**:
   - Use **Lucide React** (`lucide-react`) for all UI icons.
   - Use **Motion** (`motion/react`) for layout animations, transitions, and reordering.
4. **State Management**:
   - Use **Zustand** stores (`src/webview/store/`) for client-side state and synchronizing bidirectional updates with VS Code `TextDocument`.
5. **VS Code Webview Protocol & Document Sync**:
   - Webviews communicate with the extension host via typed messages (`ToWebviewMessage` / `FromWebviewMessage`).
   - Edits must apply via `vscode.WorkspaceEdit` to integrate with VS Code native undo/redo stack (`Ctrl+Z`), auto-save, and dirty indicator.
