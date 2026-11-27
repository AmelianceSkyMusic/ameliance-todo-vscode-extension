import { getCardTags } from '../../shared/card/get-card-tags';

import type { BoardCard } from '../../shared/types/board-card';
import type { BoardFilters } from './board-filters';

/** Every search word must appear in the title or body, and the card must carry every chosen tag */
export function matchesFilters(card: BoardCard, filters: BoardFilters): boolean {
	if (filters.tags.length > 0) {
		const tags = getCardTags(card).map((tag) => tag.toLocaleLowerCase());
		if (!filters.tags.every((tag) => tags.includes(tag.toLocaleLowerCase()))) {
			return false;
		}
	}

	const words = filters.query.toLocaleLowerCase().split(/\s+/).filter(Boolean);
	if (words.length === 0) {
		return true;
	}
	const haystack = `${card.title}\n${card.body}`.toLocaleLowerCase();
	return words.every((word) => haystack.includes(word));
}
