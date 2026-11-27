import { parseHeading } from './parse-heading';

export type LocatedHeading = {
	index: number;
	level: number;
	title: string;
};

export function findHeadings(
	lines: string[],
	fenced: boolean[],
	from: number,
	to: number,
): LocatedHeading[] {
	const headings: LocatedHeading[] = [];
	for (let index = from; index < to; index += 1) {
		const line = lines[index];
		const heading = line === undefined || fenced[index] ? null : parseHeading(line);
		if (heading) {
			headings.push({ index, level: heading.level, title: heading.title });
		}
	}
	return headings;
}
