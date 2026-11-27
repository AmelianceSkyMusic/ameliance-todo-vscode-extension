import * as vscode from 'vscode';

import type { PanelRegistry } from '../editor/panel-registry';

export async function openMarkdown(argument: unknown, registry: PanelRegistry): Promise<void> {
	const uri = argument instanceof vscode.Uri ? argument : registry.activeUri();
	if (!uri) {
		return;
	}
	await vscode.commands.executeCommand('vscode.openWith', uri, 'default');
}
