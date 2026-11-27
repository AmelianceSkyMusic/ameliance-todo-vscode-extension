import type { CardContent } from '../../shared/types/card-content';

export type CardSource = {
	content: CardContent;
	/** Indent of the body lines in the file, `null` when the card has no indented body */
	indent: null | string;
	lines: string[];
};
