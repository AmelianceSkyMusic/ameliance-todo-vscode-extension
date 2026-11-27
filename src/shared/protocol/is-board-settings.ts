import { isRecord } from './is-record';

import type { BoardSettings } from './board-settings';

export function isBoardSettings(value: unknown): value is BoardSettings {
	return (
		isRecord(value) &&
		typeof value.autoCheckInDoneColumn === 'boolean' &&
		typeof value.saveOnEdit === 'boolean'
	);
}
