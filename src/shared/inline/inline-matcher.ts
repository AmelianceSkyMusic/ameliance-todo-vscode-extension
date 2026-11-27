import type { InlineToken } from './inline-token';

export type InlineMatch = {
	length: number;
	token: InlineToken;
};

export type Tokenize = (text: string) => InlineToken[];

export type InlineMatcher = (
	text: string,
	position: number,
	tokenize: Tokenize,
) => InlineMatch | null;
