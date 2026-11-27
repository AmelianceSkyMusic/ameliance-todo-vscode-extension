import { isBoardColumn } from './is-board-column';
import { isRecord } from './is-record';

import type { Board } from '../types/board';

export function isBoard(value: unknown): value is Board {
	return (
		isRecord(value) &&
		(value.title === null || typeof value.title === 'string') &&
		Array.isArray(value.columns) &&
		value.columns.every(isBoardColumn)
	);
}
