import type { Board } from '../../shared/types/board';

export function moveColumn(board: Board, columnId: string, toIndex: number): Board {
	const fromIndex = board.columns.findIndex((column) => column.id === columnId);
	const column = board.columns[fromIndex];
	if (!column) {
		return board;
	}
	const rest = board.columns.filter((candidate) => candidate.id !== columnId);
	const index = Math.max(0, Math.min(toIndex, rest.length));
	return { ...board, columns: [...rest.slice(0, index), column, ...rest.slice(index)] };
}
