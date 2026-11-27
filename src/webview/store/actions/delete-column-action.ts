import { deleteColumn } from '../../operations/delete-column';
import { useBoardStore } from '../use-board-store';

export function deleteColumnAction(columnId: string, toast: string): void {
	const { board, commit } = useBoardStore.getState();
	commit(deleteColumn(board, columnId), toast);
}
