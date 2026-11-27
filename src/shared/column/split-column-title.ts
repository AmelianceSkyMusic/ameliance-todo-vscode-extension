const LEADING_EMOJI =
	/^((?:\p{Extended_Pictographic}|\p{Regional_Indicator}{2})️?(?:‍\p{Extended_Pictographic}️?)*)\s*/u;

export type ColumnTitleParts = {
	emoji: null | string;
	text: string;
};

/** `🟨 IN PROGRESS` → `{ emoji: '🟨', text: 'IN PROGRESS' }` */
export function splitColumnTitle(title: string): ColumnTitleParts {
	const match = LEADING_EMOJI.exec(title);
	const emoji = match?.[1];
	if (!match || !emoji) {
		return { emoji: null, text: title.trim() };
	}
	const text = title.slice(match[0].length).trim();
	return text === '' ? { emoji: null, text: title.trim() } : { emoji, text };
}
