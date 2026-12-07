import { matchesFilters } from '../../filters/matches-filters';

import type { Board } from '../../../shared/types/board';
import type { BoardFilters } from '../../filters/board-filters';
import type { CardGroups } from './card-groups';

export function toVisibleGroups(board: Board, filters: BoardFilters): CardGroups {
	return Object.fromEntries(
		board.columns.map((column) => [
			column.id,
			column.cards.filter((card) => matchesFilters(card, filters)),
		]),
	);
}
