import { getSubtasks } from './get-subtasks';
import { renderSubtaskLine } from './render-subtask-line';
import { replaceLines } from './replace-lines';

export function setSubtaskText(body: string, line: number, text: string): string {
	const subtask = getSubtasks(body).find((candidate) => candidate.line === line);
	if (!subtask || subtask.text === text.trim()) {
		return body;
	}
	return replaceLines(body, line, line + 1, [
		renderSubtaskLine(subtask.marker, subtask.check, text),
	]);
}
