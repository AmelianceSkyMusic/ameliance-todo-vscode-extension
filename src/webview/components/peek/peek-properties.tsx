import { useMemo } from 'react';

import { CircleDot, Hash, SquareCheck } from 'lucide-react';

import { getCardTags } from '../../../shared/card/get-card-tags';
import { useTranslator } from '../../i18n/use-translator';
import { TagPill } from '../card/tag-pill';
import { PeekCheckField } from './peek-check-field';
import { PeekStatusField } from './peek-status-field';

import type { CardLocation } from '../../operations/card-location';

type PeekPropertiesProps = {
	location: CardLocation;
};

export function PeekProperties({ location }: PeekPropertiesProps) {
	const translator = useTranslator();
	const { card, column } = location;
	const tags = useMemo(() => getCardTags(card), [card]);

	return (
		<dl className="peek-properties">
			<div className="peek-field">
				<dt className="peek-field__label">
					<CircleDot aria-hidden size={14} />
					{translator.text('status')}
				</dt>
				<dd>
					<PeekStatusField cardId={card.id} column={column} />
				</dd>
			</div>
			<div className="peek-field">
				<dt className="peek-field__label">
					<SquareCheck aria-hidden size={14} />
					{translator.text('checkbox')}
				</dt>
				<dd>
					<PeekCheckField card={card} />
				</dd>
			</div>
			<div className="peek-field">
				<dt className="peek-field__label">
					<Hash aria-hidden size={14} />
					{translator.text('tags')}
				</dt>
				<dd className="peek-field__tags">
					{tags.length === 0 ? (
						<span className="peek-field__empty">—</span>
					) : (
						tags.map((tag) => <TagPill key={tag} tag={tag} />)
					)}
				</dd>
			</div>
		</dl>
	);
}
