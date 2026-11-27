import * as vscode from 'vscode';

import { CONFIG_SECTION } from './config-section';

import type { BoardSettings } from '../shared/protocol/board-settings';

export function readSettings(): BoardSettings {
	const configuration = vscode.workspace.getConfiguration(CONFIG_SECTION);
	return {
		autoCheckInDoneColumn: configuration.get<boolean>('autoCheckInDoneColumn', true),
		saveOnEdit: configuration.get<boolean>('saveOnEdit', true),
	};
}
