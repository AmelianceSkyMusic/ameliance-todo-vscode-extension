import { updateColumn } from './update-column';

import type { Board } from '../../shared/types/board';

export function renameColumn(board: Board, columnId: string, title: string): Board {
	const trimmed = title.replace(/\s+/g, ' ').trim();
	if (trimmed === '') {
		return board;
	}
	return updateColumn(board, columnId, (column) => ({ ...column, title: trimmed }));
}
