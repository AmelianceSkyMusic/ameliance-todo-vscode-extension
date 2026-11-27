import { describe, expect, it } from 'vitest';

import { addSubtask } from './add-subtask';
import { countSubtasks } from './count-subtasks';
import { extractTags } from './extract-tags';
import { getCheckKind } from './get-check-kind';
import { getNotes } from './get-notes';
import { getSubtasks } from './get-subtasks';
import { removeSubtask } from './remove-subtask';
import { setNotes } from './set-notes';
import { setSubtaskText } from './set-subtask-text';
import { toggleCheck } from './toggle-check';
import { toggleSubtask } from './toggle-subtask';

const BODY = ['Intro note', '- [ ] First', '  - [x] Nested', '- [x] Second', '', 'Outro note'].join(
	'\n',
);

describe('card body helpers', () => {
	it('finds top-level subtasks with their nested lines', () => {
		expect(getSubtasks(BODY)).toEqual([
			{ check: ' ', endLine: 3, line: 1, marker: '-', text: 'First' },
			{ check: 'x', endLine: 4, line: 3, marker: '-', text: 'Second' },
		]);
		expect(countSubtasks(BODY)).toEqual({ done: 1, total: 2 });
		expect(getSubtasks('')).toEqual([]);
	});

	it('toggles, renames and removes a subtask in place', () => {
		expect(toggleSubtask(BODY, 1).split('\n')[1]).toBe('- [x] First');
		expect(toggleSubtask(BODY, 3).split('\n')[3]).toBe('- [ ] Second');
		expect(setSubtaskText(BODY, 1, 'Renamed').split('\n')[1]).toBe('- [ ] Renamed');
		expect(removeSubtask(BODY, 1)).toBe('Intro note\n- [x] Second\n\nOutro note');
		expect(toggleSubtask(BODY, 0)).toBe(BODY);
	});

	it('adds subtasks after the last one or above the notes', () => {
		expect(addSubtask(BODY, 'Third').split('\n')[4]).toBe('- [ ] Third');
		expect(addSubtask('', 'Only')).toBe('- [ ] Only');
		expect(addSubtask('Some note', 'Task')).toBe('- [ ] Task\n\nSome note');
		expect(addSubtask(BODY, '  ')).toBe(BODY);
	});

	it('reads and writes notes around the checklist', () => {
		expect(getNotes(BODY)).toBe('Intro note\n\nOutro note');
		expect(setNotes(BODY, 'Fresh')).toBe('- [ ] First\n  - [x] Nested\n- [x] Second\n\nFresh');
		expect(setNotes(BODY, getNotes(BODY))).toBe(BODY);
		expect(setNotes('- [ ] Task', '')).toBe('- [ ] Task');
	});

	it('extracts unicode tags and skips code, URLs and numbers', () => {
		expect(extractTags('Тег #пропозиція і #bug, #bug again')).toEqual(['пропозиція', 'bug']);
		expect(extractTags('see https://x.com/#anchor and `#code` and #123')).toEqual([]);
		expect(extractTags('(#inside) end#not')).toEqual(['inside']);
	});

	it('toggles and classifies checkbox states', () => {
		expect(toggleCheck(' ')).toBe('x');
		expect(toggleCheck('X')).toBe(' ');
		expect(toggleCheck('/')).toBe('x');
		expect(toggleCheck(null)).toBe('x');
		expect([null, ' ', 'x', '/', '-', '?'].map(getCheckKind)).toEqual([
			'none',
			'open',
			'done',
			'progress',
			'cancelled',
			'open',
		]);
	});
});
