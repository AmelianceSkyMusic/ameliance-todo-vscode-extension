import { getCheckKind } from '../../../shared/card/get-check-kind';
import { CheckSvg } from './check-svg';

import './card-checkbox.css';

type CheckGlyphProps = {
	check: null | string;
	size?: 'md' | 'sm';
};

/** The checkbox picture without interaction, for places inside other controls */
export function CheckGlyph({ check, size = 'sm' }: CheckGlyphProps) {
	const kind = getCheckKind(check);
	return (
		<span aria-hidden className={`checkbox checkbox--${size}`} data-kind={kind}>
			<CheckSvg kind={kind} />
		</span>
	);
}
