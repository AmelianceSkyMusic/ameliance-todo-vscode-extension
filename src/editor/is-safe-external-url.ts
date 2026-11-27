const SAFE_SCHEMES = new Set(['http:', 'https:', 'mailto:']);

export function isSafeExternalUrl(url: string): boolean {
	try {
		return SAFE_SCHEMES.has(new URL(url).protocol);
	} catch {
		return false;
	}
}
