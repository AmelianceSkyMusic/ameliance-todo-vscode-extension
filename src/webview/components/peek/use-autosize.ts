import { useLayoutEffect } from 'react';

import type { RefObject } from 'react';

/** Grows a textarea with its content */
export function useAutosize(ref: RefObject<HTMLTextAreaElement | null>, value: string): void {
	useLayoutEffect(() => {
		const element = ref.current;
		if (!element) {
			return;
		}
		element.style.height = 'auto';
		element.style.height = `${element.scrollHeight}px`;
	}, [ref, value]);
}
