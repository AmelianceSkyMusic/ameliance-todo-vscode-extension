import { createDefaultColumns } from '../../operations/create-default-columns';
import { createWebviewId } from '../create-webview-id';
import { useBoardStore } from '../use-board-store';

export function createDefaultColumnsAction(): void {
	const { board, commit } = useBoardStore.getState();
	commit(createDefaultColumns(board, createWebviewId));
}
