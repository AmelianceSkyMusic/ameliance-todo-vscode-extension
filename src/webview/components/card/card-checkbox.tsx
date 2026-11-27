import { getCheckKind } from '../../../shared/card/get-check-kind';
import { CheckSvg } from './check-svg';

import type { MouseEvent } from 'react';

import './card-checkbox.css';

type CardCheckboxProps = {
	check: null | string;
	label: string;
	onToggle: () => void;
	size?: 'md' | 'sm';
};

export function CardCheckbox({ check, label, onToggle, size = 'md' }: CardCheckboxProps) {
	const kind = getCheckKind(check);

	const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
		event.stopPropagation();
		onToggle();
	};

	return (
		<button
			aria-checked={kind === 'done' ? true : kind === 'progress' ? 'mixed' : false}
			aria-label={label}
			className={`checkbox checkbox--${size}`}
			data-kind={kind}
			onClick={handleClick}
			onKeyDown={(event) => event.stopPropagation()}
			onPointerDown={(event) => event.stopPropagation()}
			role="checkbox"
			title={label}
			type="button"
		>
			<CheckSvg kind={kind} />
		</button>
	);
}
