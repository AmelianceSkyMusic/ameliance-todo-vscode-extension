import { getSubtasks } from './get-subtasks';
import { isCheckDone } from './is-check-done';

export type SubtaskCount = {
	done: number;
	total: number;
};

export function countSubtasks(body: string): SubtaskCount {
	const subtasks = getSubtasks(body);
	return {
		done: subtasks.filter((subtask) => isCheckDone(subtask.check)).length,
		total: subtasks.length,
	};
}
