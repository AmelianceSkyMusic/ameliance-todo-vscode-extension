import type { BoardColumn } from './board-column';

export type Board = {
	columns: BoardColumn[];
	/** Text of the H1 above the columns, when the file has one */
	title: null | string;
};
