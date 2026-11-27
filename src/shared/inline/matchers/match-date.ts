import { execSticky } from '../exec-sticky';

import type { InlineMatcher } from '../inline-matcher';

/** Obsidian Kanban dates: `@{2026-12-01}` and `@[[2026-12-01]]` */
const DATE = /@(?:\{(\d{4}-\d{2}-\d{2})\}|\[\[(\d{4}-\d{2}-\d{2})\]\])/y;

export const matchDate: InlineMatcher = (text, position) => {
	const match = execSticky(DATE, text, position);
	const date = match?.[1] ?? match?.[2];
	return match && date ? { length: match[0].length, token: { date, kind: 'date' } } : null;
};
