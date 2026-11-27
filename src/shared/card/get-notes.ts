import { getSubtasks } from './get-subtasks';
import { trimBlankEdges } from './trim-blank-edges';

/** The card body without its top-level checklist */
export function getNotes(body: string): string {
	const subtasks = getSubtasks(body);
	if (subtasks.length === 0) {
		return trimBlankEdges(body);
	}
	const kept = body
		.split('\n')
		.filter(
			(_line, index) =>
				!subtasks.some((subtask) => index >= subtask.line && index < subtask.endLine),
		);
	return trimBlankEdges(kept.join('\n').replace(/\n{3,}/g, '\n\n'));
}
