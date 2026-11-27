import { findCardLocation } from '../../operations/find-card-location';
import { moveCard } from '../../operations/move-card';
import { useBoardStore } from '../use-board-store';

/** Moves a card to the top of another column, as a menu or the peek panel would */
export function moveCardToColumnAction(cardId: string, columnId: string): void {
	const { board, commit, flashCard, settings } = useBoardStore.getState();
	const location = findCardLocation(board, cardId);
	if (!location || location.column.id === columnId) {
		return;
	}
	commit(moveCard(board, cardId, columnId, 0, { autoCheck: settings.autoCheckInDoneColumn }));
	flashCard(cardId);
}
