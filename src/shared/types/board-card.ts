export type BoardCard = {
	/** Markdown under the card line, de-indented. Subtasks and notes are derived from it */
	body: string;
	/** Character inside `[ ]`, or `null` when the item has no checkbox */
	check: null | string;
	id: string;
	/** List marker as written: `-`, `*`, `+`, `1.`, `1)` */
	marker: string;
	title: string;
};
