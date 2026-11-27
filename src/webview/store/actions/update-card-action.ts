import { findCardLocation } from '../../operations/find-card-location';
import { updateCard } from '../../operations/update-card';
import { useBoardStore } from '../use-board-store';

import type { CardContent } from '../../../shared/types/card-content';

export function updateCardAction(cardId: string, patch: Partial<CardContent>): void {
	const { board, commit } = useBoardStore.getState();
	const card = findCardLocation(board, cardId)?.card;
	if (!card) {
		return;
	}
	const next = { ...card, ...patch };
	const changed =
		next.title !== card.title ||
		next.body !== card.body ||
		next.check !== card.check ||
		next.marker !== card.marker;
	if (changed) {
		commit(updateCard(board, cardId, patch));
	}
}
