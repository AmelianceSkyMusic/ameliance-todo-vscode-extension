import { findCardLocation } from './find-card-location';
import { updateColumn } from './update-column';

import type { IdFactory } from '../../shared/ids/id-factory';
import type { Board } from '../../shared/types/board';

export function duplicateCard(board: Board, cardId: string, createId: IdFactory): Board {
	const location = findCardLocation(board, cardId);
	if (!location) {
		return board;
	}
	const copy = { ...location.card, id: createId('card') };
	return updateColumn(board, location.column.id, (column) => ({
		...column,
		cards: [
			...column.cards.slice(0, location.cardIndex + 1),
			copy,
			...column.cards.slice(location.cardIndex + 1),
		],
	}));
}
