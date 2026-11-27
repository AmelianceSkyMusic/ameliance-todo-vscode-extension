import { splitColumnTitle } from './split-column-title';

import type { ColumnTone } from './column-tone';

const EMOJI_TONES: Record<string, ColumnTone> = {
	'⚪': 'gray',
	'⚫': 'gray',
	'⛔': 'red',
	'✅': 'green',
	'✔': 'green',
	'✔️': 'green',
	'❌': 'red',
	'⬛': 'gray',
	'⬜': 'gray',
	'⭐': 'yellow',
	'💙': 'blue',
	'💗': 'pink',
	'🔴': 'red',
	'🔵': 'blue',
	'🚫': 'red',
	'🟠': 'orange',
	'🟡': 'yellow',
	'🟢': 'green',
	'🟣': 'purple',
	'🟤': 'brown',
	'🟥': 'red',
	'🟦': 'blue',
	'🟧': 'orange',
	'🟨': 'yellow',
	'🟩': 'green',
	'🟪': 'purple',
	'🟫': 'brown',
	'🩷': 'pink',
};

const KEYWORD_TONES: [ColumnTone, string[]][] = [
	[
		'green',
		['done', 'complete', 'finished', 'closed', 'готово', 'зроблено', 'виконано', 'заверш'],
	],
	['purple', ['review', 'testing', 'qa', 'рев', 'перевір', 'тест']],
	['blue', ['progress', 'doing', 'active', 'wip', 'робот', 'процес']],
	['red', ['block', 'bug', 'urgent', 'блок', 'термін', 'баг']],
	['yellow', ['wait', 'hold', 'pause', 'очіку', 'пауза']],
	['gray', ['backlog', 'todo', 'to do', 'inbox', 'idea', 'беклог', 'ідеї', 'вхідні', 'зробити']],
];

const FALLBACK_TONES: ColumnTone[] = ['blue', 'purple', 'orange', 'pink', 'brown', 'yellow'];

function hashText(text: string): number {
	let hash = 0;
	for (const character of text) {
		hash = (hash * 31 + (character.codePointAt(0) ?? 0)) >>> 0;
	}
	return hash;
}

/** Tone from a leading emoji square, then from keywords, then a stable hash of the title */
export function getColumnTone(title: string): ColumnTone {
	const { emoji, text } = splitColumnTitle(title);
	const emojiTone = emoji ? EMOJI_TONES[emoji] : undefined;
	if (emojiTone) {
		return emojiTone;
	}

	const lowerText = text.toLocaleLowerCase();
	const keywordTone = KEYWORD_TONES.find(([, keywords]) =>
		keywords.some((keyword) => lowerText.includes(keyword)),
	);
	if (keywordTone) {
		return keywordTone[0];
	}

	return FALLBACK_TONES[hashText(lowerText) % FALLBACK_TONES.length] ?? 'gray';
}
