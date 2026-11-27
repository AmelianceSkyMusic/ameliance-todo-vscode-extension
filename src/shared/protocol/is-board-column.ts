import { isBoardCard } from './is-board-card';
import { isRecord } from './is-record';

import type { BoardColumn } from '../types/board-column';

export function isBoardColumn(value: unknown): value is BoardColumn {
	return (
		isRecord(value) &&
		typeof value.id === 'string' &&
		typeof value.title === 'string' &&
		typeof value.level === 'number' &&
		Number.isInteger(value.level) &&
		Array.isArray(value.cards) &&
		value.cards.every(isBoardCard)
	);
}
