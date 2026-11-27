import { getNotes } from '../../../shared/card/get-notes';
import { tokenizeInline } from '../../../shared/inline/tokenize-inline';
import { tokensToPlainText } from '../../../shared/inline/tokens-to-plain-text';

const LIST_PREFIX = /^\s*(?:[-*+]|\d+[.)])\s+(?:\[.\]\s+)?/;
const BLOCK_PREFIX = /^\s*(?:#{1,6}\s+|>\s?)/;
const FENCE = /^\s*(?:`{3,}|~{3,})/;

/** Plain text of the first lines of the notes, for the two-line preview on a card */
export function getNotesPreview(body: string): string {
	const notes = getNotes(body);
	if (notes === '') {
		return '';
	}
	return notes
		.split('\n')
		.filter((line) => !FENCE.test(line))
		.map((line) => line.replace(LIST_PREFIX, '').replace(BLOCK_PREFIX, '').trim())
		.filter(Boolean)
		.slice(0, 3)
		.map((line) => tokensToPlainText(tokenizeInline(line)))
		.join(' ');
}
