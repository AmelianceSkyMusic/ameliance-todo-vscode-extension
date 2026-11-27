import { execSticky } from '../exec-sticky';

import type { InlineMatcher } from '../inline-matcher';

const TAG = /#([\p{L}\p{N}_][\p{L}\p{N}_/-]*)/uy;
const TAG_BOUNDARY = /[\s(,;]/;
const HAS_LETTER = /\p{L}/u;

export const matchTag: InlineMatcher = (text, position) => {
	const previous = text.charAt(position - 1);
	if (previous !== '' && !TAG_BOUNDARY.test(previous)) {
		return null;
	}
	const match = execSticky(TAG, text, position);
	const tag = match?.[1]?.replace(/[/-]+$/, '');
	if (!tag || !HAS_LETTER.test(tag)) {
		return null;
	}
	return { length: tag.length + 1, token: { kind: 'tag', tag } };
};
