import { memo, useState } from 'react';

import { useSortable } from '@dnd-kit/react/sortable';
import { AnimatePresence, motion } from 'motion/react';

import { EASE_OUT } from '../../motion/ease-out';
import { toggleCardAction } from '../../store/actions/toggle-card-action';
import { useBoardStore } from '../../store/use-board-store';
import { CardMenu } from './card-menu';
import { CardView } from './card-view';
import { useJustDropped } from './use-just-dropped';

import type { KeyboardEvent, MouseEvent } from 'react';

import type { BoardCard } from '../../../shared/types/board-card';
import type { MenuAnchor } from '../menu/menu-anchor';

type SortableCardProps = {
	card: BoardCard;
	columnId: string;
	index: number;
};

const PRESENCE = {
	animate: { height: 'auto', opacity: 1 },
	exit: { height: 0, opacity: 0, transition: { duration: 0.16, ease: EASE_OUT } },
	initial: { height: 0, opacity: 0 },
};

/** A click this soon after a drop is the end of the drag, not a request to open the card */
const CLICK_AFTER_DROP = 250;

/**
 * The outer element is what dnd-kit lifts and moves (no overlay clone), so it carries no motion
 * styles; add/remove animations live on the inner wrapper
 */
function SortableCardComponent({ card, columnId, index }: SortableCardProps) {
	const { ref } = useSortable({
		accept: 'card',
		group: columnId,
		id: card.id,
		index,
		type: 'card',
	});
	const isBoardDragging = useBoardStore((state) => state.dragging);
	const flashAt = useBoardStore((state) =>
		state.flash?.cardId === card.id ? state.flash.at : null,
	);
	const openPeek = useBoardStore((state) => state.openPeek);
	const isJustDropped = useJustDropped(card.id);
	const isDragged = useBoardStore((state) => state.draggedCardId === card.id);
	const [menu, setMenu] = useState<MenuAnchor | null>(null);

	const handleClick = () => {
		if (Date.now() - useBoardStore.getState().dragEndedAt > CLICK_AFTER_DROP) {
			openPeek(card.id);
		}
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (event.key === 'Enter' && event.target === event.currentTarget) {
			event.preventDefault();
			openPeek(card.id);
		}
	};

	const handleContextMenu = (event: MouseEvent<HTMLDivElement>) => {
		event.preventDefault();
		setMenu({ x: event.clientX, y: event.clientY });
	};

	return (
		<div
			className="card-slot"
			data-card-id={card.id}
			data-dragged={isDragged}
			data-just-dropped={isJustDropped}
			onClick={handleClick}
			onContextMenu={handleContextMenu}
			onKeyDown={handleKeyDown}
			ref={ref}
			role="button"
			tabIndex={0}
		>
			<motion.div
				animate={PRESENCE.animate}
				className="card-slot__body"
				exit={isBoardDragging ? undefined : PRESENCE.exit}
				initial={isBoardDragging ? false : PRESENCE.initial}
				transition={{ duration: 0.22, ease: EASE_OUT }}
			>
				<CardView
					card={card}
					isWashed={flashAt !== null}
					key={flashAt ?? 'card'}
					onMenu={setMenu}
					onToggle={() => toggleCardAction(card.id)}
				/>
			</motion.div>
			<AnimatePresence>
				{menu ? (
					<CardMenu
						anchor={menu}
						card={card}
						columnId={columnId}
						onClose={() => setMenu(null)}
					/>
				) : null}
			</AnimatePresence>
		</div>
	);
}

export const SortableCard = memo(SortableCardComponent);
