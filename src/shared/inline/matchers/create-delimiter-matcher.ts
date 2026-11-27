import { execSticky } from '../exec-sticky';
import { isWordCharacter } from '../is-word-character';

import type { InlineMatcher } from '../inline-matcher';

type DelimiterKind = 'bold' | 'highlight' | 'italic' | 'strike';

type DelimiterOptions = {
	/** `false` for `_`: snake_case words are not emphasis */
	intraword: boolean;
};

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Matches `**text**`, `~~text~~`, `==text==`, `*text*` and `_text_` style spans */
export function createDelimiterMatcher(
	delimiter: string,
	kind: DelimiterKind,
	options: DelimiterOptions = { intraword: true },
): InlineMatcher {
	const escaped = escapeRegExp(delimiter);
	const pattern = new RegExp(`${escaped}(?=\\S)((?:(?!${escaped}).)*?\\S)${escaped}`, 'uy');

	return (text, position, tokenize) => {
		if (!options.intraword && isWordCharacter(text.charAt(position - 1) || undefined)) {
			return null;
		}
		const match = execSticky(pattern, text, position);
		const content = match?.[1];
		if (!match || !content) {
			return null;
		}
		const after = text.charAt(position + match[0].length);
		if (!options.intraword && isWordCharacter(after || undefined)) {
			return null;
		}
		return { length: match[0].length, token: { children: tokenize(content), kind } };
	};
}
