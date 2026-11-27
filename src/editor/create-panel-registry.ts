import * as vscode from 'vscode';

import type { PanelRegistry } from './panel-registry';

export function createPanelRegistry(): PanelRegistry {
	const panels = new Map<vscode.WebviewPanel, vscode.Uri>();

	return {
		activeUri: () => [...panels].find(([panel]) => panel.active)?.[1],
		register: (panel, uri) => {
			panels.set(panel, uri);
			return new vscode.Disposable(() => panels.delete(panel));
		},
	};
}
