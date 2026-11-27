import type { LineEnding } from '../types/line-ending';

export function joinLines(lines: string[], eol: LineEnding, finalNewline: boolean): string {
	if (lines.length === 0) {
		return '';
	}
	const text = lines.join(eol);
	return finalNewline ? `${text}${eol}` : text;
}
