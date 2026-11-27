import { execSticky } from '../exec-sticky';

import type { InlineMatcher } from '../inline-matcher';

const WIKI_LINK = /\[\[([^\]|\n]+)(?:\|([^\]\n]+))?\]\]/y;

export const matchWikiLink: InlineMatcher = (text, position) => {
	const match = execSticky(WIKI_LINK, text, position);
	const target = match?.[1]?.trim();
	if (!match || !target) {
		return null;
	}
	return {
		length: match[0].length,
		token: { kind: 'wikilink', label: match[2]?.trim() ?? target, target },
	};
};
