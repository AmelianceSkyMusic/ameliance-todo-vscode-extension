import { createBoardState } from '../../src/editor/create-board-state';
import { hasUnknownIds } from '../../src/editor/has-unknown-ids';
import { createIdFactory } from '../../src/shared/ids/create-id-factory';
import { isFromWebviewMessage } from '../../src/shared/protocol/is-from-webview-message';
import { SAMPLE_BOARD } from './sample-board';

import type { TextEdit } from '../../src/markdown/diff/text-edit';
import type { ToWebviewMessage } from '../../src/shared/protocol/to-webview-message';

/**
 * Browser stand-in for the extension host: the real `createBoardState` keeps a Markdown text,
 * applies board edits as minimal edits and keeps an undo history, like VS Code would
 */
const parameters = new URLSearchParams(window.location.search);
const empty = parameters.get('empty') === '1';
let text = empty ? '' : SAMPLE_BOARD;
const state = createBoardState(text, createIdFactory('host'));
const undoStack: string[] = [];
const redoStack: string[] = [];

function apply(source: string, edit: TextEdit): string {
	return source.slice(0, edit.start) + edit.text + source.slice(edit.end);
}

function post(message: ToWebviewMessage) {
	window.setTimeout(() => window.postMessage(message, '*'), 0);
}

function publishText() {
	Reflect.set(window, '__previewMarkdown', text);
}

function restore(next: string | undefined, into: string[]) {
	if (next === undefined) {
		return;
	}
	into.push(text);
	text = next;
	state.syncFrom(text);
	publishText();
	post({ board: state.document().board, type: 'update' });
}

function handleMessage(message: unknown) {
	if (!isFromWebviewMessage(message)) {
		return;
	}
	switch (message.type) {
		case 'edit': {
			const edit = state.prepareEdit(message.board, text);
			if (edit) {
				undoStack.push(text);
				redoStack.length = 0;
				text = apply(text, edit);
				publishText();
			}
			if (hasUnknownIds(message.board, state.document())) {
				post({ board: state.document().board, type: 'update' });
			}
			return;
		}
		case 'openLink':
		case 'openMarkdown':
			Reflect.set(window, '__previewLastAction', message);
			return;
		case 'ready':
			post({
				board: state.document().board,
				fileName: '._TODO-example.md',
				locale: parameters.get('locale') === 'en' ? 'en' : 'uk',
				settings: { autoCheckInDoneColumn: true, saveOnEdit: true },
				type: 'init',
			});
			return;
		case 'redo':
			restore(redoStack.pop(), undoStack);
			return;
		case 'undo':
			restore(undoStack.pop(), redoStack);
			return;
	}
}

Reflect.set(window, '__previewHost', handleMessage);
publishText();

void import('../../src/webview/index');
