const BLANK_LINE = /^[ \t]*$/;

export function isBlankLine(line: string): boolean {
	return BLANK_LINE.test(line);
}
