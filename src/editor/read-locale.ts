import * as vscode from 'vscode';

import { isLocale } from '../shared/protocol/is-locale';
import { CONFIG_SECTION } from './config-section';

import type { Locale } from '../shared/protocol/locale';

export function readLocale(): Locale {
	const configured = vscode.workspace.getConfiguration(CONFIG_SECTION).get<string>('language');
	if (isLocale(configured)) {
		return configured;
	}
	return vscode.env.language.toLowerCase().startsWith('uk') ? 'uk' : 'en';
}
