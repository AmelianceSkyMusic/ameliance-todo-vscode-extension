import { isBoard } from './is-board';
import { isBoardSettings } from './is-board-settings';
import { isLocale } from './is-locale';
import { isRecord } from './is-record';

import type { ToWebviewMessage } from './to-webview-message';

export function isToWebviewMessage(value: unknown): value is ToWebviewMessage {
	if (!isRecord(value)) {
		return false;
	}
	switch (value.type) {
		case 'init':
			return (
				isBoard(value.board) &&
				typeof value.fileName === 'string' &&
				isLocale(value.locale) &&
				isBoardSettings(value.settings)
			);
		case 'settings':
			return isLocale(value.locale) && isBoardSettings(value.settings);
		case 'update':
			return isBoard(value.board);
		default:
			return false;
	}
}
