import type { BoardCard } from '../../../shared/types/board-card';

/**
 * Where a card dropped at `visibleIndex` of a filtered list goes in the full column:
 * before the next visible card, else after the previous one, else at the end
 */
export function resolveFullIndex(
	visible: BoardCard[],
	visibleIndex: number,
	fullCards: BoardCard[],
	cardId: string,
): number {
	const others = fullCards.filter((card) => card.id !== cardId);
	const next = visible[visibleIndex + 1];
	if (next) {
		const index = others.findIndex((card) => card.id === next.id);
		if (index !== -1) {
			return index;
		}
	}
	const previous = visible[visibleIndex - 1];
	if (previous) {
		const index = others.findIndex((card) => card.id === previous.id);
		if (index !== -1) {
			return index + 1;
		}
	}
	return others.length;
}
