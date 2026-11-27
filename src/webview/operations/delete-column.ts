import type { Board } from '../../shared/types/board';

export function deleteColumn(board: Board, columnId: string): Board {
	return { ...board, columns: board.columns.filter((column) => column.id !== columnId) };
}
