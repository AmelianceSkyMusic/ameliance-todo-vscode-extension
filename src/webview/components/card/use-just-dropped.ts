import { useEffect } from 'react';

import { useBoardStore } from '../../store/use-board-store';

/**
 * True for the card that was just dropped. The browser re-evaluates `:hover` only after the pointer
 * moves, so the card keeps the hover fill until the first pointer move or key press; from then on
 * plain `:hover` takes over with the same colour, so nothing blinks
 */
export function useJustDropped(cardId: string): boolean {
	const isJustDropped = useBoardStore((state) => state.droppedCardId === cardId);

	useEffect(() => {
		if (!isJustDropped) {
			return;
		}
		const release = () => useBoardStore.getState().setDroppedCard(null);
		window.addEventListener('pointermove', release, { once: true });
		window.addEventListener('keydown', release, { once: true });
		return () => {
			window.removeEventListener('pointermove', release);
			window.removeEventListener('keydown', release);
		};
	}, [isJustDropped]);

	return isJustDropped;
}
