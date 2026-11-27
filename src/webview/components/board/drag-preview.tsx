import { getColumnTone } from '../../../shared/column/get-column-tone';
import { CardView } from '../card/card-view';
import { ColumnPill } from '../column/column-pill';

import type { Board } from '../../../shared/types/board';
import type { ActiveDrag } from './active-drag';

import '../column/column.css';
import '../column/column-header.css';

type DragPreviewProps = {
	active: ActiveDrag;
	board: Board;
};

/** What follows the pointer: a lifted card in its column's tone, or a compact column */
export function DragPreview({ active, board }: DragPreviewProps) {
	if (active.kind === 'column') {
		return (
			<section className="column column-overlay" data-tone={getColumnTone(active.column.title)}>
				<header className="column-header">
					<div className="column-header__title">
						<ColumnPill title={active.column.title} />
						<span className="column-header__count">{active.column.cards.length}</span>
					</div>
				</header>
			</section>
		);
	}

	const column = board.columns.find((candidate) =>
		candidate.cards.some((card) => card.id === active.card.id),
	);
	return (
		<div data-tone={getColumnTone(column?.title ?? '')}>
			<CardView card={active.card} isOverlay />
		</div>
	);
}
