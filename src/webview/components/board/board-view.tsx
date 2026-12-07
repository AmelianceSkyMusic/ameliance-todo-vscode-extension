import { DragDropProvider } from '@dnd-kit/react';
import { AnimatePresence } from 'motion/react';
import { useShallow } from 'zustand/react/shallow';

import { useBoardStore } from '../../store/use-board-store';
import { SortableColumn } from '../column/sortable-column';
import { AddColumn } from './add-column';
import { BOARD_SENSORS } from './board-sensors';
import { EmptyBoard } from './empty-board';
import { resolveBoardPlugins } from './resolve-board-plugins';
import { useBoardDnd } from './use-board-dnd';

import './board-view.css';

export function BoardView() {
	const board = useBoardStore((state) => state.board);
	const filters = useBoardStore(useShallow((state) => ({ query: state.query, tags: state.tags })));
	const { groups, handlers } = useBoardDnd(board, filters);
	const isAddingColumn = useBoardStore((state) => state.addingColumn);
	const setAddingColumn = useBoardStore((state) => state.setAddingColumn);

	if (board.columns.length === 0 && !isAddingColumn) {
		return <EmptyBoard onAddColumn={() => setAddingColumn(true)} />;
	}

	return (
		<DragDropProvider plugins={resolveBoardPlugins} sensors={BOARD_SENSORS} {...handlers}>
			<div className="board-scroll">
				<div className="board">
					<AnimatePresence initial={false}>
						{board.columns.map((column, index) => (
							<SortableColumn
								cards={groups[column.id] ?? []}
								column={column}
								index={index}
								key={column.id}
							/>
						))}
					</AnimatePresence>
					<AddColumn isEditing={isAddingColumn} onEditingChange={setAddingColumn} />
				</div>
			</div>
		</DragDropProvider>
	);
}
