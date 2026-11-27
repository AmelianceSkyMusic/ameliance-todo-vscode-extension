import { getVsCodeApi } from './get-vs-code-api';

import type { FromWebviewMessage } from '../../shared/protocol/from-webview-message';

export function postToHost(message: FromWebviewMessage): void {
	getVsCodeApi().postMessage(message);
}
