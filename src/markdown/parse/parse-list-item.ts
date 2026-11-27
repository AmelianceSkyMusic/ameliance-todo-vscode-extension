const LIST_ITEM = /^([-*+]|\d{1,9}[.)])(?:[ \t]+(.*))?$/;
const CHECKBOX = /^\[(.)\](?:[ \t]+(.*))?$/u;

export type ParsedListItem = {
	check: null | string;
	marker: string;
	title: string;
};

/** Parses a top-level list item (no indent): `- [ ] Title`, `* Title`, `1. Title` */
export function parseListItem(line: string): null | ParsedListItem {
	const match = LIST_ITEM.exec(line);
	const marker = match?.[1];
	if (!match || !marker) {
		return null;
	}

	const rest = (match[2] ?? '').trimEnd();
	const checkbox = CHECKBOX.exec(rest);
	const check = checkbox?.[1];

	if (checkbox && check !== undefined) {
		return { check, marker, title: (checkbox[2] ?? '').trimEnd() };
	}

	return { check: null, marker, title: rest };
}
