import type { CardContent } from '../../shared/types/card-content';

export function isSameCardContent(left: CardContent, right: CardContent): boolean {
	return (
		left.marker === right.marker &&
		left.check === right.check &&
		left.title === right.title &&
		left.body === right.body
	);
}
