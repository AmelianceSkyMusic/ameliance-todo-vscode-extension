import { execSticky } from '../exec-sticky';

import type { InlineMatcher } from '../inline-matcher';

const LINK = /\[([^\]\n]+)\]\(([^)\s]+)(?:\s+"[^"\n]*")?\)/y;

export const matchLink: InlineMatcher = (text, position, tokenize) => {
	const match = execSticky(LINK, text, position);
	const label = match?.[1];
	const url = match?.[2];
	if (!match || !label || !url) {
		return null;
	}
	return { length: match[0].length, token: { children: tokenize(label), kind: 'link', url } };
};
