/** Drops blank lines at the start and the end, keeps blank lines inside */
export function trimBlankEdges(text: string): string {
	const lines = text.split('\n');
	const first = lines.findIndex((line) => line.trim() !== '');
	if (first === -1) {
		return '';
	}
	const last = lines.findLastIndex((line) => line.trim() !== '');
	return lines.slice(first, last + 1).join('\n');
}
