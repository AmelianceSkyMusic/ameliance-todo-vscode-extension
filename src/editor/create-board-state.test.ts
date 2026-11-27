import { describe, expect, it } from 'vitest';

import { createIdFactory } from '../shared/ids/create-id-factory';
import { createBoardState } from './create-board-state';

import type { TextEdit } from '../markdown/diff/text-edit';

const TEXT = '## Todo\n\n- [ ] Alpha\n- [ ] Beta\n\n## Done\n';

function apply(text: string, edit: null | TextEdit): string {
	return edit ? text.slice(0, edit.start) + edit.text + text.slice(edit.end) : text;
}

describe('createBoardState', () => {
	it('applies a webview board as a minimal edit and ignores its own echo', () => {
		const state = createBoardState(TEXT, createIdFactory('host'));
		const board = state.document().board;
		const [todo, done] = board.columns;
		const alpha = todo?.cards[0];
		if (!todo || !done || !alpha) {
			throw new Error('Unexpected fixture');
		}
		const moved = {
			...board,
			columns: [
				{ ...todo, cards: todo.cards.slice(1) },
				{ ...done, cards: [{ ...alpha, check: 'x' }] },
			],
		};

		const edit = state.prepareEdit(moved, TEXT);
		const nextText = apply(TEXT, edit);

		expect(nextText).toBe('## Todo\n\n- [ ] Beta\n\n## Done\n\n- [x] Alpha\n');
		expect(state.syncFrom(nextText)).toBe(false);
		expect(state.document().board.columns[1]?.cards[0]?.id).toBe(alpha.id);
	});

	it('picks up external changes and keeps ids', () => {
		const state = createBoardState(TEXT, createIdFactory('host'));
		const betaId = state.document().board.columns[0]?.cards[1]?.id;

		expect(state.syncFrom('## Todo\n\n- [x] Beta\n- [ ] Alpha\n\n## Done\n')).toBe(true);
		expect(state.document().board.columns[0]?.cards[0]?.id).toBe(betaId);
	});

	it('returns no edit when nothing changed', () => {
		const state = createBoardState(TEXT, createIdFactory('host'));
		expect(state.prepareEdit(state.document().board, TEXT)).toBeNull();
	});
});
