import { describe, expect, it } from 'vitest';

import { resolveFullIndex } from './resolve-full-index';

function card(id: string) {
	return { body: '', check: ' ', id, marker: '-', title: id };
}

const FULL = ['a', 'b', 'c', 'd'].map(card);

describe('resolveFullIndex', () => {
	it('maps positions of an unfiltered list one to one', () => {
		const visible = ['b', 'a', 'c', 'd'].map(card);
		expect(resolveFullIndex(visible, 1, FULL, 'a')).toBe(1);
		expect(resolveFullIndex(['b', 'c', 'd', 'a'].map(card), 3, FULL, 'a')).toBe(3);
	});

	it('places a card between the visible neighbours of a filtered list', () => {
		// only b and d are visible; x dropped between them goes before d
		const visible = ['b', 'x', 'd'].map(card);
		expect(resolveFullIndex(visible, 1, FULL, 'x')).toBe(3);
	});

	it('appends to an empty or fully filtered column', () => {
		expect(resolveFullIndex([card('x')], 0, FULL, 'x')).toBe(4);
		expect(resolveFullIndex([card('x')], 0, [], 'x')).toBe(0);
	});
});
