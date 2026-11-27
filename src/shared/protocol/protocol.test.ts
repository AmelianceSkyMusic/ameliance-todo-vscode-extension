import { describe, expect, it } from 'vitest';

import { isFromWebviewMessage } from './is-from-webview-message';
import { isToWebviewMessage } from './is-to-webview-message';

const BOARD = {
	columns: [
		{
			cards: [{ body: '', check: ' ', id: 'c1', marker: '-', title: 'Task' }],
			id: 'col1',
			level: 2,
			title: 'Todo',
		},
	],
	title: null,
};

const SETTINGS = { autoCheckInDoneColumn: true, saveOnEdit: true };

describe('protocol guards', () => {
	it('accepts valid webview messages', () => {
		expect(isFromWebviewMessage({ board: BOARD, type: 'edit' })).toBe(true);
		expect(isFromWebviewMessage({ type: 'undo' })).toBe(true);
		expect(isFromWebviewMessage({ type: 'openLink', url: 'https://a.dev' })).toBe(true);
	});

	it('rejects malformed webview messages', () => {
		expect(isFromWebviewMessage(null)).toBe(false);
		expect(isFromWebviewMessage({ type: 'delete' })).toBe(false);
		expect(isFromWebviewMessage({ board: { columns: 'nope', title: null }, type: 'edit' })).toBe(
			false,
		);
		expect(
			isFromWebviewMessage({
				board: { ...BOARD, columns: [{ ...BOARD.columns[0], level: 1.5 }] },
				type: 'edit',
			}),
		).toBe(false);
		expect(isFromWebviewMessage({ type: 'openLink', url: 42 })).toBe(false);
	});

	it('validates host messages', () => {
		expect(
			isToWebviewMessage({
				board: BOARD,
				fileName: 'a.todo.md',
				locale: 'uk',
				settings: SETTINGS,
				type: 'init',
			}),
		).toBe(true);
		expect(isToWebviewMessage({ locale: 'de', settings: SETTINGS, type: 'settings' })).toBe(
			false,
		);
		expect(isToWebviewMessage({ board: BOARD, type: 'update' })).toBe(true);
	});
});
