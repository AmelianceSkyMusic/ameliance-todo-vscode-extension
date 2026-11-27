import { isCardDone } from './is-card-done';
import { matchesFilters } from './matches-filters';

import type { Board } from '../../shared/types/board';
import type { BoardFilters } from './board-filters';
import type { BoardSummary } from './board-summary';

export function summarizeBoard(board: Board, filters: BoardFilters): BoardSummary {
	let done = 0;
	let shown = 0;
	let total = 0;
	for (const column of board.columns) {
		for (const card of column.cards) {
			total += 1;
			if (isCardDone(card, column)) {
				done += 1;
			}
			if (matchesFilters(card, filters)) {
				shown += 1;
			}
		}
	}
	return { done, shown, total };
}
