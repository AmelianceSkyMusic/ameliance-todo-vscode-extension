import * as vscode from 'vscode';

import { KANBAN_VIEW_TYPE } from '../editor/kanban-view-type';

/** Opens any Markdown file as a board; `vscode.openWith` accepts the view type for every file */
export async function openKanban(argument: unknown): Promise<void> {
	const uri =
		argument instanceof vscode.Uri ? argument : vscode.window.activeTextEditor?.document.uri;
	if (!uri) {
		void vscode.window.showInformationMessage('Kanban: open a Markdown file first.');
		return;
	}
	await vscode.commands.executeCommand('vscode.openWith', uri, KANBAN_VIEW_TYPE);
}
