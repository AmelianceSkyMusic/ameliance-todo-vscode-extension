import type { BoardDocument } from '../markdown/types/board-document';
import type { Board } from '../shared/types/board';

/** True when the webview holds ids the host could not keep, so the webview must be re-synced */
export function hasUnknownIds(board: Board, document: BoardDocument): boolean {
	return board.columns.some(
		(column) =>
			!document.columns[column.id] || column.cards.some((card) => !document.cards[card.id]),
	);
}
