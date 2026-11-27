import type { TextKey } from '../../i18n/translator';

export type CheckOption = {
	check: null | string;
	label: TextKey;
};

export const CHECK_OPTIONS: CheckOption[] = [
	{ check: ' ', label: 'checkOpen' },
	{ check: '/', label: 'checkProgress' },
	{ check: 'x', label: 'checkDone' },
	{ check: '-', label: 'checkCancelled' },
	{ check: null, label: 'checkNone' },
];
