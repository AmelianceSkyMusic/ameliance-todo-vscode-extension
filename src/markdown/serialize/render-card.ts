import { isOrderedMarker } from '../../shared/card/is-ordered-marker';
import { isSameCardContent } from './is-same-card-content';
import { toSingleLine } from './to-single-line';

import type { BoardCard } from '../../shared/types/board-card';
import type { BoardDocument } from '../types/board-document';

function resolveIndent(card: BoardCard, document: BoardDocument): string {
	const sourceIndent = document.cards[card.id]?.indent;
	if (sourceIndent) {
		return sourceIndent;
	}
	return isOrderedMarker(card.marker) ? ' '.repeat(card.marker.length + 1) : document.style.indent;
}

/** Raw lines for an unchanged card, canonical Markdown for a changed or new one */
export function renderCard(card: BoardCard, document: BoardDocument): string[] {
	const source = document.cards[card.id];
	if (source && isSameCardContent(source.content, card)) {
		return source.lines;
	}

	const marker = card.marker || document.style.bullet;
	const checkbox = card.check === null ? null : `[${card.check || ' '}]`;
	const title = toSingleLine(card.title);
	const firstLine = [marker, checkbox, title].filter(Boolean).join(' ');

	if (card.body.trim() === '') {
		return [firstLine];
	}

	const indent = resolveIndent(card, document);
	const bodyLines = card.body
		.replace(/\s+$/, '')
		.split('\n')
		.map((line) => (line.trim() === '' ? '' : `${indent}${line}`));

	return [firstLine, ...bodyLines];
}
