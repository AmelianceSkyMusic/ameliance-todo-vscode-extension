import { LayoutGrid, Plus } from 'lucide-react';
import { motion } from 'motion/react';

import { DEFAULT_COLUMN_TITLES } from '../../../shared/column/default-column-titles';
import { getColumnTone } from '../../../shared/column/get-column-tone';
import { useTranslator } from '../../i18n/use-translator';
import { EASE_OUT } from '../../motion/ease-out';
import { createDefaultColumnsAction } from '../../store/actions/create-default-columns-action';
import { ColumnPill } from '../column/column-pill';
import { InlineText } from '../inline/inline-text';
import { Button } from '../ui/button';

import './empty-board.css';

type EmptyBoardProps = {
	onAddColumn: () => void;
};

export function EmptyBoard({ onAddColumn }: EmptyBoardProps) {
	const translator = useTranslator();

	return (
		<motion.div
			animate={{ opacity: 1, y: 0 }}
			className="empty-board"
			initial={{ opacity: 0, y: 8 }}
			transition={{ duration: 0.4, ease: EASE_OUT }}
		>
			<div aria-hidden className="empty-board__preview">
				{DEFAULT_COLUMN_TITLES.map((title, index) => (
					<motion.div
						animate={{ opacity: 1, y: 0 }}
						className="empty-board__lane"
						data-tone={getColumnTone(title)}
						initial={{ opacity: 0, y: 10 }}
						key={title}
						transition={{ delay: 0.08 + index * 0.06, duration: 0.45, ease: EASE_OUT }}
					>
						<ColumnPill title={title} />
						<span className="empty-board__ghost" />
						<span className="empty-board__ghost empty-board__ghost--short" />
					</motion.div>
				))}
			</div>
			<h1 className="empty-board__title">{translator.text('emptyBoardTitle')}</h1>
			<p className="empty-board__text">
				<InlineText text={translator.text('emptyBoardText')} />
			</p>
			<div className="empty-board__actions">
				<Button onClick={createDefaultColumnsAction} variant="primary">
					<LayoutGrid aria-hidden size={14} />
					{translator.text('createDefaultColumns')}
				</Button>
				<Button onClick={onAddColumn} variant="ghost">
					<Plus aria-hidden size={14} />
					{translator.text('addColumn')}
				</Button>
			</div>
		</motion.div>
	);
}
