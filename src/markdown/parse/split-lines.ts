import type { LineEnding } from '../types/line-ending';

export type SplitText = {
	eol: LineEnding;
	finalNewline: boolean;
	lines: string[];
};

export function splitLines(text: string): SplitText {
	const eol: LineEnding = text.includes('\r\n') ? '\r\n' : '\n';
	const normalized = text.replace(/\r\n/g, '\n');

	if (normalized === '') {
		return { eol, finalNewline: true, lines: [] };
	}

	const finalNewline = normalized.endsWith('\n');
	const content = finalNewline ? normalized.slice(0, -1) : normalized;

	return { eol, finalNewline, lines: content.split('\n') };
}
