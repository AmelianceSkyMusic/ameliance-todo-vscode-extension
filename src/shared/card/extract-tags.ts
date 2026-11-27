const FENCED_CODE = /^[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]*\1[ \t]*$/gm;
const INLINE_CODE = /`[^`\n]*`/g;
const URL_OR_LINK_TARGET = /https?:\/\/\S+|\]\([^)]*\)/g;
const TAG = /(?:^|[\s(,;])#([\p{L}\p{N}_][\p{L}\p{N}_/-]*)/gu;
const HAS_LETTER = /\p{L}/u;

/** `#tags` in order of appearance, without duplicates, ignoring code and URLs */
export function extractTags(text: string): string[] {
	const searchable = text
		.replace(FENCED_CODE, ' ')
		.replace(INLINE_CODE, ' ')
		.replace(URL_OR_LINK_TARGET, ' ');
	const tags: string[] = [];

	for (const match of searchable.matchAll(TAG)) {
		const tag = match[1]?.replace(/[/-]+$/, '');
		if (tag && HAS_LETTER.test(tag) && !tags.includes(tag)) {
			tags.push(tag);
		}
	}

	return tags;
}
