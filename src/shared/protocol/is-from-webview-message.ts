import { isBoard } from './is-board';
import { isRecord } from './is-record';

import type { FromWebviewMessage } from './from-webview-message';

export function isFromWebviewMessage(value: unknown): value is FromWebviewMessage {
	if (!isRecord(value)) {
		return false;
	}
	switch (value.type) {
		case 'edit':
			return isBoard(value.board);
		case 'openLink':
			return typeof value.url === 'string';
		case 'openMarkdown':
		case 'ready':
		case 'redo':
		case 'undo':
			return true;
		default:
			return false;
	}
}
