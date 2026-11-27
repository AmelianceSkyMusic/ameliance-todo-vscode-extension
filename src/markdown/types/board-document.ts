import type { Board } from '../../shared/types/board';
import type { CardSource } from './card-source';
import type { ColumnSource } from './column-source';
import type { DocumentStyle } from './document-style';
import type { LineEnding } from './line-ending';

export type BoardDocument = {
	board: Board;
	cards: Record<string, CardSource>;
	columns: Record<string, ColumnSource>;
	/** Blank lines after the last column, before the postamble or the end of file */
	endGap: number;
	eol: LineEnding;
	finalNewline: boolean;
	frontmatter: string[];
	hadColumns: boolean;
	postamble: string[];
	preamble: string[];
	style: DocumentStyle;
};
