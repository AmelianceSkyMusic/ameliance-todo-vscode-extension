import { isBlankLine } from '../../markdown/parse/is-blank-line';
import { parseListItem } from '../../markdown/parse/parse-list-item';

import type { Subtask } from './subtask';

const INDENTED = /^[ \t]/;

function findBlockEnd(lines: string[], start: number): number {
	let end = start + 1;
	let lastContent = start;
	while (end < lines.length) {
		const line = lines[end] ?? '';
		if (!isBlankLine(line) && !INDENTED.test(line)) {
			break;
		}
		if (!isBlankLine(line)) {
			lastContent = end;
		}
		end += 1;
	}
	return lastContent + 1;
}

/** Top-level checklist items of a card body, each with the range of its nested lines */
export function getSubtasks(body: string): Subtask[] {
	if (body === '') {
		return [];
	}
	const lines = body.split('\n');
	const subtasks: Subtask[] = [];

	lines.forEach((line, index) => {
		const item = parseListItem(line);
		if (item && item.check !== null) {
			subtasks.push({
				check: item.check,
				endLine: findBlockEnd(lines, index),
				line: index,
				marker: item.marker,
				text: item.title,
			});
		}
	});

	return subtasks;
}
