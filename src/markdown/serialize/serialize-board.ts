import { isBlankLine } from '../parse/is-blank-line';
import { joinLines } from './join-lines';
import { renderColumn } from './render-column';

import type { Board } from '../../shared/types/board';
import type { BoardDocument } from '../types/board-document';

function needsSeparatorBeforeColumns(board: Board, document: BoardDocument): boolean {
	const lastPreambleLine = document.preamble.at(-1);
	return (
		!document.hadColumns &&
		board.columns.length > 0 &&
		lastPreambleLine !== undefined &&
		!isBlankLine(lastPreambleLine)
	);
}

/** Writes `board` back to Markdown, reusing the raw text of `document` wherever nothing changed */
export function serializeBoard(board: Board, document: BoardDocument): string {
	const lines = [...document.frontmatter, ...document.preamble];

	if (needsSeparatorBeforeColumns(board, document)) {
		lines.push('');
	}

	board.columns.forEach((column, index) => {
		lines.push(...renderColumn(column, document, index === board.columns.length - 1));
	});

	lines.push(...document.postamble);

	return joinLines(lines, document.eol, document.finalNewline);
}
