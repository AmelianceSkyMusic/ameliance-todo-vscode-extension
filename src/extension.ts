import * as vscode from 'vscode';

import { newBoard } from './commands/new-board';
import { openKanban } from './commands/open-kanban';
import { openMarkdown } from './commands/open-markdown';
import { createKanbanEditorProvider } from './editor/create-kanban-editor-provider';
import { createPanelRegistry } from './editor/create-panel-registry';
import { KANBAN_VIEW_TYPE } from './editor/kanban-view-type';

export function activate(context: vscode.ExtensionContext): void {
	const registry = createPanelRegistry();

	context.subscriptions.push(
		vscode.window.registerCustomEditorProvider(
			KANBAN_VIEW_TYPE,
			createKanbanEditorProvider(context.extensionUri, registry),
			{
				supportsMultipleEditorsPerDocument: false,
				webviewOptions: { retainContextWhenHidden: true },
			},
		),
		vscode.commands.registerCommand('ameliance-todo.openKanban', openKanban),
		vscode.commands.registerCommand('ameliance-todo.openMarkdown', (argument: unknown) =>
			openMarkdown(argument, registry),
		),
		vscode.commands.registerCommand('ameliance-todo.newBoard', newBoard),
	);
}

export function deactivate(): void {}
