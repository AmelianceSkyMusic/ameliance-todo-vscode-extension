import { AnimatePresence } from 'motion/react';
import { useShallow } from 'zustand/react/shallow';

import { hasActiveFilters } from '../../filters/has-active-filters';
import { useBoardStore } from '../../store/use-board-store';
import { SortableCard } from '../card/sortable-card';
import { QuickAdd } from '../quick-add/quick-add';
import { QuickAddTrigger } from '../quick-add/quick-add-trigger';
import { ColumnEmpty } from './column-empty';

import type { BoardCard } from '../../../shared/types/board-card';
import type { BoardColumn } from '../../../shared/types/board-column';

import './column-card-list.css';

type ColumnCardListProps = {
	cards: BoardCard[];
	column: BoardColumn;
};

export function ColumnCardList({ cards, column }: ColumnCardListProps) {
	const filters = useBoardStore(useShallow((state) => ({ query: state.query, tags: state.tags })));
	const composer = useBoardStore((state) =>
		state.composer?.columnId === column.id ? state.composer.position : null,
	);

	return (
		<div className="column-cards">
			{composer === 'start' ? <QuickAdd columnId={column.id} position="start" /> : null}
			<AnimatePresence initial={false}>
				{cards.map((card, index) => (
					<SortableCard card={card} columnId={column.id} index={index} key={card.id} />
				))}
			</AnimatePresence>
			{cards.length === 0 && composer === null ? (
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
