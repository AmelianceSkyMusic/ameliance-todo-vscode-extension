import type { IdFactory } from './id-factory';

/** Ids are unique per factory; the random seed keeps host and webview ids apart */
export function createIdFactory(seed: string = Math.random().toString(36).slice(2, 8)): IdFactory {
	let counter = 0;
	return (kind) => {
		counter += 1;
		return `${kind}-${seed}-${counter.toString(36)}`;
	};
}
