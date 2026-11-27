import { describe, expect, it } from 'vitest';

import { computeMinimalEdit } from './compute-minimal-edit';

import type { TextEdit } from './text-edit';

function apply(text: string, edit: null | TextEdit): string {
	return edit ? text.slice(0, edit.start) + edit.text + text.slice(edit.end) : text;
}

describe('computeMinimalEdit', () => {
	it('returns null for equal texts', () => {
		expect(computeMinimalEdit('same', 'same')).toBeNull();
	});

	it.each([
		['- [ ] one\n- [ ] two\n', '- [x] one\n- [ ] two\n'],
		['abc', 'abXYc'],
		['## 🟩 Done\n', '## 🟦 Done\n'],
		['a\r\nb\r\n', 'a\r\nc\r\nb\r\n'],
		['', 'new'],
		['old', ''],
	])('turns %j into %j', (oldText, newText) => {
		const edit = computeMinimalEdit(oldText, newText);
		expect(apply(oldText, edit)).toBe(newText);
	});

	it('replaces only the changed checkbox', () => {
		expect(computeMinimalEdit('- [ ] one\n', '- [x] one\n')).toEqual({
			end: 4,
			start: 3,
			text: 'x',
		});
	});

	it('never splits a surrogate pair', () => {
		const edit = computeMinimalEdit('🟩', '🟦');
		expect(edit).toEqual({ end: 2, start: 0, text: '🟦' });
	});
});
