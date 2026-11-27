export type InlineToken =
	| { children: InlineToken[]; kind: 'bold' | 'highlight' | 'italic' | 'strike' }
	| { children: InlineToken[]; kind: 'link'; url: string }
	| { date: string; kind: 'date' }
	| { kind: 'code'; text: string }
	| { kind: 'tag'; tag: string }
	| { kind: 'text'; text: string }
	| { kind: 'url'; url: string }
	| { kind: 'wikilink'; label: string; target: string };
