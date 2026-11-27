import { isCheckDone } from './is-check-done';

import type { CheckKind } from './check-kind';

export function getCheckKind(check: null | string): CheckKind {
	if (check === null) {
		return 'none';
	}
	if (isCheckDone(check)) {
		return 'done';
	}
	if (check === '/') {
		return 'progress';
	}
	if (check === '-') {
		return 'cancelled';
	}
	return 'open';
}
