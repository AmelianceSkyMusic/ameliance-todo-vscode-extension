import type { VsCodeApi } from './vs-code-api';

declare const acquireVsCodeApi: (() => VsCodeApi) | undefined;

const FALLBACK_API: VsCodeApi = {
	getState: () => undefined,
	postMessage: () => undefined,
	setState: () => undefined,
};

let api: null | VsCodeApi = null;

/** `acquireVsCodeApi` may be called only once per webview, so the result is cached */
export function getVsCodeApi(): VsCodeApi {
	if (api === null) {
		api = typeof acquireVsCodeApi === 'function' ? acquireVsCodeApi() : FALLBACK_API;
	}
	return api;
}
