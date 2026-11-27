import { createDelimiterMatcher } from './matchers/create-delimiter-matcher';
import { matchCode } from './matchers/match-code';
import { matchDate } from './matchers/match-date';
import { matchLink } from './matchers/match-link';
import { matchTag } from './matchers/match-tag';
import { matchUrl } from './matchers/match-url';
import { matchWikiLink } from './matchers/match-wiki-link';

import type { InlineMatch, InlineMatcher } from './inline-matcher';
import type { InlineToken } from './inline-token';

const MATCHERS: InlineMatcher[] = [
	matchCode,
	matchDate,
	matchWikiLink,
	matchLink,
	matchUrl,
	createDelimiterMatcher('**', 'bold'),
	createDelimiterMatcher('__', 'bold', { intraword: false }),
	createDelimiterMatcher('~~', 'strike'),
	createDelimiterMatcher('==', 'highlight'),
	createDelimiterMatcher('*', 'italic'),
	createDelimiterMatcher('_', 'italic', { intraword: false }),
	matchTag,
];

const TRIGGERS = new Set(['#', '*', '=', '@', '[', '_', '`', 'h', 'm', '~']);
const ESCAPABLE = /[!-/:-@[-`{-~]/;

/** Splits one line of Markdown into inline tokens; unknown syntax stays plain text */
export function tokenizeInline(text: string): InlineToken[] {
	const tokens: InlineToken[] = [];
	let buffer = '';
	let position = 0;

	const findMatch = (start: number): InlineMatch | null => {
		for (const matcher of MATCHERS) {
			const match = matcher(text, start, tokenizeInline);
			if (match) {
				return match;
			}
		}
		return null;
	};

	const flush = () => {
		if (buffer !== '') {
			tokens.push({ kind: 'text', text: buffer });
			buffer = '';
		}
	};

	while (position < text.length) {
		const character = text.charAt(position);
		const next = text.charAt(position + 1);

		if (character === '\\' && ESCAPABLE.test(next)) {
			buffer += next;
			position += 2;
			continue;
		}

		const match = TRIGGERS.has(character) ? findMatch(position) : null;
		if (match) {
			flush();
			tokens.push(match.token);
			position += match.length;
			continue;
		}

		const symbol = String.fromCodePoint(text.codePointAt(position) ?? 0);
		buffer += symbol;
		position += symbol.length;
	}

	flush();
	return tokens;
}
