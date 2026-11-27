import type { Board } from '../../shared/types/board';
import type { BoardColumn } from '../../shared/types/board-column';

export function updateColumn(
	board: Board,
	columnId: string,
	update: (column: BoardColumn) => BoardColumn,
): Board {
	return {
		...board,
		columns: board.columns.map((column) => (column.id === columnId ? update(column) : column)),
	};
}
