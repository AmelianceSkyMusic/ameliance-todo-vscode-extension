import { ListChecks } from 'lucide-react';

import type { SubtaskCount } from '../../../shared/card/count-subtasks';

import './subtask-meter.css';

type SubtaskMeterProps = {
	count: SubtaskCount;
	label: string;
};

export function SubtaskMeter({ count, label }: SubtaskMeterProps) {
	const ratio = count.total === 0 ? 0 : count.done / count.total;
	return (
		<span
			aria-label={`${label}: ${count.done}/${count.total}`}
			className="subtask-meter"
			data-complete={count.done === count.total}
		>
			<ListChecks aria-hidden size={12} strokeWidth={2} />
			<span className="subtask-meter__count">
				{count.done}/{count.total}
			</span>
			<span aria-hidden className="subtask-meter__track">
				<span className="subtask-meter__fill" style={{ transform: `scaleX(${ratio})` }} />
			</span>
		</span>
	);
}
