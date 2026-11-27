import { duplicateCard } from '../../operations/duplicate-card';
import { createWebviewId } from '../create-webview-id';
import { useBoardStore } from '../use-board-store';

export function duplicateCardAction(cardId: string): void {
	const { board, commit } = useBoardStore.getState();
	commit(duplicateCard(board, cardId, createWebviewId));
}
