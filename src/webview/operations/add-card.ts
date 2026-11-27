import { isDoneColumn } from '../../shared/column/is-done-column';
import { pickMarker } from './pick-marker';
import { updateColumn } from './update-column';

import type { IdFactory } from '../../shared/ids/id-factory';
import type { Board } from '../../shared/types/board';
import type { BoardCard } from '../../shared/types/board-card';

export type AddCardOptions = {
	autoCheck: boolean;
	createId: IdFactory;
	position: 'end' | 'start';
};

export type AddCardResult = {
	board: Board;
	card: BoardCard | null;
};

export function addCard(
	board: Board,
	columnId: string,
	title: string,
	options: AddCardOptions,
): AddCardResult {
	const column = board.columns.find((candidate) => candidate.id === columnId);
	const trimmed = title.replace(/\s+/g, ' ').trim();
	if (!column || trimmed === '') {
		return { board, card: null };
	}

	const card: BoardCard = {
		body: '',
		check: options.autoCheck && isDoneColumn(column.title) ? 'x' : ' ',
		id: options.createId('card'),
		marker: pickMarker(column),
		title: trimmed,
	};

	return {
		board: updateColumn(board, columnId, (target) => ({
			...target,
			cards: options.position === 'start' ? [card, ...target.cards] : [...target.cards, card],
		})),
		card,
	};
}
