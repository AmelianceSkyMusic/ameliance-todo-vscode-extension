import { isRecord } from '../../shared/protocol/is-record';

import type { PersistedUiState } from './persisted-ui-state';

function isStringList(value: unknown): value is string[] {
	return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

export function isPersistedUiState(value: unknown): value is PersistedUiState {
	return (
		isRecord(value) &&
		typeof value.query === 'string' &&
		isStringList(value.tags) &&
		isStringList(value.collapsed)
	);
}
