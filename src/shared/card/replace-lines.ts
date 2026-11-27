export function replaceLines(
	body: string,
	start: number,
	end: number,
	replacement: string[],
): string {
	const lines = body.split('\n');
	lines.splice(start, end - start, ...replacement);
	return lines.join('\n');
}
