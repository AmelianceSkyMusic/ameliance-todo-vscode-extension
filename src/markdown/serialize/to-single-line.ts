export function toSingleLine(text: string): string {
	return text.replace(/\r?\n/g, ' ').trim();
}
