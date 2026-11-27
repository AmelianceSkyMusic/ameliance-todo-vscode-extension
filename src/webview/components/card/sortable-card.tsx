import { memo, useState } from 'react';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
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
};

const PRESENCE = {
	animate: { height: 'auto', opacity: 1 },
	exit: { height: 0, opacity: 0, transition: { duration: 0.16, ease: EASE_OUT } },
	initial: { height: 0, opacity: 0 },
};

function SortableCardComponent({ card, columnId }: SortableCardProps) {
	const { attributes, isDragging, listeners, setNodeRef, transform, transition } = useSortable({
		data: { columnId, type: 'card' },
		id: card.id,
	});
	const isBoardDragging = useBoardStore((state) => state.dragging);
	const flashAt = useBoardStore((state) =>
		state.flash?.cardId === card.id ? state.flash.at : null,
	);
	const openPeek = useBoardStore((state) => state.openPeek);
	const isJustDropped = useJustDropped(card.id);
	const [menu, setMenu] = useState<MenuAnchor | null>(null);

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		listeners?.onKeyDown?.(event);
		if (event.key === 'Enter' && !event.defaultPrevented) {
			event.preventDefault();
			openPeek(card.id);
		}
	};

	const handleContextMenu = (event: MouseEvent<HTMLDivElement>) => {
		event.preventDefault();
		setMenu({ x: event.clientX, y: event.clientY });
	};

	return (
		<motion.div
			{...attributes}
			{...listeners}
			animate={PRESENCE.animate}
			className="card-slot"
			data-card-id={card.id}
			data-dragging={isDragging}
			data-just-dropped={isJustDropped}
			exit={isBoardDragging ? undefined : PRESENCE.exit}
			initial={isBoardDragging ? false : PRESENCE.initial}
			onClick={() => openPeek(card.id)}
			onContextMenu={handleContextMenu}
			onKeyDown={handleKeyDown}
			ref={setNodeRef}
			style={{ transform: CSS.Translate.toString(transform), transition }}
			transition={{ duration: 0.22, ease: EASE_OUT }}
		>
			<CardView
				card={card}
				isWashed={flashAt !== null}
				key={flashAt ?? 'card'}
				onMenu={setMenu}
				onToggle={() => toggleCardAction(card.id)}
			/>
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
		</motion.div>
	);
}

export const SortableCard = memo(SortableCardComponent);
