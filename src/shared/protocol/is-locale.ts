import type { Locale } from './locale';

export function isLocale(value: unknown): value is Locale {
	return value === 'en' || value === 'uk';
}
