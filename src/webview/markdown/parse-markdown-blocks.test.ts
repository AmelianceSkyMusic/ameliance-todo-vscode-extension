import { describe, expect, it } from 'vitest';

import { parseMarkdownBlocks } from './parse-markdown-blocks';

describe('parseMarkdownBlocks', () => {
	it('splits notes into paragraphs, lists, code, quotes and headings', () => {
		const text = [
			'First line',
			'continues here',
			'',
			'- item',
			'  - [x] nested done',
			'',
			'```ts',
			'const a = 1;',
			'```',
			'> quoted',
			'### Small heading',
			'---',
		].join('\n');

		expect(parseMarkdownBlocks(text)).toEqual([
			{ kind: 'paragraph', text: 'First line continues here' },
			{
				items: [
					{ check: null, depth: 0, text: 'item' },
					{ check: 'x', depth: 1, text: 'nested done' },
				],
				kind: 'list',
			},
			{ kind: 'code', language: 'ts', text: 'const a = 1;' },
			{ kind: 'quote', text: 'quoted' },
			{ kind: 'heading', level: 3, text: 'Small heading' },
			{ kind: 'rule' },
		]);
	});

	it('returns nothing for empty notes', () => {
		expect(parseMarkdownBlocks('')).toEqual([]);
	});
});
