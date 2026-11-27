import * as vscode from 'vscode';

import { KANBAN_VIEW_TYPE } from '../editor/kanban-view-type';
import { DEFAULT_COLUMN_TITLES } from '../shared/column/default-column-titles';

const BOARD_TEMPLATE = `${DEFAULT_COLUMN_TITLES.map((title) => `## ${title}`).join('\n\n')}\n`;

export async function newBoard(): Promise<void> {
	const folder = vscode.workspace.workspaceFolders?.[0]?.uri;
	const target = await vscode.window.showSaveDialog({
		defaultUri: folder ? vscode.Uri.joinPath(folder, 'board.todo.md') : undefined,
		filters: { Markdown: ['md'] },
		saveLabel: 'Create board',
	});
	if (!target) {
		return;
	}
	await vscode.workspace.fs.writeFile(target, new TextEncoder().encode(BOARD_TEMPLATE));
	await vscode.commands.executeCommand('vscode.openWith', target, KANBAN_VIEW_TYPE);
}
