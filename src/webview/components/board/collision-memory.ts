import type { UniqueIdentifier } from '@dnd-kit/core';

/** Mutable state shared by the collision detection and the drag handlers of one drag */
export type CollisionMemory = {
	lastOverId: null | UniqueIdentifier;
	/** True for one frame after a card moved into another column, while layouts settle */
	recentlyMoved: boolean;
};
