import type { Board } from '../types/board';
import type { BoardSettings } from './board-settings';
import type { Locale } from './locale';

export type ToWebviewMessage =
	| { board: Board; fileName: string; locale: Locale; settings: BoardSettings; type: 'init' }
	| { board: Board; type: 'update' }
	| { locale: Locale; settings: BoardSettings; type: 'settings' };
