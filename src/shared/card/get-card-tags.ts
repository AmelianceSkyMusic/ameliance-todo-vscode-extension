import { extractTags } from './extract-tags';

import type { CardContent } from '../types/card-content';

export function getCardTags(card: Pick<CardContent, 'body' | 'title'>): string[] {
	return extractTags(`${card.title}\n${card.body}`);
}
