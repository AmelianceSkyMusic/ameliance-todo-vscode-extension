import { isCheckDone } from '../../shared/card/is-check-done';
import { isDoneColumn } from '../../shared/column/is-done-column';

import type { BoardCard } from '../../shared/types/board-card';

/** Entering a done column checks the card, leaving it unchecks a checked card */
export function applyDoneRule(card: BoardCard, fromTitle: string, toTitle: string): BoardCard {
	const wasDone = isDoneColumn(fromTitle);
	const isDone = isDoneColumn(toTitle);

	if (isDone && !wasDone && !isCheckDone(card.check)) {
		return { ...card, check: 'x' };
	}
	if (wasDone && !isDone && isCheckDone(card.check)) {
		return { ...card, check: ' ' };
	}
	return card;
}
