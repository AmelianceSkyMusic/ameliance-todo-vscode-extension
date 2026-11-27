import type * as vscode from 'vscode';

export type PanelRegistry = {
	activeUri: () => undefined | vscode.Uri;
	register: (panel: vscode.WebviewPanel, uri: vscode.Uri) => vscode.Disposable;
};
