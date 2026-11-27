import { isCheckDone } from './is-check-done';

/** Open ↔ done; any other status (and a missing checkbox) becomes done */
export function toggleCheck(check: null | string): string {
	return isCheckDone(check) ? ' ' : 'x';
}
