import { posix } from 'node:path';
import * as vscode from 'vscode';

import { createIdFactory } from '../shared/ids/create-id-factory';
import { isFromWebviewMessage } from '../shared/protocol/is-from-webview-message';
import { applyTextEdit } from './apply-text-edit';
import { CONFIG_SECTION } from './config-section';
import { createBoardState } from './create-board-state';
import { hasUnknownIds } from './has-unknown-ids';
import { isHistoryChange } from './is-history-change';
import { isSafeExternalUrl } from './is-safe-external-url';
import { readLocale } from './read-locale';
import { readSettings } from './read-settings';
import { renderWebviewHtml } from './render-webview-html';

import type { ToWebviewMessage } from '../shared/protocol/to-webview-message';
import type { Board } from '../shared/types/board';

type SessionOptions = {
	document: vscode.TextDocument;
	extensionUri: vscode.Uri;
	panel: vscode.WebviewPanel;
};

/** Connects one webview panel with one text document for the lifetime of the panel */
export function createBoardSession({
	document,
	extensionUri,
	panel,
}: SessionOptions): vscode.Disposable {
	const state = createBoardState(document.getText(), createIdFactory());
	let queue: Promise<void> = Promise.resolve();

	const post = (message: ToWebviewMessage) => {
		void panel.webview.postMessage(message);
	};
	const postUpdate = () => post({ board: state.document().board, type: 'update' });

	const enqueue = (task: () => Promise<void>) => {
		queue = queue.then(task).catch((error: unknown) => {
			void vscode.window.showErrorMessage(`Kanban: ${String(error)}`);
		});
	};

	const applyBoard = async (board: Board) => {
		const edit = state.prepareEdit(board, document.getText());
		if (edit) {
			const applied = await applyTextEdit(document, edit);
			if (!applied) {
				state.syncFrom(document.getText());
				postUpdate();
				return;
			}
			if (readSettings().saveOnEdit) {
				await document.save();
			}
		}
		if (hasUnknownIds(board, state.document())) {
			postUpdate();
		}
	};

	const runHistory = async (command: 'redo' | 'undo') => {
		if (!panel.active) {
			panel.reveal();
		}
		await vscode.commands.executeCommand(command);
	};

	const handleMessage = (message: unknown) => {
		if (!isFromWebviewMessage(message)) {
			return;
		}
		switch (message.type) {
			case 'edit':
				enqueue(() => applyBoard(message.board));
				return;
			case 'openLink':
				if (isSafeExternalUrl(message.url)) {
					void vscode.env.openExternal(vscode.Uri.parse(message.url));
				}
				return;
			case 'openMarkdown':
				void vscode.commands.executeCommand('vscode.openWith', document.uri, 'default');
				return;
			case 'ready':
				state.syncFrom(document.getText());
				post({
					board: state.document().board,
					fileName: posix.basename(document.uri.path),
					locale: readLocale(),
					settings: readSettings(),
					type: 'init',
				});
				return;
			case 'redo':
			case 'undo':
				enqueue(() => runHistory(message.type));
				return;
		}
	};

	const handleDocumentChange = (event: vscode.TextDocumentChangeEvent) => {
		if (event.document.uri.toString() !== document.uri.toString()) {
			return;
		}
		if (event.contentChanges.length === 0 || !state.syncFrom(event.document.getText())) {
			return;
		}
		postUpdate();
		if (isHistoryChange(event) && panel.active && readSettings().saveOnEdit) {
			void document.save();
		}
	};

	const handleConfigurationChange = (event: vscode.ConfigurationChangeEvent) => {
		if (event.affectsConfiguration(CONFIG_SECTION)) {
			post({ locale: readLocale(), settings: readSettings(), type: 'settings' });
		}
	};

	panel.webview.options = {
		enableScripts: true,
		localResourceRoots: [vscode.Uri.joinPath(extensionUri, 'out')],
	};
	panel.webview.html = renderWebviewHtml(panel.webview, extensionUri, readLocale());

	return vscode.Disposable.from(
		panel.webview.onDidReceiveMessage(handleMessage),
		vscode.workspace.onDidChangeTextDocument(handleDocumentChange),
		vscode.workspace.onDidChangeConfiguration(handleConfigurationChange),
	);
}
