import { isOrderedMarker } from '../../shared/card/is-ordered-marker';

import type { BoardColumn } from '../../shared/types/board-column';

/** New cards follow the list style of their column */
export function pickMarker(column: BoardColumn): string {
	const sibling = column.cards[0]?.marker;
	if (!sibling) {
		return '-';
	}
	return isOrderedMarker(sibling) ? '1.' : sibling;
}
