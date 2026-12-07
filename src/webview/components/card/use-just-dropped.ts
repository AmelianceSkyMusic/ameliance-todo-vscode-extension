import { useEffect } from 'react';

import { useBoardStore } from '../../store/use-board-store';

function isInsideCard(target: EventTarget | null, cardId: string): boolean {
	return (
		target instanceof Element && target.closest(`[data-card-id="${CSS.escape(cardId)}"]`) !== null
	);
}

/**
 * True for the card that was just dropped, until the pointer leaves it or a key is pressed.
 * Meanwhile the card looks exactly like the drag overlay did (hover fill, visible actions, the same
 * text rendering), and the first visible change coincides with the normal hover-out
 */
export function useJustDropped(cardId: string): boolean {
	const isJustDropped = useBoardStore((state) => state.droppedCardId === cardId);

	useEffect(() => {
		if (!isJustDropped) {
			return;
		}
		const release = () => useBoardStore.getState().setDroppedCard(null);
		const handlePointerMove = (event: PointerEvent) => {
			if (!isInsideCard(event.target, cardId)) {
				release();
			}
		};
		window.addEventListener('pointermove', handlePointerMove);
		window.addEventListener('keydown', release, { once: true });
		return () => {
			window.removeEventListener('pointermove', handlePointerMove);
			window.removeEventListener('keydown', release);
		};
	}, [cardId, isJustDropped]);

	return isJustDropped;
}
