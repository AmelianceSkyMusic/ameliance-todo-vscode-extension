import type { Board } from '../../shared/types/board';

export function deleteCard(board: Board, cardId: string): Board {
	return {
		...board,
		columns: board.columns.map((column) =>
			column.cards.some((card) => card.id === cardId)
				? { ...column, cards: column.cards.filter((card) => card.id !== cardId) }
				: column,
		),
	};
}
