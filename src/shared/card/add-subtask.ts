import { getSubtasks } from './get-subtasks';
import { renderSubtaskLine } from './render-subtask-line';
import { replaceLines } from './replace-lines';

/** Appends a subtask after the last one, or puts the first one above the notes */
export function addSubtask(body: string, text: string): string {
	const title = text.trim();
	if (title === '') {
		return body;
	}
	const last = getSubtasks(body).at(-1);

	if (last) {
		return replaceLines(body, last.endLine, last.endLine, [
			renderSubtaskLine(last.marker, ' ', title),
		]);
	}

	const line = renderSubtaskLine('-', ' ', title);
	return body.trim() === '' ? line : `${line}\n\n${body}`;
}
