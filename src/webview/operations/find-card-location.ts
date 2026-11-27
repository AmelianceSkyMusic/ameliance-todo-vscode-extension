import type { Board } from '../../shared/types/board';
import type { CardLocation } from './card-location';

export function findCardLocation(board: Board, cardId: string): CardLocation | null {
	for (const [columnIndex, column] of board.columns.entries()) {
		const cardIndex = column.cards.findIndex((card) => card.id === cardId);
		const card = column.cards[cardIndex];
		if (card) {
			return { card, cardIndex, column, columnIndex };
		}
	}
	return null;
}
