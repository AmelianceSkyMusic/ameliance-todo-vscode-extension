export type ColumnSource = {
	blankAfter: number;
	/** `null` when the section had no content, so the file style decides */
	blankAfterHeading: null | number;
	cardGap: number;
	cardIds: string[];
	gaps: number[];
	headingLine: string;
	intro: string[];
	level: number;
	outro: string[];
	title: string;
};
