import { memo } from 'react';

import { CollisionPriority } from '@dnd-kit/abstract';
import { useSortable } from '@dnd-kit/react/sortable';
import { motion } from 'motion/react';

import { getColumnTone } from '../../../shared/column/get-column-tone';
import { splitColumnTitle } from '../../../shared/column/split-column-title';
import { EASE_OUT } from '../../motion/ease-out';
import { useBoardStore } from '../../store/use-board-store';
import { CollapsedColumn } from './collapsed-column';
import { ColumnCardList } from './column-card-list';
import { ColumnHeader } from './column-header';
import { useColumnCount } from './use-column-count';

import type { BoardCard } from '../../../shared/types/board-card';
import type { BoardColumn } from '../../../shared/types/board-column';

import './column.css';

type SortableColumnProps = {
	/** Visible cards in their current (possibly mid-drag) order */
	cards: BoardCard[];
	column: BoardColumn;
	index: number;
};

/**
 * A column sorts among columns by its header and is also the drop target for cards, so an empty
 * column still accepts them; its low priority lets cards inside it win the collision
 */
function SortableColumnComponent({ cards, column, index }: SortableColumnProps) {
	const { handleRef, ref } = useSortable({
		accept: ['column', 'card'],
		collisionPriority: CollisionPriority.Low,
		id: column.id,
		index,
		type: 'column',
	});
	const isCollapsed = useBoardStore((state) => state.collapsed.includes(column.title));
	const count = useColumnCount(column);

	return (
		<motion.section
			animate={{ opacity: 1 }}
			aria-label={splitColumnTitle(column.title).text}
			className="column"
			data-collapsed={isCollapsed}
			data-tone={getColumnTone(column.title)}
			exit={{ opacity: 0, transition: { duration: 0.14 } }}
			initial={{ opacity: 0 }}
			ref={ref}
			transition={{ duration: 0.24, ease: EASE_OUT }}
		>
			{isCollapsed ? (
				<CollapsedColumn column={column} count={count} handleRef={handleRef} />
			) : (
				<>
					<ColumnHeader column={column} count={count} handleRef={handleRef} />
					<ColumnCardList cards={cards} column={column} />
				</>
			)}
		</motion.section>
	);
}

export const SortableColumn = memo(SortableColumnComponent);
