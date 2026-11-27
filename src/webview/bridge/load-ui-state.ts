import { getVsCodeApi } from './get-vs-code-api';
import { isPersistedUiState } from './is-persisted-ui-state';

import type { PersistedUiState } from './persisted-ui-state';

export function loadUiState(): PersistedUiState {
	const state = getVsCodeApi().getState();
	return isPersistedUiState(state) ? state : { collapsed: [], query: '', tags: [] };
}
