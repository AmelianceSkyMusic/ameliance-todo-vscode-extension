import { useState } from 'react';

import { Check, ChevronDown } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

import { getColumnTone } from '../../../shared/column/get-column-tone';
import { splitColumnTitle } from '../../../shared/column/split-column-title';
import { useTranslator } from '../../i18n/use-translator';
import { moveCardToColumnAction } from '../../store/actions/move-card-to-column-action';
import { useBoardStore } from '../../store/use-board-store';
import { ColumnPill } from '../column/column-pill';
import { anchorBelow } from '../menu/anchor-below';
import { Menu } from '../menu/menu';
import { MenuItem } from '../menu/menu-item';
import { ToneDot } from '../ui/tone-dot';

import type { BoardColumn } from '../../../shared/types/board-column';
import type { MenuAnchor } from '../menu/menu-anchor';

type PeekStatusFieldProps = {
	cardId: string;
	column: BoardColumn;
};

export function PeekStatusField({ cardId, column }: PeekStatusFieldProps) {
	const translator = useTranslator();
	const columns = useBoardStore((state) => state.board.columns);
	const [menu, setMenu] = useState<MenuAnchor | null>(null);
	const ownerId = `status-${cardId}`;

	return (
		<>
			<button
				className="peek-field__control"
				data-menu-owner={ownerId}
				onClick={(event) => setMenu(menu ? null : anchorBelow(event.currentTarget))}
				type="button"
			>
				<ColumnPill title={column.title} />
				<ChevronDown aria-hidden className="peek-field__chevron" size={13} />
			</button>
			<AnimatePresence>
				{menu ? (
					<Menu
						anchor={menu}
						label={translator.text('status')}
						onClose={() => setMenu(null)}
						ownerId={ownerId}
					>
						{columns.map((candidate) => (
							<MenuItem
								icon={<ToneDot tone={getColumnTone(candidate.title)} />}
								key={candidate.id}
								label={splitColumnTitle(candidate.title).text}
								onSelect={() => {
									setMenu(null);
									moveCardToColumnAction(cardId, candidate.id);
								}}
								trailing={candidate.id === column.id ? <Check size={13} /> : undefined}
							/>
						))}
					</Menu>
				) : null}
			</AnimatePresence>
		</>
	);
}
