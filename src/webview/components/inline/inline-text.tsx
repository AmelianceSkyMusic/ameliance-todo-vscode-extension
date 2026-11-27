import { useMemo } from 'react';

import { tokenizeInline } from '../../../shared/inline/tokenize-inline';
import { InlineTokens } from './inline-tokens';

import './inline.css';

type InlineTextProps = {
	className?: string;
	text: string;
};

export function InlineText({ className, text }: InlineTextProps) {
	const tokens = useMemo(() => tokenizeInline(text), [text]);
	return (
		<span className={className}>
			<InlineTokens tokens={tokens} />
		</span>
	);
}
