import { blankLines } from './blank-lines';
import { hasSameOrder } from './has-same-order';
import { renderCard } from './render-card';
import { renderHeading } from './render-heading';

import type { BoardColumn } from '../../shared/types/board-column';
import type { BoardDocument } from '../types/board-document';

function resolveHeadingLine(column: BoardColumn, document: BoardDocument): string {
	const source = document.columns[column.id];
	if (source && source.level === column.level && source.title === column.title) {
		return source.headingLine;
	}
	return renderHeading(column);
}

function resolveGaps(column: BoardColumn, document: BoardDocument): number[] {
	const source = document.columns[column.id];
	const cardIds = column.cards.map((card) => card.id);
	if (source && hasSameOrder(source.cardIds, cardIds)) {
		return source.gaps;
	}
	const gap = source?.cardGap ?? document.style.cardGap;
	return cardIds.slice(1).map(() => gap);
}

export function renderColumn(
	column: BoardColumn,
	document: BoardDocument,
	isLast: boolean,
): string[] {
	const source = document.columns[column.id];
	const intro = source?.intro ?? [];
	const outro = source?.outro ?? [];
	const gapAfter = isLast
		? document.endGap
		: (source?.blankAfter ?? document.style.blankAfterColumn);
	const lines = [resolveHeadingLine(column, document)];

	if (column.cards.length === 0 && intro.length === 0 && outro.length === 0) {
		return [...lines, ...blankLines(gapAfter)];
	}

	const gaps = resolveGaps(column, document);
	lines.push(...blankLines(source?.blankAfterHeading ?? document.style.blankAfterHeading));
	lines.push(...intro);
	column.cards.forEach((card, index) => {
		lines.push(...renderCard(card, document));
		if (index < column.cards.length - 1) {
			lines.push(...blankLines(gaps[index] ?? 0));
		}
	});
	lines.push(...outro);
	lines.push(...blankLines(gapAfter));

	return lines;
}
