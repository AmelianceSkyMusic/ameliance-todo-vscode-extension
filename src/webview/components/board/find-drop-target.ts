import { findCardLocation } from '../../operations/find-card-location';

import type { Board } from '../../../shared/types/board';
import type { BoardColumn } from '../../../shared/types/board-column';

export type DropTarget = {
	column: BoardColumn;
	/** Index of the card under the pointer, or `-1` when the pointer is over the column itself */
	overIndex: number;
};

export function findDropTarget(board: Board, overId: string): DropTarget | null {
	const column = board.columns.find((candidate) => candidate.id === overId);
	if (column) {
		return { column, overIndex: -1 };
	}
	const location = findCardLocation(board, overId);
	return location ? { column: location.column, overIndex: location.cardIndex } : null;
}
