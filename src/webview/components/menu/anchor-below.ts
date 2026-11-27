import type { MenuAnchor } from './menu-anchor';

/** Anchor point under the left edge of a trigger element */
export function anchorBelow(element: Element): MenuAnchor {
	const rect = element.getBoundingClientRect();
	return { x: rect.left, y: rect.bottom + 4 };
}
