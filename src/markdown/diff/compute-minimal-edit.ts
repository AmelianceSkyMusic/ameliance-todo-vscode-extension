import type { TextEdit } from './text-edit';

function isHighSurrogate(code: number): boolean {
	return code >= 0xd800 && code <= 0xdbff;
}

function isLowSurrogate(code: number): boolean {
	return code >= 0xdc00 && code <= 0xdfff;
}

function commonPrefixLength(left: string, right: string): number {
	const limit = Math.min(left.length, right.length);
	let length = 0;
	while (length < limit && left.charCodeAt(length) === right.charCodeAt(length)) {
		length += 1;
	}
	if (length > 0 && isHighSurrogate(left.charCodeAt(length - 1))) {
		length -= 1;
	}
	if (length > 0 && left.charAt(length - 1) === '\r') {
		length -= 1;
	}
	return length;
}

function commonSuffixLength(left: string, right: string, prefix: number): number {
	const limit = Math.min(left.length, right.length) - prefix;
	let length = 0;
	while (
		length < limit &&
		left.charCodeAt(left.length - 1 - length) === right.charCodeAt(right.length - 1 - length)
	) {
		length += 1;
	}
	if (length > 0 && isLowSurrogate(left.charCodeAt(left.length - length))) {
		length -= 1;
	}
	if (length > 0 && left.charAt(left.length - length) === '\n') {
		const before = left.charAt(left.length - length - 1);
		if (before === '\r') {
			length -= 1;
		}
	}
	return length;
}

/** The smallest single replacement that turns `oldText` into `newText`, or `null` when equal */
export function computeMinimalEdit(oldText: string, newText: string): null | TextEdit {
	if (oldText === newText) {
		return null;
	}
	const prefix = commonPrefixLength(oldText, newText);
	const suffix = commonSuffixLength(oldText, newText, prefix);

	return {
		end: oldText.length - suffix,
		start: prefix,
		text: newText.slice(prefix, newText.length - suffix),
	};
}
