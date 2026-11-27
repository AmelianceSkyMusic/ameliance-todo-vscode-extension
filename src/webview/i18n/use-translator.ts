import { useMemo } from 'react';

import { useBoardStore } from '../store/use-board-store';
import { createTranslator } from './create-translator';

import type { Translator } from './translator';

export function useTranslator(): Translator {
	const locale = useBoardStore((state) => state.locale);
	return useMemo(() => createTranslator(locale), [locale]);
}
