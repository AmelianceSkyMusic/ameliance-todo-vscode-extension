import type { LocatedHeading } from './find-headings';

export type BoardStart = {
	columnHeadings: LocatedHeading[];
	titleHeading: LocatedHeading | null;
};

/**
 * A single H1 that comes first and is followed by more headings is the board title.
 * Otherwise every heading is a column
 */
export function findBoardStart(headings: LocatedHeading[]): BoardStart {
	const [firstHeading] = headings;
	const topLevelCount = headings.filter((heading) => heading.level === 1).length;

	if (firstHeading && firstHeading.level === 1 && topLevelCount === 1 && headings.length > 1) {
		return { columnHeadings: headings.slice(1), titleHeading: firstHeading };
	}

	return { columnHeadings: headings, titleHeading: null };
}
