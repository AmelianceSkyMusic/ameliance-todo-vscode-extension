import { getCardTags } from '../../shared/card/get-card-tags';

import type { Board } from '../../shared/types/board';
import type { TagCount } from './tag-count';

/** Every tag on the board with its card count: most used first, ties in order of appearance */
export function collectTags(board: Board): TagCount[] {
	const counts = new Map<string, number>();
	for (const column of board.columns) {
		for (const card of column.cards) {
			for (const tag of getCardTags(card)) {
				counts.set(tag, (counts.get(tag) ?? 0) + 1);
			}
		}
	}
	return [...counts]
		.map(([tag, count]) => ({ count, tag }))
		.sort((left, right) => right.count - left.count);
}
