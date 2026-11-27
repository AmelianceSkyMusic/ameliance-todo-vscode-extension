import { postToHost } from '../../bridge/post-to-host';
import { useBoardStore } from '../use-board-store';

/** Undo and redo run on the VS Code document, so every board action is one history step */
export function historyAction(direction: 'redo' | 'undo'): void {
	useBoardStore.setState({ toasts: [] });
	postToHost({ type: direction });
}
