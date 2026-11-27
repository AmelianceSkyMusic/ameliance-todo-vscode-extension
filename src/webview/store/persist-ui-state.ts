import { getVsCodeApi } from '../bridge/get-vs-code-api';
import { useBoardStore } from './use-board-store';

/** Mirrors search, tag filter and collapsed columns into the webview state VS Code keeps */
export function persistUiState(): () => void {
	return useBoardStore.subscribe((state, previous) => {
		if (
			state.query === previous.query &&
			state.tags === previous.tags &&
			state.collapsed === previous.collapsed
		) {
			return;
		}
		getVsCodeApi().setState({
			collapsed: state.collapsed,
			query: state.query,
			tags: state.tags,
		});
	});
}
