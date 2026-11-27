import { useState } from 'react';

import { MoreHorizontal, Plus } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

import { useTranslator } from '../../i18n/use-translator';
import { renameColumnAction } from '../../store/actions/rename-column-action';
import { useBoardStore } from '../../store/use-board-store';
import { anchorBelow } from '../menu/anchor-below';
import { IconButton } from '../ui/icon-button';
import { ColumnMenu } from './column-menu';
import { ColumnPill } from './column-pill';
import { ColumnTitleInput } from './column-title-input';

import type { DraggableAttributes, DraggableSyntheticListeners } from '@dnd-kit/core';

import type { BoardColumn } from '../../../shared/types/board-column';
import type { MenuAnchor } from '../menu/menu-anchor';

import './column-header.css';

type ColumnHeaderProps = {
	attributes: DraggableAttributes;
	column: BoardColumn;
	count: string;
	listeners: DraggableSyntheticListeners;
	setActivatorRef: (element: HTMLElement | null) => void;
};

export function ColumnHeader({
	attributes,
	column,
	count,
	listeners,
	setActivatorRef,
}: ColumnHeaderProps) {
	const translator = useTranslator();
	const openComposer = useBoardStore((state) => state.openComposer);
	const [isRenaming, setIsRenaming] = useState(false);
	const [menu, setMenu] = useState<MenuAnchor | null>(null);

	if (isRenaming) {
		return (
			<header className="column-header">
				<ColumnTitleInput
					initialValue={column.title}
					label={translator.text('rename')}
					onCancel={() => setIsRenaming(false)}
					onSubmit={(title) => {
						setIsRenaming(false);
						renameColumnAction(column.id, title);
					}}
				/>
			</header>
		);
	}

	return (
		<header
			className="column-header"
			onDoubleClick={() => setIsRenaming(true)}
			ref={setActivatorRef}
			{...attributes}
			{...listeners}
		>
			<div className="column-header__title">
				<ColumnPill title={column.title} />
				<span className="column-header__count">{count}</span>
			</div>
			<div className="column-header__actions" onPointerDown={(event) => event.stopPropagation()}>
				<IconButton
					label={translator.text('newTask')}
					onClick={() => openComposer({ columnId: column.id, position: 'end' })}
					size="sm"
				>
					<Plus size={14} />
				</IconButton>
				<IconButton
					data-menu-owner={column.id}
					label={translator.text('columnActions')}
					onClick={(event) => setMenu(menu ? null : anchorBelow(event.currentTarget))}
					size="sm"
				>
					<MoreHorizontal size={14} />
				</IconButton>
			</div>
			<AnimatePresence>
				{menu ? (
					<ColumnMenu
						anchor={menu}
						column={column}
						onClose={() => setMenu(null)}
						onRename={() => setIsRenaming(true)}
					/>
				) : null}
			</AnimatePresence>
		</header>
	);
}
