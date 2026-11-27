import { describe, expect, it } from 'vitest';

import { createIdFactory } from '../../shared/ids/create-id-factory';
import { CRLF_BOARD, EMPTY_COLUMNS, NO_HEADINGS, ONLY_TOP_LEVEL } from '../fixtures/edge-boards';
import { EXAMPLE_TODO } from '../fixtures/example-todo';
import { OBSIDIAN_BOARD } from '../fixtures/obsidian-board';
import { RICH_BOARD } from '../fixtures/rich-board';
import { parseBoard } from './parse-board';

const EXAMPLE = EXAMPLE_TODO;

function parse(text: string) {
	return parseBoard(text, createIdFactory('test'));
}

describe('parseBoard', () => {
	it('reads the example TODO file', () => {
		const { board } = parse(EXAMPLE);
		expect(board.title).toBeNull();
		expect(board.columns.map((column) => column.title)).toEqual([
			'⬜ BACKLOG',
			'🟨 IN PROGRESS',
			'🟦 REVIEW',
			'🟩 DONE',
		]);
		expect(board.columns[0]?.cards).toHaveLength(28);
		expect(board.columns[0]?.cards[0]).toMatchObject({
			body: '',
			check: ' ',
			marker: '-',
			title: 'Зробити Інні бота для рахунку?',
		});
		expect(board.columns[1]?.cards).toHaveLength(0);
	});

	it('keeps Obsidian frontmatter, intro and settings outside the cards', () => {
		const document = parse(OBSIDIAN_BOARD);
		const [todo, done] = document.board.columns;
		expect(document.frontmatter).toHaveLength(5);
		expect(document.postamble[0]).toBe('%% kanban:settings');
		expect(todo?.cards.map((card) => card.title)).toEqual([
			'Write the parser #core',
			'Ship it @{2026-12-01}',
		]);
		expect(todo?.cards[0]?.body).toBe('- [ ] Headings\n- [x] Lists');
		expect(done?.cards).toHaveLength(1);
		expect(done && document.columns[done.id]?.intro).toEqual(['**Complete**']);
		expect(document.endGap).toBe(4);
	});

	it('uses a single leading H1 as the board title', () => {
		const document = parse(RICH_BOARD);
		expect(document.board.title).toBe('Roadmap');
		expect(document.preamble).toEqual([
			'# Roadmap',
			'',
			'Some intro text that is not a column.',
			'',
		]);
		expect(document.board.columns).toHaveLength(3);
	});

	it('parses markers, statuses, code blocks and nested lists', () => {
		const document = parse(RICH_BOARD);
		const [backlog, progress] = document.board.columns;
		const [star, plus, ordered] = backlog?.cards ?? [];
		expect(star?.marker).toBe('*');
		expect(star?.body).toContain('# not a heading');
		expect(star?.body).toContain('- [ ] Subtask one\n  - [x] Deep subtask');
		expect(plus).toMatchObject({
			check: null,
			marker: '+',
			title: 'Plus marker without checkbox',
		});
		expect(ordered).toMatchObject({ body: 'continuation of ordered card', marker: '1.' });
		expect(backlog && document.columns[backlog.id]?.outro).toEqual([
			'',
			'A trailing paragraph of the column.',
		]);
		expect(progress?.cards.map((card) => card.check)).toEqual(['/', '-']);
		expect(progress && document.columns[progress.id]?.gaps).toEqual([1]);
	});

	it('treats every H1 as a column when there are several', () => {
		const { board } = parse(ONLY_TOP_LEVEL);
		expect(board.title).toBeNull();
		expect(board.columns.map((column) => column.title)).toEqual(['Backlog', 'Done']);
	});

	it('handles CRLF, empty columns, files without headings and empty files', () => {
		expect(parse(CRLF_BOARD).eol).toBe('\r\n');
		expect(parse(CRLF_BOARD).board.columns[0]?.cards).toHaveLength(2);
		expect(parse(EMPTY_COLUMNS).board.columns).toHaveLength(3);
		expect(parse(NO_HEADINGS).board.columns).toHaveLength(0);
		expect(parse('').board.columns).toHaveLength(0);
	});
});
