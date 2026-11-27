import { toggleCheck } from '../../shared/card/toggle-check';
import { findCardLocation } from './find-card-location';
import { updateCard } from './update-card';

import type { Board } from '../../shared/types/board';

export function toggleCard(board: Board, cardId: string): Board {
	const location = findCardLocation(board, cardId);
	if (!location) {
		return board;
	}
	return updateCard(board, cardId, { check: toggleCheck(location.card.check) });
}
