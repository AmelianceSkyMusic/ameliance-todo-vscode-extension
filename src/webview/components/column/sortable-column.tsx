import { memo } from 'react';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'motion/react';

import { getColumnTone } from '../../../shared/column/get-column-tone';
import { splitColumnTitle } from '../../../shared/column/split-column-title';
import { EASE_OUT } from '../../motion/ease-out';
import { useBoardStore } from '../../store/use-board-store';
import { CollapsedColumn } from './collapsed-column';
import { ColumnCardList } from './column-card-list';
import { ColumnHeader } from './column-header';
import { useColumnCount } from './use-column-count';

import type { BoardColumn } from '../../../shared/types/board-column';

import './column.css';

type SortableColumnProps = {
	column: BoardColumn;
};

function SortableColumnComponent({ column }: SortableColumnProps) {
	const {
		attributes,
		isDragging,
		listeners,
		setActivatorNodeRef,
		setNodeRef,
		transform,
		transition,
	} = useSortable({ data: { type: 'column' }, id: column.id });
	const isCollapsed = useBoardStore((state) => state.collapsed.includes(column.title));
	const count = useColumnCount(column);

	return (
		<motion.section
			animate={{ opacity: 1 }}
			aria-label={splitColumnTitle(column.title).text}
			className="column"
			data-collapsed={isCollapsed}
			data-dragging={isDragging}
			data-tone={getColumnTone(column.title)}
			exit={{ opacity: 0, transition: { duration: 0.14 } }}
			initial={{ opacity: 0 }}
			ref={setNodeRef}
			style={{ transform: CSS.Translate.toString(transform), transition }}
			transition={{ duration: 0.24, ease: EASE_OUT }}
		>
			{isCollapsed ? (
				<CollapsedColumn
					attributes={attributes}
					column={column}
					count={count}
					listeners={listeners}
					setActivatorRef={setActivatorNodeRef}
				/>
			) : (
				<>
					<ColumnHeader
						attributes={attributes}
						column={column}
						count={count}
						listeners={listeners}
						setActivatorRef={setActivatorNodeRef}
					/>
					<ColumnCardList column={column} />
				</>
			)}
		</motion.section>
	);
}

export const SortableColumn = memo(SortableColumnComponent);
