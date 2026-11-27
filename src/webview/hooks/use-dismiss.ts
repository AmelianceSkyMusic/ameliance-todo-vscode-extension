import { useEffect } from 'react';

import type { RefObject } from 'react';

function isOwnTrigger(target: EventTarget | null, ownerId: string | undefined): boolean {
	return (
		ownerId !== undefined &&
		target instanceof Element &&
		target.closest(`[data-menu-owner="${CSS.escape(ownerId)}"]`) !== null
	);
}

/**
 * Calls `onDismiss` on a pointer press outside `ref`, on Escape, and when the window blurs.
 * A press on the element marked `data-menu-owner={ownerId}` is left to that trigger to toggle
 */
export function useDismiss(
	ref: RefObject<HTMLElement | null>,
	onDismiss: () => void,
	ownerId?: string,
): void {
	useEffect(() => {
		const handlePointerDown = (event: PointerEvent) => {
			if (
				ref.current &&
				event.target instanceof Node &&
				!ref.current.contains(event.target) &&
				!isOwnTrigger(event.target, ownerId)
			) {
				onDismiss();
			}
		};
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				event.stopPropagation();
				onDismiss();
			}
		};
		window.addEventListener('pointerdown', handlePointerDown, true);
		window.addEventListener('keydown', handleKeyDown, true);
		window.addEventListener('blur', onDismiss);
		return () => {
			window.removeEventListener('pointerdown', handlePointerDown, true);
			window.removeEventListener('keydown', handleKeyDown, true);
			window.removeEventListener('blur', onDismiss);
		};
	}, [ref, onDismiss, ownerId]);
}
