import { create } from 'zustand';

import { loadUiState } from '../bridge/load-ui-state';
import { postToHost } from '../bridge/post-to-host';

import type { BoardSettings } from '../../shared/protocol/board-settings';
import type { Locale } from '../../shared/protocol/locale';
import type { Board } from '../../shared/types/board';
import type { Toast } from './toast';

type Flash = {
	at: number;
	cardId: string;
};

type HydrateInput = {
	board: Board;
	fileName: string;
	locale: Locale;
	settings: BoardSettings;
};

export type Composer = {
	columnId: string;
	position: 'end' | 'start';
};

export type BoardStore = {
	addingColumn: boolean;
	board: Board;
	collapsed: string[];
	composer: Composer | null;
	dragging: boolean;
	/** Time of the last drag end; the click that follows a drop must not open the card */
	dragEndedAt: number;
	/** Card being dragged, from the drag start until the drop */
	draggedCardId: null | string;
	/** Card that just landed under the pointer: keeps the hover fill until the pointer moves */
	droppedCardId: null | string;
	fileName: string;
	flash: Flash | null;
	locale: Locale;
	peekCardId: null | string;
	query: string;
	ready: boolean;
	settings: BoardSettings;
	tags: string[];
	toasts: Toast[];

	clearFilters: () => void;
	closeComposer: () => void;
	closePeek: () => void;
	commit: (board: Board, toast?: string) => void;
	dismissToast: (id: number) => void;
	flashCard: (cardId: string) => void;
	hydrate: (input: HydrateInput) => void;
	openComposer: (composer: Composer) => void;
	openPeek: (cardId: string) => void;
	receiveBoard: (board: Board) => void;
	receiveSettings: (locale: Locale, settings: BoardSettings) => void;
	setAddingColumn: (addingColumn: boolean) => void;
	setDraggedCard: (cardId: null | string) => void;
	setDragging: (dragging: boolean) => void;
	setDroppedCard: (cardId: null | string) => void;
	setQuery: (query: string) => void;
	toggleCollapsed: (columnTitle: string) => void;
	toggleTag: (tag: string) => void;
};

const TOAST_LIFETIME = 5000;
const FLASH_LIFETIME = 900;
const initialUiState = loadUiState();
let toastCounter = 0;

export const useBoardStore = create<BoardStore>((set, get) => ({
	addingColumn: false,
	board: { columns: [], title: null },
	collapsed: initialUiState.collapsed,
	composer: null,
	dragging: false,
	dragEndedAt: 0,
	draggedCardId: null,
	droppedCardId: null,
	fileName: '',
	flash: null,
	locale: 'en',
	peekCardId: null,
	query: initialUiState.query,
	ready: false,
	settings: { autoCheckInDoneColumn: true, saveOnEdit: true },
	tags: initialUiState.tags,
	toasts: [],

	clearFilters: () => set({ query: '', tags: [] }),
	closeComposer: () => set({ composer: null }),
	closePeek: () => set({ peekCardId: null }),
	commit: (board, toast) => {
		postToHost({ board, type: 'edit' });
		if (toast === undefined) {
			set({ board, toasts: get().toasts.filter((item) => !item.canUndo) });
			return;
		}
		toastCounter += 1;
		const id = toastCounter;
		set({ board, toasts: [{ canUndo: true, id, message: toast }] });
		window.setTimeout(() => get().dismissToast(id), TOAST_LIFETIME);
	},
	dismissToast: (id) => set({ toasts: get().toasts.filter((item) => item.id !== id) }),
	flashCard: (cardId) => {
		const at = Date.now();
		set({ flash: { at, cardId } });
		window.setTimeout(() => {
			if (get().flash?.at === at) {
				set({ flash: null });
			}
		}, FLASH_LIFETIME);
	},
	hydrate: ({ board, fileName, locale, settings }) =>
		set({ board, fileName, locale, ready: true, settings }),
	openComposer: (composer) => {
		const { collapsed, board } = get();
		const column = board.columns.find((candidate) => candidate.id === composer.columnId);
		set({
			collapsed: column ? collapsed.filter((title) => title !== column.title) : collapsed,
			composer,
		});
	},
	openPeek: (cardId) => set({ peekCardId: cardId }),
	receiveBoard: (board) => set({ board }),
	receiveSettings: (locale, settings) => set({ locale, settings }),
	setAddingColumn: (addingColumn) => set({ addingColumn }),
	setDraggedCard: (draggedCardId) => set({ draggedCardId }),
	setDragging: (dragging) => set(dragging ? { dragging } : { dragEndedAt: Date.now(), dragging }),
	setDroppedCard: (droppedCardId) => set({ droppedCardId }),
	setQuery: (query) => set({ query }),
	toggleCollapsed: (columnTitle) => {
		const { collapsed } = get();
		set({
			collapsed: collapsed.includes(columnTitle)
				? collapsed.filter((title) => title !== columnTitle)
				: [...collapsed, columnTitle],
		});
	},
	toggleTag: (tag) => {
		const { tags } = get();
		set({ tags: tags.includes(tag) ? tags.filter((item) => item !== tag) : [...tags, tag] });
	},
}));
