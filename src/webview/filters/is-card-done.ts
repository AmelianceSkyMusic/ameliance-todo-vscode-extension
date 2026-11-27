import { isCheckDone } from '../../shared/card/is-check-done';
import { isDoneColumn } from '../../shared/column/is-done-column';

import type { BoardCard } from '../../shared/types/board-card';
import type { BoardColumn } from '../../shared/types/board-column';

export function isCardDone(card: BoardCard, column: BoardColumn): boolean {
	return isCheckDone(card.check) || (card.check === null && isDoneColumn(column.title));
}
