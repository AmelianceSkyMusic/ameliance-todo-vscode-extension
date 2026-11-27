import * as vscode from 'vscode';

export function isHistoryChange(event: vscode.TextDocumentChangeEvent): boolean {
	return (
		event.reason === vscode.TextDocumentChangeReason.Undo ||
		event.reason === vscode.TextDocumentChangeReason.Redo
	);
}
