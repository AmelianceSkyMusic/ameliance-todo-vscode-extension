import type { IdFactory } from '../../shared/ids/id-factory';
import type { Board } from '../../shared/types/board';

/** Adds a column with the heading level of its neighbours (or `##`) */
export function addColumn(
	board: Board,
	title: string,
	createId: IdFactory,
	index: number = board.columns.length,
): Board {
	const trimmed = title.replace(/\s+/g, ' ').trim();
	if (trimmed === '') {
		return board;
	}
	const level = board.columns[0]?.level ?? 2;
	const column = { cards: [], id: createId('column'), level, title: trimmed };
	const position = Math.max(0, Math.min(index, board.columns.length));
	return {
		...board,
		columns: [...board.columns.slice(0, position), column, ...board.columns.slice(position)],
	};
}
