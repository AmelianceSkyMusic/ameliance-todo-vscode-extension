import type { BoardCard } from '../../../shared/types/board-card';
import type { BoardColumn } from '../../../shared/types/board-column';

export type ActiveDrag =
	{ card: BoardCard; kind: 'card' } | { column: BoardColumn; kind: 'column' };
