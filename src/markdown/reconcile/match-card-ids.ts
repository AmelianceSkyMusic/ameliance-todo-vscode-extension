import type { BoardCard } from '../../shared/types/board-card';
import type { BoardColumn } from '../../shared/types/board-column';

type LocatedCard = {
	card: BoardCard;
	columnId: string;
};

type CardMatcher = (previous: BoardCard, next: BoardCard) => boolean;

const MATCHERS: CardMatcher[] = [
	(previous, next) =>
		previous.check === next.check && previous.title === next.title && previous.body === next.body,
	(previous, next) => previous.title === next.title,
];

function locateCards(columns: BoardColumn[]): LocatedCard[] {
	return columns.flatMap((column) => column.cards.map((card) => ({ card, columnId: column.id })));
}

/**
 * Maps every next card id to a previous card id. `nextColumnIds` are the already reconciled ids of
 * the next columns, so a card that stayed in its column wins over a copy elsewhere
 */
export function matchCardIds(
	previous: BoardColumn[],
	next: BoardColumn[],
	nextColumnIds: string[],
): Map<string, string> {
	const previousCards = locateCards(previous);
	const nextCards = next.flatMap((column, index) =>
		column.cards.map((card) => ({ card, columnId: nextColumnIds[index] ?? column.id })),
	);
	const used = new Set<string>();
	const result = new Map<string, string>();

	for (const matcher of MATCHERS) {
		for (const located of nextCards) {
			if (result.has(located.card.id)) {
				continue;
			}
			const candidates = previousCards.filter(
				(candidate) => !used.has(candidate.card.id) && matcher(candidate.card, located.card),
			);
			const match =
				candidates.find((candidate) => candidate.columnId === located.columnId) ??
				candidates[0];
			if (match) {
				used.add(match.card.id);
				result.set(located.card.id, match.card.id);
			}
		}
	}

	return result;
}
