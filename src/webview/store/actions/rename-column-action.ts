import { renameColumn } from '../../operations/rename-column';
import { useBoardStore } from '../use-board-store';

export function renameColumnAction(columnId: string, title: string): void {
	const { board, commit } = useBoardStore.getState();
	const column = board.columns.find((candidate) => candidate.id === columnId);
	if (column && column.title !== title.trim() && title.trim() !== '') {
		commit(renameColumn(board, columnId, title));
	}
}
