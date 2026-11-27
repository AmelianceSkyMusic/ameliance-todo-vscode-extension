import type { BoardColumn } from '../../shared/types/board-column';

/** Previous column id for every next column: same level and title first, then same position */
export function matchColumnIds(previous: BoardColumn[], next: BoardColumn[]): string[] {
	const used = new Set<string>();

	const byTitle = next.map((column) => {
		const match = previous.find(
			(candidate) =>
				!used.has(candidate.id) &&
				candidate.level === column.level &&
				candidate.title === column.title,
		);
		if (match) {
			used.add(match.id);
		}
		return match?.id ?? null;
	});

	return byTitle.map((matchedId, index) => {
		if (matchedId !== null) {
			return matchedId;
		}
		const samePosition = previous[index];
		if (samePosition && !used.has(samePosition.id)) {
			used.add(samePosition.id);
			return samePosition.id;
		}
		return next[index]?.id ?? '';
	});
}
