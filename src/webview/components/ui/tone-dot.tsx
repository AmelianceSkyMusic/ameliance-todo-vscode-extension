import type { ColumnTone } from '../../../shared/column/column-tone';

import './tone-dot.css';

type ToneDotProps = {
	tone: ColumnTone;
};

export function ToneDot({ tone }: ToneDotProps) {
	return <span aria-hidden className="tone-dot" data-tone={tone} />;
}
