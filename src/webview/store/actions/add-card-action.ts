import { addCard } from '../../operations/add-card';
import { createWebviewId } from '../create-webview-id';
import { useBoardStore } from '../use-board-store';

import type { BoardCard } from '../../../shared/types/board-card';

export function addCardAction(
	columnId: string,
	title: string,
	position: 'end' | 'start',
): BoardCard | null {
	const { board, commit, settings } = useBoardStore.getState();
	const result = addCard(board, columnId, title, {
		autoCheck: settings.autoCheckInDoneColumn,
		createId: createWebviewId,
		position,
	});
	if (result.card) {
		commit(result.board);
	}
	return result.card;
}
