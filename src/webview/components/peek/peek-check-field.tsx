import { useState } from 'react';

import { Check, ChevronDown } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

import { useTranslator } from '../../i18n/use-translator';
import { updateCardAction } from '../../store/actions/update-card-action';
import { CheckGlyph } from '../card/check-glyph';
import { anchorBelow } from '../menu/anchor-below';
import { Menu } from '../menu/menu';
import { MenuItem } from '../menu/menu-item';
import { CHECK_OPTIONS } from './check-options';

import type { BoardCard } from '../../../shared/types/board-card';
import type { MenuAnchor } from '../menu/menu-anchor';

type PeekCheckFieldProps = {
	card: BoardCard;
};

function isSameCheck(left: null | string, right: null | string): boolean {
	return left === right || (left?.toLowerCase() === 'x' && right?.toLowerCase() === 'x');
}

export function PeekCheckField({ card }: PeekCheckFieldProps) {
	const translator = useTranslator();
	const [menu, setMenu] = useState<MenuAnchor | null>(null);
	const current =
		CHECK_OPTIONS.find((option) => isSameCheck(option.check, card.check)) ?? CHECK_OPTIONS[0];
	const ownerId = `check-${card.id}`;

	return (
		<>
			<button
				className="peek-field__control"
				data-menu-owner={ownerId}
				onClick={(event) => setMenu(menu ? null : anchorBelow(event.currentTarget))}
				type="button"
			>
				{card.check === null ? null : <CheckGlyph check={card.check} />}
				<span>{current ? translator.text(current.label) : ''}</span>
				<ChevronDown aria-hidden className="peek-field__chevron" size={13} />
			</button>
			<AnimatePresence>
				{menu ? (
					<Menu
						anchor={menu}
						label={translator.text('checkbox')}
						onClose={() => setMenu(null)}
						ownerId={ownerId}
					>
						{CHECK_OPTIONS.map((option) => (
							<MenuItem
								icon={isSameCheck(option.check, card.check) ? <Check size={14} /> : null}
								key={option.label}
								label={translator.text(option.label)}
								onSelect={() => {
									setMenu(null);
									updateCardAction(card.id, { check: option.check });
								}}
							/>
						))}
					</Menu>
				) : null}
			</AnimatePresence>
		</>
	);
}
