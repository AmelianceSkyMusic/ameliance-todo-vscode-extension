import { useMemo } from 'react';

import { useShallow } from 'zustand/react/shallow';

import { hasActiveFilters } from '../../filters/has-active-filters';
import { summarizeBoard } from '../../filters/summarize-board';
import { useTranslator } from '../../i18n/use-translator';
import { useBoardStore } from '../../store/use-board-store';

export function BoardProgress() {
	const translator = useTranslator();
	const board = useBoardStore((state) => state.board);
	const filters = useBoardStore(useShallow((state) => ({ query: state.query, tags: state.tags })));
	const summary = useMemo(() => summarizeBoard(board, filters), [board, filters]);
	const ratio = summary.total === 0 ? 0 : summary.done / summary.total;

	if (summary.total === 0) {
		return null;
	}

	return (
		<div className="board-progress">
			<span aria-hidden className="board-progress__track">
				<span className="board-progress__fill" style={{ transform: `scaleX(${ratio})` }} />
			</span>
			<span className="board-progress__label">
				{hasActiveFilters(filters)
					? translator.text('shownOfTotal', { shown: summary.shown, total: summary.total })
					: translator.text('progress', { done: summary.done, total: summary.total })}
			</span>
		</div>
	);
}
