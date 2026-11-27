import { useEffect } from 'react';

import { SEARCH_INPUT_ID } from '../components/topbar/search-input-id';
import { useBoardStore } from '../store/use-board-store';
import { isEditableTarget } from './is-editable-target';

/** `/` focuses search, `n` starts a task in the first open column */
export function useGlobalShortcuts(): void {
	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.ctrlKey || event.metaKey || event.altKey || isEditableTarget(event.target)) {
				return;
			}
			const state = useBoardStore.getState();
			if (state.peekCardId !== null || state.dragging) {
				return;
			}

			if (event.key === '/') {
				event.preventDefault();
				document.getElementById(SEARCH_INPUT_ID)?.focus();
				return;
			}

			if (event.key.toLowerCase() === 'n') {
				const column = state.board.columns.find(
					(candidate) => !state.collapsed.includes(candidate.title),
				);
				if (column) {
					event.preventDefault();
					state.openComposer({ columnId: column.id, position: 'start' });
				}
			}
		};
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, []);
}
