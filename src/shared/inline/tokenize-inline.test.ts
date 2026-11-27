import { describe, expect, it } from 'vitest';

import { tokenizeInline } from './tokenize-inline';
import { tokensToPlainText } from './tokens-to-plain-text';

describe('tokenizeInline', () => {
	it('keeps plain text as one token', () => {
		expect(tokenizeInline('Зробити Інні бота для рахунку?')).toEqual([
			{ kind: 'text', text: 'Зробити Інні бота для рахунку?' },
		]);
	});

	it('finds code, tags, links and URLs', () => {
		expect(
			tokenizeInline(
				"Прибрати `model: 'x'` #tag [docs](https://a.dev) https://neptun.in.ua/developers.",
			),
		).toEqual([
			{ kind: 'text', text: 'Прибрати ' },
			{ kind: 'code', text: "model: 'x'" },
			{ kind: 'text', text: ' ' },
			{ kind: 'tag', tag: 'tag' },
			{ kind: 'text', text: ' ' },
			{ children: [{ kind: 'text', text: 'docs' }], kind: 'link', url: 'https://a.dev' },
			{ kind: 'text', text: ' ' },
			{ kind: 'url', url: 'https://neptun.in.ua/developers' },
			{ kind: 'text', text: '.' },
		]);
	});

	it('nests emphasis and ignores snake_case', () => {
		expect(tokenizeInline('**bold _it_** snake_case_name ~~old~~ ==hi==')).toEqual([
			{
				children: [
					{ kind: 'text', text: 'bold ' },
					{ children: [{ kind: 'text', text: 'it' }], kind: 'italic' },
				],
				kind: 'bold',
			},
			{ kind: 'text', text: ' snake_case_name ' },
			{ children: [{ kind: 'text', text: 'old' }], kind: 'strike' },
			{ kind: 'text', text: ' ' },
			{ children: [{ kind: 'text', text: 'hi' }], kind: 'highlight' },
		]);
	});

	it('reads Obsidian dates and wiki links', () => {
		expect(tokenizeInline('Ship @{2026-12-01} see [[Notes|my notes]]')).toEqual([
			{ kind: 'text', text: 'Ship ' },
			{ date: '2026-12-01', kind: 'date' },
			{ kind: 'text', text: ' see ' },
			{ kind: 'wikilink', label: 'my notes', target: 'Notes' },
		]);
	});

	it('respects escapes and unmatched delimiters', () => {
		expect(tokensToPlainText(tokenizeInline('\\*not italic\\* and **open'))).toBe(
			'*not italic* and **open',
		);
		expect(tokenizeInline('a*b')).toEqual([{ kind: 'text', text: 'a*b' }]);
	});
});
