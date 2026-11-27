import { describe, expect, it } from 'vitest';

import { getColumnTone } from './get-column-tone';
import { isDoneColumn } from './is-done-column';
import { splitColumnTitle } from './split-column-title';

describe('column helpers', () => {
	it('splits a leading emoji from the title', () => {
		expect(splitColumnTitle('🟨 IN PROGRESS')).toEqual({ emoji: '🟨', text: 'IN PROGRESS' });
		expect(splitColumnTitle('✔️ Done')).toEqual({ emoji: '✔️', text: 'Done' });
		expect(splitColumnTitle('Backlog')).toEqual({ emoji: null, text: 'Backlog' });
		expect(splitColumnTitle('🟩')).toEqual({ emoji: null, text: '🟩' });
		expect(splitColumnTitle('2026 plans')).toEqual({ emoji: null, text: '2026 plans' });
	});

	it('picks tones from emoji first, then keywords', () => {
		expect(['⬜ BACKLOG', '🟨 IN PROGRESS', '🟦 REVIEW', '🟩 DONE'].map(getColumnTone)).toEqual([
			'gray',
			'yellow',
			'blue',
			'green',
		]);
		expect(['Backlog', 'In progress', 'Review', 'Готово', 'Blocked'].map(getColumnTone)).toEqual([
			'gray',
			'blue',
			'purple',
			'green',
			'red',
		]);
		expect(getColumnTone('Someday')).toBe(getColumnTone('Someday'));
	});

	it('detects done columns in English and Ukrainian', () => {
		expect(['🟩 DONE', 'Готово', '✅ Shipped', 'Завершено'].every(isDoneColumn)).toBe(true);
		expect(['⬜ BACKLOG', '🟩 Ready', 'In progress'].some(isDoneColumn)).toBe(false);
	});
});
