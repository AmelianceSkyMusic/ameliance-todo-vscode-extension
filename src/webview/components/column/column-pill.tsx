import { splitColumnTitle } from '../../../shared/column/split-column-title';

import './column-pill.css';

type ColumnPillProps = {
	title: string;
};

/** The status pill: tone dot and the title without its leading emoji (kept in the tooltip) */
export function ColumnPill({ title }: ColumnPillProps) {
	const { text } = splitColumnTitle(title);
	return (
		<span className="column-pill" title={title}>
			<span aria-hidden className="column-pill__dot" />
			<span className="column-pill__text">{text}</span>
		</span>
	);
}
