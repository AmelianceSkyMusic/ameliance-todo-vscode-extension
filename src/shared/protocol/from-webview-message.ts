import type { Board } from '../types/board';

export type FromWebviewMessage =
	| { board: Board; type: 'edit' }
	| { type: 'openLink'; url: string }
	| { type: 'openMarkdown' }
	| { type: 'ready' }
	| { type: 'redo' }
	| { type: 'undo' };
