import { getNotes } from './get-notes';
import { getSubtasks } from './get-subtasks';
import { trimBlankEdges } from './trim-blank-edges';

/** Replaces the notes and keeps the checklist above them */
export function setNotes(body: string, notes: string): string {
	const nextNotes = trimBlankEdges(notes.replace(/\r\n/g, '\n'));
	if (nextNotes === getNotes(body)) {
		return body;
	}
	const lines = body.split('\n');
	const checklist = getSubtasks(body).flatMap((subtask) =>
		lines.slice(subtask.line, subtask.endLine),
	);

	if (checklist.length === 0) {
		return nextNotes;
	}
	return nextNotes === '' ? checklist.join('\n') : `${checklist.join('\n')}\n\n${nextNotes}`;
}
