import { useEffect, useMemo, useRef, useState } from 'react';

import { getNotes } from '../../../shared/card/get-notes';
import { setNotes } from '../../../shared/card/set-notes';
import { useTranslator } from '../../i18n/use-translator';
import { updateCardAction } from '../../store/actions/update-card-action';
import { MarkdownBlocks } from '../markdown/markdown-blocks';
import { useAutosize } from './use-autosize';

import type { KeyboardEvent } from 'react';

import type { BoardCard } from '../../../shared/types/board-card';

type PeekNotesProps = {
	card: BoardCard;
};

export function PeekNotes({ card }: PeekNotesProps) {
	const translator = useTranslator();
	const notes = useMemo(() => getNotes(card.body), [card.body]);
	const [isEditing, setIsEditing] = useState(false);
	const [draft, setDraft] = useState(notes);
	const ref = useRef<HTMLTextAreaElement>(null);
	useAutosize(ref, isEditing ? draft : '');

	useEffect(() => {
		if (isEditing) {
			ref.current?.focus();
		}
	}, [isEditing]);

	const startEditing = () => {
		setDraft(notes);
		setIsEditing(true);
	};

	const save = () => {
		setIsEditing(false);
		updateCardAction(card.id, { body: setNotes(card.body, draft) });
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
		if (event.key === 'Escape') {
			event.preventDefault();
			event.stopPropagation();
			event.currentTarget.blur();
		}
	};

	return (
		<section className="peek-section">
			<h2 className="peek-section__title">{translator.text('notes')}</h2>
			{isEditing ? (
				<textarea
					aria-label={translator.text('notes')}
					className="peek-notes__field"
					onBlur={save}
					onChange={(event) => setDraft(event.target.value)}
					onKeyDown={handleKeyDown}
					placeholder={translator.text('notesPlaceholder')}
					ref={ref}
					value={draft}
				/>
			) : (
				<div
					className="peek-notes__preview"
					data-empty={notes === ''}
					onClick={(event) => {
						if (!(event.target instanceof HTMLAnchorElement)) {
							startEditing();
						}
					}}
					onKeyDown={(event) => {
						if (event.key === 'Enter') {
							event.preventDefault();
							startEditing();
						}
					}}
					role="button"
					tabIndex={0}
				>
					{notes === '' ? translator.text('emptyNotes') : <MarkdownBlocks text={notes} />}
				</div>
			)}
		</section>
	);
}
