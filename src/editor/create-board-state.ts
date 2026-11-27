import { computeMinimalEdit } from '../markdown/diff/compute-minimal-edit';
import { parseBoard } from '../markdown/parse/parse-board';
import { reconcileDocument } from '../markdown/reconcile/reconcile-document';
import { serializeBoard } from '../markdown/serialize/serialize-board';

import type { TextEdit } from '../markdown/diff/text-edit';
import type { BoardDocument } from '../markdown/types/board-document';
import type { IdFactory } from '../shared/ids/id-factory';
import type { Board } from '../shared/types/board';

export type BoardState = {
	document: () => BoardDocument;
	/** Serializes `board` against `currentText`; state assumes the returned edit gets applied */
	prepareEdit: (board: Board, currentText: string) => null | TextEdit;
	/** Re-parses `text` unless it is the text we wrote ourselves; returns whether anything changed */
	syncFrom: (text: string) => boolean;
};

/** The host-side model of one document, free of VS Code APIs so it can be tested */
export function createBoardState(initialText: string, createId: IdFactory): BoardState {
	let document = parseBoard(initialText, createId);
	let syncedText = initialText;

	const syncFrom = (text: string): boolean => {
		if (text === syncedText) {
			return false;
		}
		document = reconcileDocument(document.board, parseBoard(text, createId));
		syncedText = text;
		return true;
	};

	const prepareEdit = (board: Board, currentText: string): null | TextEdit => {
		syncFrom(currentText);
		const nextText = serializeBoard(board, document);
		document = reconcileDocument(board, parseBoard(nextText, createId));
		syncedText = nextText;
		return computeMinimalEdit(currentText, nextText);
	};

	return { document: () => document, prepareEdit, syncFrom };
}
