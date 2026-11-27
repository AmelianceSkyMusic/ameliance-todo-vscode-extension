import { getSubtasks } from './get-subtasks';
import { renderSubtaskLine } from './render-subtask-line';
import { replaceLines } from './replace-lines';
import { toggleCheck } from './toggle-check';

export function toggleSubtask(body: string, line: number): string {
	const subtask = getSubtasks(body).find((candidate) => candidate.line === line);
	if (!subtask) {
		return body;
	}
	const nextLine = renderSubtaskLine(subtask.marker, toggleCheck(subtask.check), subtask.text);
	return replaceLines(body, line, line + 1, [nextLine]);
}
