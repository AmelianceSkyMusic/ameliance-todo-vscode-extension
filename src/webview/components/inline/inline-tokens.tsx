import { InlineNode } from './inline-node';

import type { InlineToken } from '../../../shared/inline/inline-token';

type InlineTokensProps = {
	tokens: InlineToken[];
};

export function InlineTokens({ tokens }: InlineTokensProps) {
	return tokens.map((token, index) => <InlineNode key={index} token={token} />);
}
