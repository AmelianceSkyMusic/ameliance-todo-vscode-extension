import type { BoardCard } from '../../shared/types/board-card';
import type { BoardColumn } from '../../shared/types/board-column';

export type CardLocation = {
	card: BoardCard;
	cardIndex: number;
	column: BoardColumn;
	columnIndex: number;
};
