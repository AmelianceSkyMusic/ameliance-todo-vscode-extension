const KANBAN_SETTINGS = /^%%\s*kanban:settings/;

/** Index of the Obsidian `%% kanban:settings` block, or the number of lines when there is none */
export function findPostambleStart(lines: string[], fenced: boolean[], from: number): number {
	for (let index = from; index < lines.length; index += 1) {
		const line = lines[index];
		if (line !== undefined && !fenced[index] && KANBAN_SETTINGS.test(line)) {
			return index;
		}
	}
	return lines.length;
}
