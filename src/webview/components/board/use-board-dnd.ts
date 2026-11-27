import { useEffect, useMemo, useRef, useState } from 'react';

import {
	KeyboardSensor,
	MeasuringStrategy,
	PointerSensor,
	useSensor,
	useSensors,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';

import { findCardLocation } from '../../operations/find-card-location';
import { moveCard } from '../../operations/move-card';
import { moveColumn } from '../../operations/move-column';
import { useBoardStore } from '../../store/use-board-store';
import { createBoardCollisionDetection } from './create-board-collision-detection';
import { findDropTarget } from './find-drop-target';
import { isBelowOverCard } from './is-below-over-card';

import type {
	DragEndEvent,
	DragOverEvent,
	DragStartEvent,
	MeasuringConfiguration,
} from '@dnd-kit/core';

import type { Board } from '../../../shared/types/board';
import type { ActiveDrag } from './active-drag';
import type { CollisionMemory } from './collision-memory';

const KEYBOARD_CODES = { cancel: ['Escape'], end: ['Space', 'Enter'], start: ['Space'] };

/** Columns change height while a card travels between them, so their rects must stay fresh */
const MEASURING: MeasuringConfiguration = {
	droppable: { strategy: MeasuringStrategy.Always },
};

/**
 * Card drags preview cross-column moves in local state; the store and the file change once, on drop
 */
export function useBoardDnd(board: Board) {
	const [preview, setPreview] = useState<Board | null>(null);
	const [active, setActive] = useState<ActiveDrag | null>(null);
	const memory = useRef<CollisionMemory>({ lastOverId: null, recentlyMoved: false });
	const collisionDetection = useMemo(() => createBoardCollisionDetection(memory.current), []);
	const sensors = useSensors(
		useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
		useSensor(KeyboardSensor, {
			coordinateGetter: sortableKeyboardCoordinates,
			keyboardCodes: KEYBOARD_CODES,
		}),
	);

	useEffect(() => {
		const frame = requestAnimationFrame(() => {
			memory.current.recentlyMoved = false;
		});
		return () => cancelAnimationFrame(frame);
	}, [preview]);

	const finish = () => {
		setPreview(null);
		setActive(null);
		memory.current.lastOverId = null;
		memory.current.recentlyMoved = false;
		useBoardStore.getState().setDragging(false);
	};

	const onDragStart = ({ active: dragged }: DragStartEvent) => {
		const id = String(dragged.id);
		const column = board.columns.find((candidate) => candidate.id === id);
		const card = findCardLocation(board, id)?.card;
		memory.current.lastOverId = dragged.id;
		if (column) {
			setActive({ column, kind: 'column' });
		} else if (card) {
			setActive({ card, kind: 'card' });
			setPreview(board);
		}
		useBoardStore.getState().setDragging(true);
	};

	const onDragOver = (event: DragOverEvent) => {
		if (active?.kind !== 'card' || !event.over) {
			return;
		}
		const base = preview ?? board;
		const activeId = String(event.active.id);
		const from = findCardLocation(base, activeId);
		const target = findDropTarget(base, String(event.over.id));
		if (!from || !target || target.column.id === from.column.id) {
			return;
		}
		const index =
			target.overIndex === -1
				? target.column.cards.length
				: target.overIndex + (isBelowOverCard(event) ? 1 : 0);
		memory.current.recentlyMoved = true;
		setPreview(moveCard(base, activeId, target.column.id, index, { autoCheck: false }));
	};

	const onDragEnd = ({ active: dragged, over }: DragEndEvent) => {
		const activeId = String(dragged.id);
		const overId = over ? String(over.id) : null;
		const { commit, flashCard, settings } = useBoardStore.getState();
		const base = preview ?? board;
		finish();

		if (active?.kind === 'column') {
			const toIndex = overId ? board.columns.findIndex((column) => column.id === overId) : -1;
			if (toIndex !== -1 && overId !== activeId) {
				commit(moveColumn(board, activeId, toIndex));
			}
			return;
		}

		const landed = findCardLocation(base, activeId);
		const original = findCardLocation(board, activeId);
		if (!landed || !original) {
			return;
		}
		const target = overId ? findDropTarget(base, overId) : null;
		const finalIndex =
			target && target.column.id === landed.column.id && target.overIndex !== -1
				? target.overIndex
				: landed.cardIndex;

		if (landed.column.id === original.column.id && finalIndex === original.cardIndex) {
			return;
		}
		commit(
			moveCard(board, activeId, landed.column.id, finalIndex, {
				autoCheck: settings.autoCheckInDoneColumn,
			}),
		);
		if (landed.column.id !== original.column.id) {
			flashCard(activeId);
		}
	};

	return {
		active,
		collisionDetection,
		displayBoard: preview ?? board,
		handlers: { onDragCancel: finish, onDragEnd, onDragOver, onDragStart },
		measuring: MEASURING,
		sensors,
	};
}
