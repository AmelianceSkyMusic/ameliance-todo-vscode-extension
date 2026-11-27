import { useMemo } from 'react';

import { MoreHorizontal } from 'lucide-react';

import { countSubtasks } from '../../../shared/card/count-subtasks';
import { extractTags } from '../../../shared/card/extract-tags';
import { getCheckKind } from '../../../shared/card/get-check-kind';
import { useTranslator } from '../../i18n/use-translator';
import { InlineText } from '../inline/inline-text';
import { anchorBelow } from '../menu/anchor-below';
import { IconButton } from '../ui/icon-button';
import { CardCheckbox } from './card-checkbox';
import { getNotesPreview } from './get-notes-preview';
import { SubtaskMeter } from './subtask-meter';
import { TagPill } from './tag-pill';

import type { BoardCard } from '../../../shared/types/board-card';
import type { MenuAnchor } from '../menu/menu-anchor';

import './card.css';

type CardViewProps = {
	card: BoardCard;
	isOverlay?: boolean;
	isWashed?: boolean;
	onMenu?: (anchor: MenuAnchor) => void;
	onToggle?: () => void;
};

/** The visual card, shared by the board and the drag overlay */
export function CardView({ card, isOverlay, isWashed, onMenu, onToggle }: CardViewProps) {
	const translator = useTranslator();
	const kind = getCheckKind(card.check);
	const subtasks = useMemo(() => countSubtasks(card.body), [card.body]);
	const notes = useMemo(() => getNotesPreview(card.body), [card.body]);
	const bodyTags = useMemo(() => {
		const titleTags = new Set(extractTags(card.title));
		return extractTags(card.body).filter((tag) => !titleTags.has(tag));
	}, [card.body, card.title]);
	const hasMeta = subtasks.total > 0 || bodyTags.length > 0;

	return (
		<article
			className="card"
			data-check={kind}
			data-overlay={isOverlay === true}
			data-washed={isWashed === true}
		>
			{kind === 'none' ? null : (
				<CardCheckbox
					check={card.check}
					label={kind === 'done' ? translator.text('markOpen') : translator.text('markDone')}
					onToggle={onToggle ?? (() => undefined)}
				/>
			)}
			<div className="card__content">
				<p className="card__title">
					<InlineText
						className="card__title-text"
						text={card.title || translator.text('untitled')}
					/>
				</p>
				{notes ? <p className="card__notes">{notes}</p> : null}
				{hasMeta ? (
					<div className="card__meta">
						{subtasks.total > 0 ? (
							<SubtaskMeter count={subtasks} label={translator.text('subtasks')} />
						) : null}
						{bodyTags.map((tag) => (
							<TagPill key={tag} tag={tag} />
						))}
					</div>
				) : null}
			</div>
			{onMenu ? (
				<div className="card__actions">
					<IconButton
						data-menu-owner={card.id}
						label={translator.text('taskActions')}
						onClick={(event) => {
							event.stopPropagation();
							onMenu(anchorBelow(event.currentTarget));
						}}
						onKeyDown={(event) => event.stopPropagation()}
						onPointerDown={(event) => event.stopPropagation()}
						size="sm"
					>
						<MoreHorizontal size={14} />
					</IconButton>
				</div>
			) : null}
		</article>
	);
}
