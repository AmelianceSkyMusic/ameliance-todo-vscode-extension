import { closestCenter, pointerWithin, rectIntersection } from '@dnd-kit/core';

import type { CollisionDetection } from '@dnd-kit/core';

function typeOf(data: { current?: { type?: unknown } | null } | undefined): unknown {
	return data?.current?.type;
}

/**
 * Columns sort among columns only. A card prefers the card under the pointer; over the empty part
 * of a column it snaps to the closest card of that column, or to the column itself
 */
export const boardCollisionDetection: CollisionDetection = (args) => {
	if (typeOf(args.active.data) === 'column') {
		return closestCenter({
			...args,
			droppableContainers: args.droppableContainers.filter(
				(container) => typeOf(container.data) === 'column',
			),
		});
	}

	const pointerHits = pointerWithin(args);
	const hits = pointerHits.length > 0 ? pointerHits : rectIntersection(args);
	const cardHit = hits.find(
		(hit) =>
			hit.id !== args.active.id &&
			typeOf(args.droppableContainers.find((container) => container.id === hit.id)?.data) ===
				'card',
	);
	if (cardHit) {
		return [cardHit];
	}

	const columnHit = hits.find(
		(hit) =>
			typeOf(args.droppableContainers.find((container) => container.id === hit.id)?.data) ===
			'column',
	);
	if (!columnHit) {
		return hits;
	}

	const columnCards = args.droppableContainers.filter(
		(container) =>
			typeOf(container.data) === 'card' &&
			container.data.current?.columnId === columnHit.id &&
			container.id !== args.active.id,
	);
	if (columnCards.length === 0) {
		return [columnHit];
	}
	return closestCenter({ ...args, droppableContainers: columnCards });
};
