import { isBlankLine } from './is-blank-line';

export function countTrailingBlankLines(lines: string[]): number {
	const lastContent = lines.findLastIndex((line) => !isBlankLine(line));
	return lastContent === -1 ? lines.length : lines.length - 1 - lastContent;
}
