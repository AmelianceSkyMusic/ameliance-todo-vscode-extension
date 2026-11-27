import { ArrowUpToLine, PanelLeftClose, Pencil, Trash2 } from 'lucide-react';

import { useTranslator } from '../../i18n/use-translator';
import { deleteColumnAction } from '../../store/actions/delete-column-action';
import { useBoardStore } from '../../store/use-board-store';
import { Menu } from '../menu/menu';
import { MenuGroup } from '../menu/menu-group';
import { MenuItem } from '../menu/menu-item';

import type { BoardColumn } from '../../../shared/types/board-column';
import type { MenuAnchor } from '../menu/menu-anchor';

type ColumnMenuProps = {
	anchor: MenuAnchor;
	column: BoardColumn;
	onClose: () => void;
	onRename: () => void;
};

export function ColumnMenu({ anchor, column, onClose, onRename }: ColumnMenuProps) {
	const translator = useTranslator();
	const openComposer = useBoardStore((state) => state.openComposer);
	const toggleCollapsed = useBoardStore((state) => state.toggleCollapsed);

	const run = (action: () => void) => () => {
		onClose();
		action();
	};

	return (
		<Menu
			anchor={anchor}
			label={translator.text('columnActions')}
			onClose={onClose}
			ownerId={column.id}
		>
			<MenuGroup>
				<MenuItem
					icon={<ArrowUpToLine size={14} />}
					label={translator.text('newTask')}
					onSelect={run(() => openComposer({ columnId: column.id, position: 'start' }))}
				/>
				<MenuItem
					icon={<Pencil size={14} />}
					label={translator.text('rename')}
					onSelect={run(onRename)}
				/>
				<MenuItem
					icon={<PanelLeftClose size={14} />}
					label={translator.text('collapse')}
					onSelect={run(() => toggleCollapsed(column.title))}
				/>
			</MenuGroup>
			<MenuGroup>
				<MenuItem
					danger
					icon={<Trash2 size={14} />}
					label={translator.text('deleteColumn')}
					onSelect={run(() =>
						deleteColumnAction(
							column.id,
							translator.text('columnDeleted', { title: column.title }),
						),
					)}
					trailing={
						column.cards.length > 0
							? translator.plural('tasks', column.cards.length)
							: undefined
					}
				/>
			</MenuGroup>
		</Menu>
	);
}
