import { closestCenter, pointerWithin, rectIntersection } from '@dnd-kit/core';

import type { Collision, CollisionDetection } from '@dnd-kit/core';

import type { CollisionMemory } from './collision-memory';

function typeOf(data: { current?: { type?: unknown } | null } | undefined): unknown {
	return data?.current?.type;
}

/**
 * Columns sort among columns only. A card prefers the card under the pointer (its own slot too, so
 * it stays put there); over the empty part
 * of a column it snaps to the closest card of that column, or to the column itself.
 * Right after a card changes column the last target is kept for a frame: the layouts shift under
 * the pointer, and answering from stale rects would bounce the card between the two columns
 */
export function createBoardCollisionDetection(memory: CollisionMemory): CollisionDetection {
	const findCardCollisions: CollisionDetection = (args) => {
		const pointerHits = pointerWithin(args);
		const hits = pointerHits.length > 0 ? pointerHits : rectIntersection(args);
		const typeOfHit = (hit: Collision) =>
			typeOf(args.droppableContainers.find((container) => container.id === hit.id)?.data);

		const cardHit = hits.find((hit) => typeOfHit(hit) === 'card');
		if (cardHit) {
			return [cardHit];
		}

		const columnHit = hits.find((hit) => typeOfHit(hit) === 'column');
		if (!columnHit) {
			return hits;
		}

		const columnCards = args.droppableContainers.filter(
			(container) =>
				typeOf(container.data) === 'card' && container.data.current?.columnId === columnHit.id,
		);
		return columnCards.length === 0
			? [columnHit]
			: closestCenter({ ...args, droppableContainers: columnCards });
	};

	return (args) => {
		if (typeOf(args.active.data) === 'column') {
			return closestCenter({
				...args,
				droppableContainers: args.droppableContainers.filter(
					(container) => typeOf(container.data) === 'column',
				),
			});
		}

		if (memory.recentlyMoved && memory.lastOverId !== null) {
			return [{ id: memory.lastOverId }];
		}

		const collisions = findCardCollisions(args);
		const [first] = collisions;
		if (first) {
			memory.lastOverId = first.id;
		}
		return collisions;
	};
}
