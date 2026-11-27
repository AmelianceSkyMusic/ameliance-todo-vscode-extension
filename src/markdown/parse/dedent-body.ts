import { isBlankLine } from './is-blank-line';

export type DedentedBody = {
	body: string;
	indent: null | string;
};

const LEADING_WHITESPACE = /^[ \t]+/;

/** Removes the shortest indent of the body lines; lazy lines lose all leading whitespace */
export function dedentBody(lines: string[]): DedentedBody {
	const indents = lines
		.filter((line) => !isBlankLine(line))
		.map((line) => LEADING_WHITESPACE.exec(line)?.[0])
		.filter((whitespace) => whitespace !== undefined);

	const indent = indents.reduce<null | string>(
		(shortest, whitespace) =>
			shortest === null || whitespace.length < shortest.length ? whitespace : shortest,
		null,
	);

	const body = lines
		.map((line) => {
			if (isBlankLine(line)) {
				return '';
			}
			if (indent !== null && line.startsWith(indent)) {
				return line.slice(indent.length);
			}
			return line.replace(LEADING_WHITESPACE, '');
		})
		.join('\n');

	return { body, indent };
}
