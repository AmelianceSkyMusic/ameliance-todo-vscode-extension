import { Feedback } from '@dnd-kit/dom';

import type { Plugins } from '@dnd-kit/abstract';
import type { DragDropManager } from '@dnd-kit/dom';

type BoardPlugins = Plugins<DragDropManager>;

/**
 * The dragged element is the card itself (no overlay clone): it lifts into the top layer and the
 * drop animation brings the same element back, so nothing is swapped when it lands
 */
export function resolveBoardPlugins(defaults: BoardPlugins): BoardPlugins {
	return [
		...defaults,
		Feedback.configure({
			dropAnimation: { duration: 200, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
		}),
	];
}
