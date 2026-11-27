import { en } from './en';
import { interpolate } from './interpolate';
import { uk } from './uk';

import type { Locale } from '../../shared/protocol/locale';
import type { Translator } from './translator';

const DICTIONARIES = { en, uk };

export function createTranslator(locale: Locale): Translator {
	const messages = DICTIONARIES[locale];
	const rules = new Intl.PluralRules(locale);

	return {
		plural: (key, count) => {
			const forms = messages[key];
			const category = rules.select(count);
			const template =
				(category === 'few' && forms.few) ||
				(category === 'many' && forms.many) ||
				(category === 'one' && forms.one) ||
				forms.other;
			return interpolate(template, { count });
		},
		text: (key, values) => interpolate(messages[key], values),
	};
}
