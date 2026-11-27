import { describe, expect, it } from 'vitest';

import { createIdFactory } from '../../shared/ids/create-id-factory';
import { parseBoard } from '../parse/parse-board';
import { reconcileDocument } from './reconcile-document';

const BEFORE = '## Todo\n\n- [ ] Alpha\n- [ ] Beta\n\n## Done\n\n- [x] Gamma\n';

describe('reconcileDocument', () => {
	it('keeps ids of moved, toggled and untouched cards', () => {
		const previous = parseBoard(BEFORE, createIdFactory('old')).board;
		const after = '## Todo\n\n- [x] Beta\n\n## Done\n\n- [x] Gamma\n- [ ] Alpha\n';
		const next = reconcileDocument(previous, parseBoard(after, createIdFactory('new')));
		const idOf = (title: string) =>
			previous.columns.flatMap((column) => column.cards).find((card) => card.title === title)
				?.id;

		expect(next.board.columns.map((column) => column.id)).toEqual(
			previous.columns.map((column) => column.id),
		);
		expect(next.board.columns[0]?.cards[0]?.id).toBe(idOf('Beta'));
		expect(next.board.columns[1]?.cards.map((card) => card.id)).toEqual([
			idOf('Gamma'),
			idOf('Alpha'),
		]);
	});

	it('re-keys sources so serialization still reuses raw lines', () => {
		const previous = parseBoard(BEFORE, createIdFactory('old')).board;
		const next = reconcileDocument(previous, parseBoard(BEFORE, createIdFactory('new')));
		const firstId = next.board.columns[0]?.cards[0]?.id ?? '';
		const columnId = next.board.columns[0]?.id ?? '';

		expect(next.cards[firstId]?.lines).toEqual(['- [ ] Alpha']);
		expect(next.columns[columnId]?.cardIds).toEqual(
			next.board.columns[0]?.cards.map((card) => card.id),
		);
	});

	it('matches a renamed column by position and gives new cards new ids', () => {
		const previous = parseBoard(BEFORE, createIdFactory('old')).board;
		const after = '## Later\n\n- [ ] Alpha\n- [ ] Beta\n- [ ] Delta\n\n## Done\n\n- [x] Gamma\n';
		const next = reconcileDocument(previous, parseBoard(after, createIdFactory('new')));

		expect(next.board.columns[0]?.id).toBe(previous.columns[0]?.id);
		expect(next.board.columns[0]?.cards[2]?.id.startsWith('card-new-')).toBe(true);
	});
});
