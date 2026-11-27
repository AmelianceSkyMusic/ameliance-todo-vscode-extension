import { toSingleLine } from './to-single-line';

import type { BoardColumn } from '../../shared/types/board-column';

export function renderHeading(column: BoardColumn): string {
	const level = Math.min(6, Math.max(1, column.level));
	return `${'#'.repeat(level)} ${toSingleLine(column.title)}`;
}
