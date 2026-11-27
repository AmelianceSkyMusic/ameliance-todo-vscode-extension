import { createBoardSession } from './create-board-session';

import type * as vscode from 'vscode';

import type { PanelRegistry } from './panel-registry';

export function createKanbanEditorProvider(
	extensionUri: vscode.Uri,
	registry: PanelRegistry,
): vscode.CustomTextEditorProvider {
	return {
		resolveCustomTextEditor(document, panel) {
			const session = createBoardSession({ document, extensionUri, panel });
			const registration = registry.register(panel, document.uri);
			panel.onDidDispose(() => {
				session.dispose();
				registration.dispose();
			});
		},
	};
}
