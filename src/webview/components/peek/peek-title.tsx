import { useRef, useState } from 'react';

import { useTranslator } from '../../i18n/use-translator';
import { updateCardAction } from '../../store/actions/update-card-action';
import { useAutosize } from './use-autosize';

import type { KeyboardEvent } from 'react';

import type { BoardCard } from '../../../shared/types/board-card';

type PeekTitleProps = {
	card: BoardCard;
};

/** Mounted with `key={card.title}`, so an outside change resets the draft */
export function PeekTitle({ card }: PeekTitleProps) {
	const translator = useTranslator();
	const [draft, setDraft] = useState(card.title);
	const ref = useRef<HTMLTextAreaElement>(null);
	useAutosize(ref, draft);

	const save = () => {
		const title = draft.replace(/\s+/g, ' ').trim();
		if (title === '') {
			setDraft(card.title);
			return;
		}
		updateCardAction(card.id, { title });
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
		if (event.key === 'Enter') {
			event.preventDefault();
			ref.current?.blur();
		}
		if (event.key === 'Escape') {
			event.preventDefault();
			event.stopPropagation();
			setDraft(card.title);
			requestAnimationFrame(() => ref.current?.blur());
		}
	};

	return (
		<textarea
			aria-label={translator.text('titlePlaceholder')}
			className="peek-title"
			onBlur={save}
			onChange={(event) => setDraft(event.target.value.replace(/\n/g, ' '))}
			onKeyDown={handleKeyDown}
			placeholder={translator.text('titlePlaceholder')}
			ref={ref}
			rows={1}
			spellCheck={false}
			value={draft}
		/>
	);
}
