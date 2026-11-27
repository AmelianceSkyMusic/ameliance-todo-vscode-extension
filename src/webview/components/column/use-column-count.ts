import { useMemo } from 'react';

import { useShallow } from 'zustand/react/shallow';

import { hasActiveFilters } from '../../filters/has-active-filters';
import { matchesFilters } from '../../filters/matches-filters';
import { useBoardStore } from '../../store/use-board-store';

import type { BoardColumn } from '../../../shared/types/board-column';

/** `12`, or `3/12` while a search or tag filter hides some cards */
export function useColumnCount(column: BoardColumn): string {
	const filters = useBoardStore(useShallow((state) => ({ query: state.query, tags: state.tags })));
	return useMemo(() => {
		if (!hasActiveFilters(filters)) {
			return String(column.cards.length);
		}
		const shown = column.cards.filter((card) => matchesFilters(card, filters)).length;
		return `${shown}/${column.cards.length}`;
	}, [column.cards, filters]);
}
