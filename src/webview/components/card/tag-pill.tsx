import { getColumnTone } from '../../../shared/column/get-column-tone';
import { useBoardStore } from '../../store/use-board-store';

import type { MouseEvent } from 'react';

import './tag-pill.css';

type TagPillProps = {
	tag: string;
};

/** A `#tag`: clicking it toggles the board filter for that tag */
export function TagPill({ tag }: TagPillProps) {
	const isActive = useBoardStore((state) => state.tags.includes(tag));
	const toggleTag = useBoardStore((state) => state.toggleTag);

	const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
		event.stopPropagation();
		toggleTag(tag);
	};

	return (
		<button
			aria-pressed={isActive}
			className="tag-pill"
			data-active={isActive}
			data-tone={getColumnTone(tag)}
			onClick={handleClick}
			onPointerDown={(event) => event.stopPropagation()}
			type="button"
		>
			#{tag}
		</button>
	);
}
