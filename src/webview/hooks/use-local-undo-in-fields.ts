import { useEffect } from 'react';

import { isEditableTarget } from './is-editable-target';

const HISTORY_KEYS = new Set(['y', 'z']);

/**
 * Inside a text field Ctrl+Z / Ctrl+Y should undo typing, not the document. Stopping the event
 * before it bubbles keeps VS Code's webview keybinding forwarding from seeing it
 */
export function useLocalUndoInFields(): void {
	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (
				(event.ctrlKey || event.metaKey) &&
				HISTORY_KEYS.has(event.key.toLowerCase()) &&
				isEditableTarget(event.target)
			) {
				event.stopPropagation();
			}
		};
		window.addEventListener('keydown', handleKeyDown, true);
		return () => window.removeEventListener('keydown', handleKeyDown, true);
	}, []);
}
