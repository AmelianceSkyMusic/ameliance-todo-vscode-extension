import type { FromWebviewMessage } from '../../shared/protocol/from-webview-message';
import type { PersistedUiState } from './persisted-ui-state';

export type VsCodeApi = {
	getState: () => unknown;
	postMessage: (message: FromWebviewMessage) => void;
	setState: (state: PersistedUiState) => void;
};
