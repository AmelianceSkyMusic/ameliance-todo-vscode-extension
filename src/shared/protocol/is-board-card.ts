import { isRecord } from './is-record';

import type { BoardCard } from '../types/board-card';

export function isBoardCard(value: unknown): value is BoardCard {
	return (
		isRecord(value) &&
		typeof value.id === 'string' &&
		typeof value.title === 'string' &&
		typeof value.body === 'string' &&
		typeof value.marker === 'string' &&
		(value.check === null || typeof value.check === 'string')
	);
}
