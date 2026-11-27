import type { DropAnimation } from '@dnd-kit/core';

const SOURCE_HIDDEN = 'drag-source--dropping';
const OVERLAY_DROPPING = 'drag-overlay--dropping';

/**
 * The landing slot stays hidden for exactly as long as the overlay flies and is shown in the same
 * cleanup that ends the animation, so there is never a frame with zero or two cards.
 * It is hidden with a class, not inline opacity: motion owns the slot's inline opacity
 */
export const DROP_ANIMATION: DropAnimation = {
	duration: 180,
	easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
	sideEffects: ({ active, dragOverlay }) => {
		active.node.classList.add(SOURCE_HIDDEN);
		dragOverlay.node.classList.add(OVERLAY_DROPPING);
		return () => {
			active.node.classList.remove(SOURCE_HIDDEN);
			dragOverlay.node.classList.remove(OVERLAY_DROPPING);
		};
	},
};
