import { describe, expect, it } from 'vitest';

import { createIdFactory } from '../../shared/ids/create-id-factory';
import { CRLF_BOARD, EMPTY_COLUMNS, NO_HEADINGS, ONLY_TOP_LEVEL } from '../fixtures/edge-boards';
import { EXAMPLE_TODO } from '../fixtures/example-todo';
import { OBSIDIAN_BOARD } from '../fixtures/obsidian-board';
import { RICH_BOARD } from '../fixtures/rich-board';
import { parseBoard } from '../parse/parse-board';
import { serializeBoard } from './serialize-board';

import type { Board } from '../../shared/types/board';

const EXAMPLE = EXAMPLE_TODO;

const FIXTURES: Record<string, string> = {
	crlf: CRLF_BOARD,
	empty: '',
	emptyColumns: EMPTY_COLUMNS,
	example: EXAMPLE,
	exampleCrlf: EXAMPLE.replace(/\n/g, '\r\n'),
	newlineOnly: '\n',
	noFinalNewline: '## A\n\n- [ ] one',
	noHeadings: NO_HEADINGS,
	obsidian: OBSIDIAN_BOARD,
	onlyTopLevel: ONLY_TOP_LEVEL,
	rich: RICH_BOARD,
};

function parse(text: string) {
	return parseBoard(text, createIdFactory('test'));
}

function moveFirstCard(board: Board, fromIndex: number, toIndex: number): Board {
	const card = board.columns[fromIndex]?.cards[0];
	if (!card) {
		throw new Error('No card to move');
	}
	return {
		...board,
		columns: board.columns.map((column, index) => {
			if (index === fromIndex) {
				return { ...column, cards: column.cards.slice(1) };
			}
			if (index === toIndex) {
				return { ...column, cards: [...column.cards, card] };
			}
			return column;
		}),
	};
}

describe('serializeBoard', () => {
	it.each(Object.entries(FIXTURES))('round-trips %s byte for byte', (_name, text) => {
		const document = parse(text);
		expect(serializeBoard(document.board, document)).toBe(text);
	});

	it('moves a card into an empty column of the example', () => {
		const document = parse(EXAMPLE);
		const output = serializeBoard(moveFirstCard(document.board, 0, 1), document);
		expect(output).toContain(
			'## 🟨 IN PROGRESS\n\n- [ ] Зробити Інні бота для рахунку?\n\n## 🟦 REVIEW',
		);
		expect(output).not.toContain('## ⬜ BACKLOG\n\n- [ ] Зробити Інні');
	});

	it('adds a card to the last empty column and keeps one final newline', () => {
		const document = parse(EXAMPLE);
		const output = serializeBoard(moveFirstCard(document.board, 0, 3), document);
		expect(output.endsWith('## 🟩 DONE\n\n- [ ] Зробити Інні бота для рахунку?\n')).toBe(true);
	});

	it('empties a column without leaving double blank lines', () => {
		const text = '## A\n\n- [ ] one\n\n## B\n';
		const document = parse(text);
		expect(serializeBoard(moveFirstCard(document.board, 0, 1), document)).toBe(
			'## A\n\n## B\n\n- [ ] one\n',
		);
	});

	it('renders a changed card with its own marker and indent', () => {
		const document = parse(RICH_BOARD);
		const board: Board = {
			...document.board,
			columns: document.board.columns.map((column, index) =>
				index === 0
					? {
							...column,
							cards: column.cards.map((card, cardIndex) =>
								cardIndex === 0
									? { ...card, body: 'New note\n- [ ] Sub', check: 'x' }
									: card,
							),
						}
					: column,
			),
		};
		const output = serializeBoard(board, document);
		expect(output).toContain('* [x] Star marker card\n  New note\n  - [ ] Sub\n+ Plus marker');
		expect(output).toContain('## 🟨 In progress\n\n- [/] Half done card\n\n- [-] Cancelled card');
	});

	it('keeps tab indents of Obsidian subtasks when a card changes', () => {
		const document = parse(OBSIDIAN_BOARD);
		const board: Board = {
			...document.board,
			columns: document.board.columns.map((column, index) =>
				index === 0
					? {
							...column,
							cards: column.cards.map((card, cardIndex) =>
								cardIndex === 0 ? { ...card, title: 'Write the parser fast' } : card,
							),
						}
					: column,
			),
		};
		expect(serializeBoard(board, document)).toContain(
			'- [ ] Write the parser fast\n\t- [ ] Headings\n\t- [x] Lists',
		);
	});

	it('renames and reorders columns', () => {
		const document = parse(EMPTY_COLUMNS);
		const [first, second, third] = document.board.columns;
		if (!first || !second || !third) {
			throw new Error('Expected three columns');
		}
		const board: Board = {
			...document.board,
			columns: [third, { ...first, title: 'Renamed' }, second],
		};
		expect(serializeBoard(board, document)).toBe('## C\n\n## Renamed\n\n## B\n');
	});

	it('adds the first column to a file without headings', () => {
		const document = parse(NO_HEADINGS);
		const board: Board = {
			...document.board,
			columns: [{ cards: [], id: 'new', level: 2, title: 'Todo' }],
		};
		expect(serializeBoard(board, document)).toBe(`${NO_HEADINGS}\n## Todo\n`);
	});

	it('creates a full board in an empty file', () => {
		const document = parse('');
		const board: Board = {
			columns: [
				{
					cards: [{ body: '', check: ' ', id: 'card', marker: '-', title: 'First' }],
					id: 'a',
					level: 2,
					title: 'Todo',
				},
				{ cards: [], id: 'b', level: 2, title: 'Done' },
			],
			title: null,
		};
		expect(serializeBoard(board, document)).toBe('## Todo\n\n- [ ] First\n\n## Done\n');
	});
});
