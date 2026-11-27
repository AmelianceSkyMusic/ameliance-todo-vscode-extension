import { mostCommon } from './most-common';

import type { CardSource } from '../types/card-source';
import type { DocumentStyle } from '../types/document-style';

export type StyleSamples = {
	blankAfterColumns: number[];
	blankAfterHeadings: number[];
	cardGaps: number[];
	cards: CardSource[];
};

const BULLETS = new Set(['*', '+', '-']);

export function detectStyle(samples: StyleSamples): DocumentStyle {
	const bullets = samples.cards
		.map((source) => source.content.marker)
		.filter((marker) => BULLETS.has(marker));
	const indents = samples.cards.map((source) => source.indent).filter((indent) => indent !== null);

	return {
		blankAfterColumn: mostCommon(samples.blankAfterColumns, 1),
		blankAfterHeading: mostCommon(samples.blankAfterHeadings, 1),
		bullet: mostCommon(bullets, '-'),
		cardGap: mostCommon(samples.cardGaps, 0),
		indent: mostCommon(indents, '  '),
	};
}
