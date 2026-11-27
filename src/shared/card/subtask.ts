export type Subtask = {
	check: string;
	/** Line index right after the subtask and its nested lines */
	endLine: number;
	line: number;
	marker: string;
	text: string;
};
