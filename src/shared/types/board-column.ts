import type { BoardCard } from './board-card';

export type BoardColumn = {
	cards: BoardCard[];
	id: string;
	/** Heading level of the column: 1 for `#`, 2 for `##` … */
	level: number;
	/** Heading text as written, including a leading emoji */
	title: string;
};
