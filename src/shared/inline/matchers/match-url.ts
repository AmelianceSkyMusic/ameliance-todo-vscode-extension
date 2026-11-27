import { execSticky } from '../exec-sticky';
import { isWordCharacter } from '../is-word-character';

import type { InlineMatcher } from '../inline-matcher';

const URL = /(?:https?:\/\/|mailto:)[^\s<>]*[^\s<>.,:;!?"')\]]/y;

export const matchUrl: InlineMatcher = (text, position) => {
	if (isWordCharacter(text.charAt(position - 1) || undefined)) {
		return null;
	}
	const match = execSticky(URL, text, position);
	return match ? { length: match[0].length, token: { kind: 'url', url: match[0] } } : null;
};
