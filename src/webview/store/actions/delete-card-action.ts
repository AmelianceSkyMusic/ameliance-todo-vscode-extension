import { deleteCard } from '../../operations/delete-card';
import { useBoardStore } from '../use-board-store';

export function deleteCardAction(cardId: string, toast: string): void {
	const { board, closePeek, commit, peekCardId } = useBoardStore.getState();
	if (peekCardId === cardId) {
		closePeek();
	}
	commit(deleteCard(board, cardId), toast);
}
