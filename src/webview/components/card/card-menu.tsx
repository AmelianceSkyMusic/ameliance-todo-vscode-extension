import { Check, Circle, Copy, PanelRightOpen, Square, SquareDashed, Trash2 } from 'lucide-react';

import { isCheckDone } from '../../../shared/card/is-check-done';
import { getColumnTone } from '../../../shared/column/get-column-tone';
import { splitColumnTitle } from '../../../shared/column/split-column-title';
import { useTranslator } from '../../i18n/use-translator';
import { deleteCardAction } from '../../store/actions/delete-card-action';
import { duplicateCardAction } from '../../store/actions/duplicate-card-action';
import { moveCardToColumnAction } from '../../store/actions/move-card-to-column-action';
import { toggleCardAction } from '../../store/actions/toggle-card-action';
import { updateCardAction } from '../../store/actions/update-card-action';
import { useBoardStore } from '../../store/use-board-store';
import { Menu } from '../menu/menu';
import { MenuGroup } from '../menu/menu-group';
import { MenuItem } from '../menu/menu-item';
import { ToneDot } from '../ui/tone-dot';

import type { BoardCard } from '../../../shared/types/board-card';
import type { MenuAnchor } from '../menu/menu-anchor';

type CardMenuProps = {
	anchor: MenuAnchor;
	card: BoardCard;
	columnId: string;
	onClose: () => void;
};

export function CardMenu({ anchor, card, columnId, onClose }: CardMenuProps) {
	const translator = useTranslator();
	const columns = useBoardStore((state) => state.board.columns);
	const openPeek = useBoardStore((state) => state.openPeek);
	const isDone = isCheckDone(card.check);

	const run = (action: () => void) => () => {
		onClose();
		action();
	};

	return (
		<Menu
			anchor={anchor}
			label={translator.text('taskActions')}
			onClose={onClose}
			ownerId={card.id}
		>
			<MenuGroup>
				<MenuItem
					icon={<PanelRightOpen size={14} />}
					label={translator.text('open')}
					onSelect={run(() => openPeek(card.id))}
				/>
				<MenuItem
					icon={isDone ? <Circle size={14} /> : <Check size={14} />}
					label={isDone ? translator.text('markOpen') : translator.text('markDone')}
					onSelect={run(() => toggleCardAction(card.id))}
				/>
				<MenuItem
					icon={card.check === null ? <Square size={14} /> : <SquareDashed size={14} />}
					label={
						card.check === null
							? translator.text('addCheckbox')
							: translator.text('removeCheckbox')
					}
					onSelect={run(() =>
						updateCardAction(card.id, { check: card.check === null ? ' ' : null }),
					)}
				/>
			</MenuGroup>
			{columns.length > 1 ? (
				<MenuGroup label={translator.text('moveTo')}>
					{columns
						.filter((column) => column.id !== columnId)
						.map((column) => (
							<MenuItem
								icon={<ToneDot tone={getColumnTone(column.title)} />}
								key={column.id}
								label={splitColumnTitle(column.title).text}
								onSelect={run(() => moveCardToColumnAction(card.id, column.id))}
								trailing={column.cards.length}
							/>
						))}
				</MenuGroup>
			) : null}
			<MenuGroup>
				<MenuItem
					icon={<Copy size={14} />}
					label={translator.text('duplicate')}
					onSelect={run(() => duplicateCardAction(card.id))}
				/>
				<MenuItem
					danger
					icon={<Trash2 size={14} />}
					label={translator.text('delete')}
					onSelect={run(() => deleteCardAction(card.id, translator.text('taskDeleted')))}
				/>
			</MenuGroup>
		</Menu>
	);
}
