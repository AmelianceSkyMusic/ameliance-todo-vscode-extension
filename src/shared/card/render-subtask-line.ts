export function renderSubtaskLine(marker: string, check: string, text: string): string {
	const title = text.replace(/\r?\n/g, ' ').trim();
	return `${marker} [${check}] ${title}`.trimEnd();
}
