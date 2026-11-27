import { dedentBody } from './dedent-body';
import { parseListItem } from './parse-list-item';

import type { BoardCard } from '../../shared/types/board-card';
import type { CardContent } from '../../shared/types/card-content';
import type { CardSource } from '../types/card-source';

export type ParsedCard = {
	card: BoardCard;
	source: CardSource;
};

export function parseCard(lines: string[], id: string): ParsedCard {
	const [firstLine = '', ...bodyLines] = lines;
	const item = parseListItem(firstLine) ?? { check: null, marker: '-', title: firstLine.trim() };
	const { body, indent } = dedentBody(bodyLines);
	const content: CardContent = {
		body,
		check: item.check,
		marker: item.marker,
		title: item.title,
	};

	return {
		card: { ...content, id },
		source: { content, indent, lines },
	};
}
