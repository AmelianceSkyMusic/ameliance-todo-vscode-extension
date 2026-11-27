import { useEffect } from 'react';

import { Trash2, XIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

import { getColumnTone } from '../../../shared/column/get-column-tone';
import { useTranslator } from '../../i18n/use-translator';
import { EASE_OUT } from '../../motion/ease-out';
import { findCardLocation } from '../../operations/find-card-location';
import { deleteCardAction } from '../../store/actions/delete-card-action';
import { useBoardStore } from '../../store/use-board-store';
import { IconButton } from '../ui/icon-button';
import { PeekChecklist } from './peek-checklist';
import { PeekNotes } from './peek-notes';
import { PeekProperties } from './peek-properties';
import { PeekTitle } from './peek-title';

import './peek.css';

/** Notion-style side peek: everything about one card, edited in place */
export function PeekPanel() {
	const translator = useTranslator();
	const peekCardId = useBoardStore((state) => state.peekCardId);
	const board = useBoardStore((state) => state.board);
	const closePeek = useBoardStore((state) => state.closePeek);
	const location = peekCardId ? findCardLocation(board, peekCardId) : null;

	useEffect(() => {
		if (!location) {
			return;
		}
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				closePeek();
			}
		};
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [location, closePeek]);

	return (
		<AnimatePresence>
			{location ? (
				<motion.div
					animate={{ opacity: 1 }}
					className="peek-layer"
					exit={{ opacity: 0, transition: { duration: 0.16 } }}
					initial={{ opacity: 0 }}
					key="peek"
					transition={{ duration: 0.2, ease: EASE_OUT }}
				>
					<div aria-hidden className="peek-scrim" onClick={closePeek} />
					<motion.aside
						animate={{ opacity: 1, x: 0 }}
						aria-label={location.card.title}
						className="peek"
						data-tone={getColumnTone(location.column.title)}
						exit={{ opacity: 0, transition: { duration: 0.16, ease: EASE_OUT }, x: 24 }}
						initial={{ opacity: 0, x: 32 }}
						role="dialog"
						transition={{ duration: 0.32, ease: EASE_OUT }}
					>
						<div className="peek__bar">
							<IconButton
								label={translator.text('delete')}
								onClick={() =>
									deleteCardAction(location.card.id, translator.text('taskDeleted'))
								}
							>
								<Trash2 size={15} />
							</IconButton>
							<IconButton label={translator.text('close')} onClick={closePeek}>
								<XIcon size={16} />
							</IconButton>
						</div>
						<div className="peek__scroll">
							<PeekTitle
								card={location.card}
								key={`${location.card.id}:${location.card.title}`}
							/>
							<PeekProperties location={location} />
							<PeekChecklist card={location.card} key={`checklist:${location.card.id}`} />
							<PeekNotes card={location.card} key={`notes:${location.card.id}`} />
						</div>
					</motion.aside>
				</motion.div>
			) : null}
		</AnimatePresence>
	);
}
