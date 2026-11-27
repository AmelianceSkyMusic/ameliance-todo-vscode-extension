import type { MarkdownBlock, MarkdownListItem } from './markdown-block';

const FENCE = /^\s*(`{3,}|~{3,})\s*([\w+-]*)/;
const HEADING = /^(#{1,6})\s+(.*)$/;
const LIST_ITEM = /^(\s*)(?:[-*+]|\d{1,9}[.)])\s+(?:\[(.)\]\s+)?(.*)$/;
const QUOTE = /^\s*>\s?(.*)$/;
const RULE = /^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/;

function indentDepth(whitespace: string): number {
	return Math.floor(whitespace.replace(/\t/g, '  ').length / 2);
}

/** A small block parser for card notes: enough Markdown to read, never `innerHTML` */
export function parseMarkdownBlocks(text: string): MarkdownBlock[] {
	const lines = text.replace(/\r\n/g, '\n').split('\n');
	const blocks: MarkdownBlock[] = [];
	let index = 0;

	while (index < lines.length) {
		const line = lines[index] ?? '';

		const fence = FENCE.exec(line);
		if (fence?.[1]) {
			const marker = fence[1];
			const body: string[] = [];
			index += 1;
			while (index < lines.length && !(lines[index] ?? '').trim().startsWith(marker)) {
				body.push(lines[index] ?? '');
				index += 1;
			}
			blocks.push({ kind: 'code', language: fence[2] ?? '', text: body.join('\n') });
			index += 1;
			continue;
		}

		if (line.trim() === '') {
			index += 1;
			continue;
		}

		const heading = HEADING.exec(line);
		if (heading?.[1]) {
			blocks.push({ kind: 'heading', level: heading[1].length, text: heading[2] ?? '' });
			index += 1;
			continue;
		}

		if (RULE.test(line)) {
			blocks.push({ kind: 'rule' });
			index += 1;
			continue;
		}

		if (LIST_ITEM.test(line)) {
			const items: MarkdownListItem[] = [];
			while (index < lines.length) {
				const item = LIST_ITEM.exec(lines[index] ?? '');
				if (!item) {
					break;
				}
				items.push({
					check: item[2] ?? null,
					depth: indentDepth(item[1] ?? ''),
					text: item[3] ?? '',
				});
				index += 1;
			}
			blocks.push({ items, kind: 'list' });
			continue;
		}

		if (QUOTE.test(line)) {
			const quoted: string[] = [];
			while (index < lines.length) {
				const quote = QUOTE.exec(lines[index] ?? '');
				if (!quote) {
					break;
				}
				quoted.push(quote[1] ?? '');
				index += 1;
			}
			blocks.push({ kind: 'quote', text: quoted.join(' ') });
			continue;
		}

		const paragraph: string[] = [];
		while (index < lines.length) {
			const current = lines[index] ?? '';
			if (
				current.trim() === '' ||
				FENCE.test(current) ||
				LIST_ITEM.test(current) ||
				HEADING.test(current)
			) {
				break;
			}
			paragraph.push(current.trim());
			index += 1;
		}
		blocks.push({ kind: 'paragraph', text: paragraph.join(' ') });
	}

	return blocks;
}
