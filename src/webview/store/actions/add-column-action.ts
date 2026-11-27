import { addColumn } from '../../operations/add-column';
import { createWebviewId } from '../create-webview-id';
import { useBoardStore } from '../use-board-store';

export function addColumnAction(title: string): void {
	const { board, commit } = useBoardStore.getState();
	const next = addColumn(board, title, createWebviewId);
	if (next !== board) {
		commit(next);
	}
}
