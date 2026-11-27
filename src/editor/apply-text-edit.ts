import * as vscode from 'vscode';

import type { TextEdit } from '../markdown/diff/text-edit';

/** One `WorkspaceEdit` = one step in the VS Code undo stack */
export async function applyTextEdit(
	document: vscode.TextDocument,
	edit: TextEdit,
): Promise<boolean> {
	const workspaceEdit = new vscode.WorkspaceEdit();
	const range = new vscode.Range(document.positionAt(edit.start), document.positionAt(edit.end));
	workspaceEdit.replace(document.uri, range, edit.text);
	return vscode.workspace.applyEdit(workspaceEdit);
}
