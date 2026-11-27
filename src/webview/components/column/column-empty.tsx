import { useTranslator } from '../../i18n/use-translator';
import { useBoardStore } from '../../store/use-board-store';

import './column-empty.css';

type ColumnEmptyProps = {
	isFiltered: boolean;
};

export function ColumnEmpty({ isFiltered }: ColumnEmptyProps) {
	const translator = useTranslator();
	const isDragging = useBoardStore((state) => state.dragging);

	if (isDragging) {
		return <div className="column-empty column-empty--drop">{translator.text('dropHere')}</div>;
	}
	return (
		<div className="column-empty">
			{isFiltered ? translator.text('noMatches') : translator.text('noTasks')}
		</div>
	);
}
