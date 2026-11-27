import { useMemo } from 'react';

import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { AnimatePresence } from 'motion/react';
import { useShallow } from 'zustand/react/shallow';

import { hasActiveFilters } from '../../filters/has-active-filters';
import { matchesFilters } from '../../filters/matches-filters';
import { useBoardStore } from '../../store/use-board-store';
import { SortableCard } from '../card/sortable-card';
import { QuickAdd } from '../quick-add/quick-add';
import { QuickAddTrigger } from '../quick-add/quick-add-trigger';
import { ColumnEmpty } from './column-empty';

import type { BoardColumn } from '../../../shared/types/board-column';

import './column-card-list.css';

type ColumnCardListProps = {
	column: BoardColumn;
};

export function ColumnCardList({ column }: ColumnCardListProps) {
	const filters = useBoardStore(useShallow((state) => ({ query: state.query, tags: state.tags })));
	const composer = useBoardStore((state) =>
		state.composer?.columnId === column.id ? state.composer.position : null,
	);
	const visibleCards = useMemo(
		() => column.cards.filter((card) => matchesFilters(card, filters)),
		[column.cards, filters],
	);
	const ids = useMemo(() => visibleCards.map((card) => card.id), [visibleCards]);

	return (
		<div className="column-cards">
			{composer === 'start' ? <QuickAdd columnId={column.id} position="start" /> : null}
			<SortableContext items={ids} strategy={verticalListSortingStrategy}>
				<AnimatePresence initial={false}>
					{visibleCards.map((card) => (
						<SortableCard card={card} columnId={column.id} key={card.id} />
					))}
				</AnimatePresence>
			</SortableContext>
			{visibleCards.length === 0 && composer === null ? (
				<ColumnEmpty isFiltered={hasActiveFilters(filters) && column.cards.length > 0} />
			) : null}
			{composer === 'end' ? (
				<QuickAdd columnId={column.id} position="end" />
			) : (
				<QuickAddTrigger columnId={column.id} />
			)}
		</div>
	);
}
