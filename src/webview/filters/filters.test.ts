import { describe, expect, it } from 'vitest';

import { collectTags } from './collect-tags';
import { matchesFilters } from './matches-filters';
import { summarizeBoard } from './summarize-board';

import type { Board } from '../../shared/types/board';

const BOARD: Board = {
	columns: [
		{
			cards: [
				{
					body: 'Повітряна тривога',
					check: ' ',
					id: 'a',
					marker: '-',
					title: 'API #пропозиція',
				},
				{ body: '', check: ' ', id: 'b', marker: '-', title: 'Fix player #bug #ui' },
			],
			id: 'todo',
			level: 2,
			title: 'Backlog',
		},
		{
			cards: [{ body: '', check: null, id: 'c', marker: '-', title: 'Shipped #ui' }],
			id: 'done',
			level: 2,
			title: 'Done',
		},
	],
	title: null,
};

describe('filters', () => {
	it('matches every search word in title or body, case-insensitively', () => {
		const card = BOARD.columns[0]?.cards[0];
		if (!card) {
			throw new Error('fixture');
		}
		expect(matchesFilters(card, { query: 'тривога api', tags: [] })).toBe(true);
		expect(matchesFilters(card, { query: 'api player', tags: [] })).toBe(false);
		expect(matchesFilters(card, { query: '', tags: ['Пропозиція'] })).toBe(true);
	});

	it('counts tags and summarizes with the same predicate', () => {
		expect(collectTags(BOARD)).toEqual([
			{ count: 2, tag: 'ui' },
			{ count: 1, tag: 'пропозиція' },
			{ count: 1, tag: 'bug' },
		]);
		expect(summarizeBoard(BOARD, { query: '', tags: ['ui'] })).toEqual({
			done: 1,
			shown: 2,
			total: 3,
		});
	});
});
