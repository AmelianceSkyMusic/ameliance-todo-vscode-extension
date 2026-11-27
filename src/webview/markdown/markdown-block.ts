export type MarkdownListItem = {
	check: null | string;
	depth: number;
	text: string;
};

export type MarkdownBlock =
	| { items: MarkdownListItem[]; kind: 'list' }
	| { kind: 'code'; language: string; text: string }
	| { kind: 'heading'; level: number; text: string }
	| { kind: 'paragraph'; text: string }
	| { kind: 'quote'; text: string }
	| { kind: 'rule' };
