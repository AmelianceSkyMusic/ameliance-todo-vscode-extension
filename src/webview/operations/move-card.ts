import { applyDoneRule } from './apply-done-rule';
import { findCardLocation } from './find-card-location';

import type { Board } from '../../shared/types/board';

export type MoveCardOptions = {
	autoCheck: boolean;
};

/** Moves a card to `toIndex` of the target column (clamped); same column means reorder */
export function moveCard(
	board: Board,
	cardId: string,
	toColumnId: string,
	toIndex: number,
	options: MoveCardOptions,
): Board {
	const location = findCardLocation(board, cardId);
	const target = board.columns.find((column) => column.id === toColumnId);
	if (!location || !target) {
		return board;
	}

	const isSameColumn = location.column.id === toColumnId;
	const card =
		options.autoCheck && !isSameColumn
			? applyDoneRule(location.card, location.column.title, target.title)
			: location.card;

	const withoutCard = board.columns.map((column) =>
		column.id === location.column.id
			? { ...column, cards: column.cards.filter((candidate) => candidate.id !== cardId) }
			: column,
	);

	const columns = withoutCard.map((column) => {
		if (column.id !== toColumnId) {
			return column;
		}
		const index = Math.max(0, Math.min(toIndex, column.cards.length));
		return {
			...column,
			cards: [...column.cards.slice(0, index), card, ...column.cards.slice(index)],
		};
	});

	return { ...board, columns };
}
