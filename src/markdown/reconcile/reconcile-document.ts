import { matchCardIds } from './match-card-ids';
import { matchColumnIds } from './match-column-ids';

import type { Board } from '../../shared/types/board';
import type { BoardDocument } from '../types/board-document';
import type { CardSource } from '../types/card-source';
import type { ColumnSource } from '../types/column-source';

/** Gives the cards and columns of `next` the ids they had in `previous`, matched by content */
export function reconcileDocument(previous: Board | null, next: BoardDocument): BoardDocument {
	if (!previous) {
		return next;
	}

	const columnIds = matchColumnIds(previous.columns, next.board.columns);
	const cardIds = matchCardIds(previous.columns, next.board.columns, columnIds);
	const resolveCardId = (id: string): string => cardIds.get(id) ?? id;

	const columns: Record<string, ColumnSource> = {};
	const cards: Record<string, CardSource> = {};

	const boardColumns = next.board.columns.map((column, index) => {
		const id = columnIds[index] ?? column.id;
		const source = next.columns[column.id];
		if (source) {
			columns[id] = { ...source, cardIds: source.cardIds.map(resolveCardId) };
		}
		return {
			...column,
			cards: column.cards.map((card) => {
				const cardId = resolveCardId(card.id);
				const cardSource = next.cards[card.id];
				if (cardSource) {
					cards[cardId] = cardSource;
				}
				return { ...card, id: cardId };
			}),
			id,
		};
	});

	return {
		...next,
		board: { ...next.board, columns: boardColumns },
		cards,
		columns,
	};
}
