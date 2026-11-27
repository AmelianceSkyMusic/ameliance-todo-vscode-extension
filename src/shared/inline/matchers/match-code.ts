import { execSticky } from '../exec-sticky';

import type { InlineMatcher } from '../inline-matcher';

const CODE = /`([^`\n]+)`/y;

export const matchCode: InlineMatcher = (text, position) => {
	const match = execSticky(CODE, text, position);
	return match ? { length: match[0].length, token: { kind: 'code', text: match[1] ?? '' } } : null;
};
