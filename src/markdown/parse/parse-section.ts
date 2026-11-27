import { countLeadingBlankLines } from './count-leading-blank-lines';
import { countTrailingBlankLines } from './count-trailing-blank-lines';
import { isBlankLine } from './is-blank-line';
import { parseListItem } from './parse-list-item';

export type SectionParts = {
	blankAfter: number;
	blankAfterHeading: null | number;
	cards: string[][];
	/** Blank lines between card `index` and card `index + 1` */
	gaps: number[];
	intro: string[];
	outro: string[];
};

const INDENTED = /^[ \t]/;

/**
 * Splits the lines under a column heading into intro, cards and outro.
 * Indented lines and lazy continuation lines belong to the card above them; a paragraph separated
 * by a blank line belongs to the card above only when another card follows, otherwise it is outro
 */
export function parseSection(lines: string[], fenced: boolean[]): SectionParts {
	const leading = countLeadingBlankLines(lines);
	if (leading === lines.length) {
		return {
			blankAfter: lines.length,
			blankAfterHeading: null,
			cards: [],
			gaps: [],
			intro: [],
			outro: [],
		};
	}

	const trailing = countTrailingBlankLines(lines);
	const end = lines.length - trailing;
	const intro: string[] = [];
	const cards: string[][] = [];
	const gaps: number[] = [];
	let current: null | string[] = null;
	let pending: string[] = [];
	let pendingHasText = false;

	for (let index = leading; index < end; index += 1) {
		const line = lines[index] ?? '';
		const isFenced = fenced[index] === true;

		if (!isFenced && parseListItem(line)) {
			if (current) {
				const gap = pendingHasText ? countTrailingBlankLines(pending) : pending.length;
				if (pendingHasText) {
					current.push(...pending.slice(0, pending.length - gap));
				}
				cards.push(current);
				gaps.push(gap);
			}
			current = [line];
			pending = [];
			pendingHasText = false;
			continue;
		}

		if (!current) {
			intro.push(line);
			continue;
		}

		if (pendingHasText || (!isFenced && isBlankLine(line))) {
			pending.push(line);
			continue;
		}

		if (isFenced || INDENTED.test(line) || pending.length === 0) {
			current.push(...pending, line);
			pending = [];
			continue;
		}

		pending.push(line);
		pendingHasText = true;
	}

	if (current) {
		cards.push(current);
	}

	return {
		blankAfter: trailing,
		blankAfterHeading: leading,
		cards,
		gaps,
		intro,
		outro: pendingHasText ? pending : [],
	};
}
