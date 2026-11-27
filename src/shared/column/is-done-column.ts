import { DONE_KEYWORDS } from './done-keywords';
import { splitColumnTitle } from './split-column-title';

const DONE_EMOJI = new Set(['☑️', '✅', '✔', '✔️']);

export function isDoneColumn(title: string): boolean {
	const { emoji, text } = splitColumnTitle(title);
	if (emoji && DONE_EMOJI.has(emoji)) {
		return true;
	}
	const lowerText = text.toLocaleLowerCase();
	return DONE_KEYWORDS.some((keyword) => lowerText.includes(keyword));
}
