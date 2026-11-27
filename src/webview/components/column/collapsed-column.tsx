import { useTranslator } from '../../i18n/use-translator';
import { useBoardStore } from '../../store/use-board-store';
import { ColumnPill } from './column-pill';

import type { DraggableAttributes, DraggableSyntheticListeners } from '@dnd-kit/core';

import type { BoardColumn } from '../../../shared/types/board-column';

import './collapsed-column.css';

type CollapsedColumnProps = {
	attributes: DraggableAttributes;
	column: BoardColumn;
	count: string;
	listeners: DraggableSyntheticListeners;
	setActivatorRef: (element: HTMLElement | null) => void;
};

export function CollapsedColumn({
	attributes,
	column,
	count,
	listeners,
	setActivatorRef,
}: CollapsedColumnProps) {
	const translator = useTranslator();
	const toggleCollapsed = useBoardStore((state) => state.toggleCollapsed);

	return (
		<div
			className="collapsed-column"
			onClick={() => toggleCollapsed(column.title)}
			ref={setActivatorRef}
			title={translator.text('expand')}
			{...attributes}
			{...listeners}
		>
			<span className="collapsed-column__count">{count}</span>
			<span className="collapsed-column__pill">
				<ColumnPill title={column.title} />
			</span>
		</div>
	);
}
