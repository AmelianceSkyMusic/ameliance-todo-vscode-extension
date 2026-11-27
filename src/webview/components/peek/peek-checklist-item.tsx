import { useState } from 'react';

import { XIcon } from 'lucide-react';

import { removeSubtask } from '../../../shared/card/remove-subtask';
import { setSubtaskText } from '../../../shared/card/set-subtask-text';
import { toggleSubtask } from '../../../shared/card/toggle-subtask';
import { useTranslator } from '../../i18n/use-translator';
import { updateCardAction } from '../../store/actions/update-card-action';
import { CardCheckbox } from '../card/card-checkbox';
import { IconButton } from '../ui/icon-button';

import type { KeyboardEvent } from 'react';

import type { Subtask } from '../../../shared/card/subtask';
import type { BoardCard } from '../../../shared/types/board-card';

type PeekChecklistItemProps = {
	card: BoardCard;
	subtask: Subtask;
};

export function PeekChecklistItem({ card, subtask }: PeekChecklistItemProps) {
	const translator = useTranslator();
	const [draft, setDraft] = useState(subtask.text);

	const save = () => {
		if (draft.trim() === '') {
			setDraft(subtask.text);
			return;
		}
		updateCardAction(card.id, { body: setSubtaskText(card.body, subtask.line, draft) });
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.key === 'Enter') {
			event.preventDefault();
			event.currentTarget.blur();
		}
		if (event.key === 'Escape') {
			event.preventDefault();
			event.stopPropagation();
			setDraft(subtask.text);
		}
	};

	return (
		<li className="peek-checklist__item" data-check={subtask.check}>
			<CardCheckbox
				check={subtask.check}
				label={subtask.text}
				onToggle={() =>
					updateCardAction(card.id, { body: toggleSubtask(card.body, subtask.line) })
				}
				size="sm"
			/>
			<input
				aria-label={translator.text('subtasks')}
				className="peek-checklist__input"
				onBlur={save}
				onChange={(event) => setDraft(event.target.value)}
				onKeyDown={handleKeyDown}
				spellCheck={false}
				value={draft}
			/>
			<IconButton
				className="peek-checklist__remove"
				label={translator.text('deleteSubtask')}
				onClick={() =>
					updateCardAction(card.id, { body: removeSubtask(card.body, subtask.line) })
				}
				size="sm"
			>
				<XIcon size={13} />
			</IconButton>
		</li>
	);
}
