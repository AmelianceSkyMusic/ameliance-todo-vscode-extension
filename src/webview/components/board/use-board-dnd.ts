import { useMemo, useRef, useState } from 'react';

import { move } from '@dnd-kit/helpers';

import { findCardLocation } from '../../operations/find-card-location';
import { moveCard } from '../../operations/move-card';
import { moveColumn } from '../../operations/move-column';
import { useBoardStore } from '../../store/use-board-store';
import { resolveFullIndex } from './resolve-full-index';
import { toVisibleGroups } from './to-visible-groups';

import type { DragEndEvent, DragOverEvent, DragStartEvent } from '@dnd-kit/react';

import type { Board } from '../../../shared/types/board';
import type { BoardFilters } from '../../filters/board-filters';
import type { CardGroups } from './card-groups';

/**
 * Cards: the preview groups follow the pointer in `onDragOver` (React owns the DOM, as the
 * dnd-kit multiple-lists guide does), and the board commits once on drop.
 * Columns: dnd-kit sorts them optimistically; the new order is committed on drop.
 * A cancelled drag (Escape) restores everything by dropping the preview
 */
export function useBoardDnd(board: Board, filters: BoardFilters) {
	const visibleGroups = useMemo(() => toVisibleGroups(board, filters), [board, filters]);
	const [preview, setPreview] = useState<CardGroups | null>(null);
	const previewRef = useRef<CardGroups | null>(null);

	const setGroups = (groups: CardGroups | null) => {
		previewRef.current = groups;
		setPreview(groups);
	};

	const onDragStart = (event: DragStartEvent) => {
		const { setDraggedCard, setDragging, setDroppedCard } = useBoardStore.getState();
		const { source } = event.operation;
		setDroppedCard(null);
		setDragging(true);
		if (source?.type === 'card') {
			setDraggedCard(String(source.id));
			setGroups(visibleGroups);
		}
	};

	const onDragOver = (event: DragOverEvent) => {
		if (event.operation.source?.type !== 'card') {
			return;
		}
		setGroups(move(previewRef.current ?? visibleGroups, event));
	};

	const commitColumnOrder = (event: DragEndEvent, columnId: string) => {
		const ids = board.columns.map((column) => column.id);
		const order = move(ids, event);
		const toIndex = order.indexOf(columnId);
		if (toIndex !== -1 && toIndex !== ids.indexOf(columnId)) {
			useBoardStore.getState().commit(moveColumn(board, columnId, toIndex));
		}
	};

	const commitCard = (groups: CardGroups, cardId: string) => {
		const { commit, setDroppedCard, settings } = useBoardStore.getState();
		const columnId = Object.keys(groups).find((id) =>
			groups[id]?.some((card) => card.id === cardId),
		);
		const visible = columnId ? groups[columnId] : undefined;
		const column = board.columns.find((candidate) => candidate.id === columnId);
		const original = findCardLocation(board, cardId);
		if (!columnId || !visible || !column || !original) {
			return;
		}
		const visibleIndex = visible.findIndex((card) => card.id === cardId);
		const fullIndex = resolveFullIndex(visible, visibleIndex, column.cards, cardId);
		setDroppedCard(cardId);
		if (original.column.id === columnId && original.cardIndex === fullIndex) {
			return;
		}
		commit(
			moveCard(board, cardId, columnId, fullIndex, {
				autoCheck: settings.autoCheckInDoneColumn,
			}),
		);
	};

	const onDragEnd = (event: DragEndEvent) => {
		const { source } = event.operation;
		const groups = previewRef.current;
		setGroups(null);
		useBoardStore.getState().setDraggedCard(null);
		useBoardStore.getState().setDragging(false);
		if (event.canceled || !source) {
			return;
		}
		if (source.type === 'column') {
			commitColumnOrder(event, String(source.id));
		} else if (groups) {
			commitCard(groups, String(source.id));
		}
	};

	return {
		groups: preview ?? visibleGroups,
		handlers: { onDragEnd, onDragOver, onDragStart },
	};
}
