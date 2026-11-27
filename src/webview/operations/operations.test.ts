import { describe, expect, it } from 'vitest';

import { createIdFactory } from '../../shared/ids/create-id-factory';
import { addCard } from './add-card';
import { addColumn } from './add-column';
import { createDefaultColumns } from './create-default-columns';
import { deleteCard } from './delete-card';
import { deleteColumn } from './delete-column';
import { duplicateCard } from './duplicate-card';
import { moveCard } from './move-card';
import { moveColumn } from './move-column';
import { renameColumn } from './rename-column';
import { toggleCard } from './toggle-card';

import type { Board } from '../../shared/types/board';

function card(id: string, check: null | string = ' ') {
	return { body: '', check, id, marker: '-', title: id };
}

const BOARD: Board = {
	columns: [
		{ cards: [card('a'), card('b')], id: 'todo', level: 2, title: '⬜ BACKLOG' },
		{ cards: [card('c')], id: 'doing', level: 2, title: '🟨 IN PROGRESS' },
		{ cards: [card('d', 'x')], id: 'done', level: 2, title: '🟩 DONE' },
	],
	title: null,
};

const ids = (board: Board, columnIndex: number) =>
	board.columns[columnIndex]?.cards.map((item) => item.id);

describe('board operations', () => {
	it('reorders inside a column and moves between columns', () => {
		expect(ids(moveCard(BOARD, 'a', 'todo', 1, { autoCheck: true }), 0)).toEqual(['b', 'a']);
		const moved = moveCard(BOARD, 'a', 'doing', 0, { autoCheck: true });
		expect(ids(moved, 0)).toEqual(['b']);
		expect(ids(moved, 1)).toEqual(['a', 'c']);
		expect(ids(moveCard(BOARD, 'a', 'doing', 99, { autoCheck: true }), 1)).toEqual(['c', 'a']);
	});

	it('checks cards entering a done column and unchecks cards leaving it', () => {
		const intoDone = moveCard(BOARD, 'a', 'done', 0, { autoCheck: true });
		expect(intoDone.columns[2]?.cards[0]?.check).toBe('x');
		const outOfDone = moveCard(BOARD, 'd', 'todo', 0, { autoCheck: true });
		expect(outOfDone.columns[0]?.cards[0]?.check).toBe(' ');
		const manual = moveCard(BOARD, 'a', 'done', 0, { autoCheck: false });
		expect(manual.columns[2]?.cards[0]?.check).toBe(' ');
	});

	it('adds, duplicates, toggles and deletes cards', () => {
		const createId = createIdFactory('t');
		const added = addCard(BOARD, 'done', '  New   task ', {
			autoCheck: true,
			createId,
			position: 'start',
		});
		expect(added.card).toMatchObject({ check: 'x', marker: '-', title: 'New task' });
		expect(ids(added.board, 2)?.[0]).toBe(added.card?.id);
		expect(
			addCard(BOARD, 'done', '   ', { autoCheck: true, createId, position: 'end' }).card,
		).toBe(null);
		expect(ids(duplicateCard(BOARD, 'a', createId), 0)).toHaveLength(3);
		expect(toggleCard(BOARD, 'a').columns[0]?.cards[0]?.check).toBe('x');
		expect(ids(deleteCard(BOARD, 'b'), 0)).toEqual(['a']);
	});

	it('adds, renames, moves and deletes columns', () => {
		const createId = createIdFactory('t');
		const withColumn = addColumn(BOARD, 'Review', createId, 2);
		expect(withColumn.columns.map((column) => column.title)).toEqual([
			'⬜ BACKLOG',
			'🟨 IN PROGRESS',
			'Review',
			'🟩 DONE',
		]);
		expect(renameColumn(BOARD, 'todo', '  Ideas ').columns[0]?.title).toBe('Ideas');
		expect(renameColumn(BOARD, 'todo', ' ').columns[0]?.title).toBe('⬜ BACKLOG');
		expect(moveColumn(BOARD, 'done', 0).columns.map((column) => column.id)).toEqual([
			'done',
			'todo',
			'doing',
		]);
		expect(deleteColumn(BOARD, 'doing').columns).toHaveLength(2);
		expect(createDefaultColumns({ columns: [], title: null }, createId).columns).toHaveLength(4);
	});
});
