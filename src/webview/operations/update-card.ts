import type { Board } from '../../shared/types/board';
import type { BoardCard } from '../../shared/types/board-card';
import type { CardContent } from '../../shared/types/card-content';

export function updateCard(board: Board, cardId: string, patch: Partial<CardContent>): Board {
	return {
		...board,
		columns: board.columns.map((column) =>
			column.cards.some((card) => card.id === cardId)
				? {
						...column,
						cards: column.cards.map((card): BoardCard =>
							card.id === cardId ? { ...card, ...patch } : card,
						),
					}
				: column,
		),
	};
}
