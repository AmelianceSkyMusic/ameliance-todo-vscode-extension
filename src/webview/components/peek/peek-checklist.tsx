import { useMemo, useState } from 'react';

import { Plus } from 'lucide-react';

import { addSubtask } from '../../../shared/card/add-subtask';
import { getSubtasks } from '../../../shared/card/get-subtasks';
import { isCheckDone } from '../../../shared/card/is-check-done';
import { useTranslator } from '../../i18n/use-translator';
import { updateCardAction } from '../../store/actions/update-card-action';
import { PeekChecklistItem } from './peek-checklist-item';

import type { KeyboardEvent } from 'react';

import type { BoardCard } from '../../../shared/types/board-card';

type PeekChecklistProps = {
	card: BoardCard;
};

export function PeekChecklist({ card }: PeekChecklistProps) {
	const translator = useTranslator();
	const subtasks = useMemo(() => getSubtasks(card.body), [card.body]);
	const done = subtasks.filter((subtask) => isCheckDone(subtask.check)).length;
	const [draft, setDraft] = useState('');

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.key === 'Enter' && draft.trim() !== '') {
			event.preventDefault();
			updateCardAction(card.id, { body: addSubtask(card.body, draft) });
			setDraft('');
		}
		if (event.key === 'Escape' && draft !== '') {
			event.stopPropagation();
			setDraft('');
		}
	};

	return (
		<section className="peek-section">
			<h2 className="peek-section__title">
				{translator.text('subtasks')}
				{subtasks.length > 0 ? (
					<span className="peek-section__count">
						{done}/{subtasks.length}
					</span>
				) : null}
			</h2>
			<ul className="peek-checklist">
				{subtasks.map((subtask) => (
					<PeekChecklistItem
						card={card}
						key={`${subtask.line}:${subtask.text}`}
						subtask={subtask}
					/>
				))}
				<li className="peek-checklist__item peek-checklist__item--new">
					<Plus aria-hidden className="peek-checklist__plus" size={14} />
					<input
						aria-label={translator.text('addSubtask')}
						className="peek-checklist__input"
						onChange={(event) => setDraft(event.target.value)}
						onKeyDown={handleKeyDown}
						placeholder={translator.text('addSubtask')}
						spellCheck={false}
						value={draft}
					/>
				</li>
			</ul>
		</section>
	);
}
