import { Undo2, XIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

import { useTranslator } from '../../i18n/use-translator';
import { EASE_OUT } from '../../motion/ease-out';
import { historyAction } from '../../store/actions/history-action';
import { useBoardStore } from '../../store/use-board-store';
import { IconButton } from '../ui/icon-button';

import './toasts.css';

export function Toasts() {
	const translator = useTranslator();
	const toasts = useBoardStore((state) => state.toasts);
	const dismissToast = useBoardStore((state) => state.dismissToast);

	return (
		<div aria-live="polite" className="toasts">
			<AnimatePresence>
				{toasts.map((toast) => (
					<motion.div
						animate={{ opacity: 1, y: 0 }}
						className="toast"
						exit={{ opacity: 0, transition: { duration: 0.16 }, y: 6 }}
						initial={{ opacity: 0, y: 12 }}
						key={toast.id}
						role="status"
						transition={{ duration: 0.26, ease: EASE_OUT }}
					>
						<span className="toast__message">{toast.message}</span>
						{toast.canUndo ? (
							<button
								className="toast__action"
								onClick={() => historyAction('undo')}
								type="button"
							>
								<Undo2 aria-hidden size={13} />
								{translator.text('undo')}
							</button>
						) : null}
						<IconButton
							label={translator.text('close')}
							onClick={() => dismissToast(toast.id)}
							size="sm"
						>
							<XIcon size={13} />
						</IconButton>
					</motion.div>
				))}
			</AnimatePresence>
		</div>
	);
}
