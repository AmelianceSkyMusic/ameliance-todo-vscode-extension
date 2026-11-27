/** Returns the index right after the closing `---` of a leading frontmatter block, or 0 */
export function findFrontmatterEnd(lines: string[]): number {
	if (lines[0]?.trimEnd() !== '---') {
		return 0;
	}

	const closingIndex = lines.findIndex(
		(line, index) => index > 0 && (line.trimEnd() === '---' || line.trimEnd() === '...'),
	);

	return closingIndex === -1 ? 0 : closingIndex + 1;
}
