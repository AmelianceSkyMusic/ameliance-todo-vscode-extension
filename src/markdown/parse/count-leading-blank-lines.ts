import { isBlankLine } from './is-blank-line';

export function countLeadingBlankLines(lines: string[]): number {
	const firstContent = lines.findIndex((line) => !isBlankLine(line));
	return firstContent === -1 ? lines.length : firstContent;
}
