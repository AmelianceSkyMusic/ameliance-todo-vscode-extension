import { DEFAULT_COLUMN_TITLES } from '../../shared/column/default-column-titles';
import { addColumn } from './add-column';

import type { IdFactory } from '../../shared/ids/id-factory';
import type { Board } from '../../shared/types/board';

export function createDefaultColumns(board: Board, createId: IdFactory): Board {
	return DEFAULT_COLUMN_TITLES.reduce(
		(nextBoard, title) => addColumn(nextBoard, title, createId),
		board,
	);
}
