import { defaultDropAnimationSideEffects, DndContext, DragOverlay } from '@dnd-kit/core';
import { horizontalListSortingStrategy, SortableContext } from '@dnd-kit/sortable';
import { AnimatePresence } from 'motion/react';

import { useBoardStore } from '../../store/use-board-store';
import { SortableColumn } from '../column/sortable-column';
import { AddColumn } from './add-column';
import { DragPreview } from './drag-preview';
import { EmptyBoard } from './empty-board';
import { useBoardDnd } from './use-board-dnd';

import type { DropAnimation } from '@dnd-kit/core';

import './board-view.css';

const DROP_ANIMATION: DropAnimation = {
	duration: 180,
	easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
	sideEffects: defaultDropAnimationSideEffects({
		/*
		 * The landing slot is hidden with a class, not dnd-kit's inline opacity: motion owns the
		 * slot's inline opacity and would paint the card in place before the overlay arrives
		 */
		className: { active: 'drag-source--dropping', dragOverlay: 'drag-overlay--dropping' },
	}),
};

export function BoardView() {
	const board = useBoardStore((state) => state.board);
	const { active, collisionDetection, displayBoard, handlers, measuring, sensors } =
		useBoardDnd(board);
	const isAddingColumn = useBoardStore((state) => state.addingColumn);
	const setAddingColumn = useBoardStore((state) => state.setAddingColumn);

	if (board.columns.length === 0 && !isAddingColumn) {
		return <EmptyBoard onAddColumn={() => setAddingColumn(true)} />;
	}

	return (
		<DndContext
			collisionDetection={collisionDetection}
			measuring={measuring}
			sensors={sensors}
			{...handlers}
		>
			<div className="board-scroll">
				<div className="board">
					<SortableContext
						items={displayBoard.columns.map((column) => column.id)}
						strategy={horizontalListSortingStrategy}
					>
						<AnimatePresence initial={false}>
							{displayBoard.columns.map((column) => (
								<SortableColumn column={column} key={column.id} />
							))}
						</AnimatePresence>
					</SortableContext>
					<AddColumn isEditing={isAddingColumn} onEditingChange={setAddingColumn} />
				</div>
			</div>
			<DragOverlay dropAnimation={DROP_ANIMATION}>
				{active ? <DragPreview active={active} board={displayBoard} /> : null}
			</DragOverlay>
		</DndContext>
	);
}
