import { createIdFactory } from '../../shared/ids/create-id-factory';
import { detectFencedLines } from './detect-fenced-lines';
import { detectStyle } from './detect-style';
import { findBoardStart } from './find-board-start';
import { findFrontmatterEnd } from './find-frontmatter-end';
import { findHeadings } from './find-headings';
import { findPostambleStart } from './find-postamble-start';
import { mostCommon } from './most-common';
import { parseCard } from './parse-card';
import { parseSection } from './parse-section';
import { splitLines } from './split-lines';

import type { IdFactory } from '../../shared/ids/id-factory';
import type { BoardColumn } from '../../shared/types/board-column';
import type { BoardDocument } from '../types/board-document';
import type { CardSource } from '../types/card-source';
import type { ColumnSource } from '../types/column-source';
import type { LocatedHeading } from './find-headings';
import type { ParsedCard } from './parse-card';
import type { SectionParts } from './parse-section';

type ParsedSection = {
	columnId: string;
	heading: LocatedHeading;
	parsedCards: ParsedCard[];
	parts: SectionParts;
};

export function parseBoard(text: string, createId: IdFactory = createIdFactory()): BoardDocument {
	const { eol, finalNewline, lines } = splitLines(text);
	const fenced = detectFencedLines(lines);
	const frontmatterEnd = findFrontmatterEnd(lines);
	const postambleStart = findPostambleStart(lines, fenced, frontmatterEnd);
	const headings = findHeadings(lines, fenced, frontmatterEnd, postambleStart);
	const { columnHeadings, titleHeading } = findBoardStart(headings);
	const firstColumnIndex = columnHeadings[0]?.index ?? postambleStart;

	const sections: ParsedSection[] = columnHeadings.map((heading, position) => {
		const sectionStart = heading.index + 1;
		const sectionEnd = columnHeadings[position + 1]?.index ?? postambleStart;
		const parts = parseSection(
			lines.slice(sectionStart, sectionEnd),
			fenced.slice(sectionStart, sectionEnd),
		);
		return {
			columnId: createId('column'),
			heading,
			parsedCards: parts.cards.map((cardLines) => parseCard(cardLines, createId('card'))),
			parts,
		};
	});

	const lastSection = sections.at(-1);
	const style = detectStyle({
		blankAfterColumns: sections.slice(0, -1).map((section) => section.parts.blankAfter),
		blankAfterHeadings: sections.flatMap((section) =>
			section.parts.blankAfterHeading === null ? [] : [section.parts.blankAfterHeading],
		),
		cardGaps: sections.flatMap((section) => section.parts.gaps),
		cards: sections.flatMap((section) => section.parsedCards.map((parsed) => parsed.source)),
	});

	const columns: BoardColumn[] = sections.map((section) => ({
		cards: section.parsedCards.map((parsed) => parsed.card),
		id: section.columnId,
		level: section.heading.level,
		title: section.heading.title,
	}));

	const columnSources: Record<string, ColumnSource> = {};
	const cardSources: Record<string, CardSource> = {};

	for (const section of sections) {
		const { heading, parts } = section;
		columnSources[section.columnId] = {
			blankAfter: section === lastSection ? style.blankAfterColumn : parts.blankAfter,
			blankAfterHeading: parts.blankAfterHeading,
			cardGap: mostCommon(parts.gaps, style.cardGap),
			cardIds: section.parsedCards.map((parsed) => parsed.card.id),
			gaps: parts.gaps,
			headingLine: lines[heading.index] ?? '',
			intro: parts.intro,
			level: heading.level,
			outro: parts.outro,
			title: heading.title,
		};
		for (const parsed of section.parsedCards) {
			cardSources[parsed.card.id] = parsed.source;
		}
	}

	return {
		board: { columns, title: titleHeading?.title ?? null },
		cards: cardSources,
		columns: columnSources,
		endGap: lastSection?.parts.blankAfter ?? 0,
		eol,
		finalNewline,
		frontmatter: lines.slice(0, frontmatterEnd),
		hadColumns: sections.length > 0,
		postamble: lines.slice(postambleStart),
		preamble: lines.slice(frontmatterEnd, firstColumnIndex),
		style,
	};
}
