import { toggleCard } from '../../operations/toggle-card';
import { useBoardStore } from '../use-board-store';

export function toggleCardAction(cardId: string): void {
	const { board, commit } = useBoardStore.getState();
	commit(toggleCard(board, cardId));
}
