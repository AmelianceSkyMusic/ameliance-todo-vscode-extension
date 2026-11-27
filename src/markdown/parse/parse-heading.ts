const ATX_HEADING = /^(#{1,6})(?:[ \t]+(.*?))?(?:[ \t]+#+)?[ \t]*$/;

export type ParsedHeading = {
	level: number;
	title: string;
};

export function parseHeading(line: string): null | ParsedHeading {
	const match = ATX_HEADING.exec(line);
	const hashes = match?.[1];
	if (!match || !hashes) {
		return null;
	}
	return { level: hashes.length, title: (match[2] ?? '').trim() };
}
