import { getSubtasks } from './get-subtasks';
import { replaceLines } from './replace-lines';
import { trimBlankEdges } from './trim-blank-edges';

export function removeSubtask(body: string, line: number): string {
	const subtask = getSubtasks(body).find((candidate) => candidate.line === line);
	if (!subtask) {
		return body;
	}
	return trimBlankEdges(replaceLines(body, subtask.line, subtask.endLine, []));
}
