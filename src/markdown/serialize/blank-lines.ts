export function blankLines(count: number): string[] {
	return Array.from({ length: Math.max(0, count) }, () => '');
}
