export type TextEdit = {
	/** Exclusive end offset in the old text */
	end: number;
	start: number;
	text: string;
};
