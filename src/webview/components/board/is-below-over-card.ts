import type { DragOverEvent } from '@dnd-kit/core';

/**
 * A card entering another column goes after the card under it when the dragged card's centre is
 * below that card's centre, otherwise before it
 */
export function isBelowOverCard(event: DragOverEvent): boolean {
	const dragged = event.active.rect.current.translated;
	const over = event.over?.rect;
	if (dragged === null || over === undefined) {
		return false;
	}
	return dragged.top + dragged.height / 2 > over.top + over.height / 2;
}
