import { useTranslator } from '../../i18n/use-translator';
import { useBoardStore } from '../../store/use-board-store';
import { ColumnPill } from './column-pill';

import type { BoardColumn } from '../../../shared/types/board-column';

import './collapsed-column.css';

type CollapsedColumnProps = {
	column: BoardColumn;
	count: string;
	handleRef: (element: Element | null) => void;
};

export function CollapsedColumn({ column, count, handleRef }: CollapsedColumnProps) {
	const translator = useTranslator();
	const toggleCollapsed = useBoardStore((state) => state.toggleCollapsed);

	return (
		<div
			className="collapsed-column"
			onClick={() => toggleCollapsed(column.title)}
			ref={handleRef}
			title={translator.text('expand')}
		>
			<span className="collapsed-column__count">{count}</span>
			<span className="collapsed-column__pill">
				<ColumnPill title={column.title} />
			</span>
		</div>
	);
}
