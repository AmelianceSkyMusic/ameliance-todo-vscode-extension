import { KeyboardSensor, PointerActivationConstraints, PointerSensor } from '@dnd-kit/dom';

import type { Sensors } from '@dnd-kit/dom';

const INTERACTIVE = 'button, input, textarea, select, a, [contenteditable="true"]';

/**
 * Mouse drags start after a 5px move, so a click still opens the card. Controls inside a card or a
 * column header (checkbox, tags, menu buttons) never start a drag, even inside the column handle.
 * `Enter` is left for opening the card; `Space` picks a card up from the keyboard
 */
export const BOARD_SENSORS: Sensors = [
	PointerSensor.configure({
		activationConstraints: (event) =>
			event.pointerType === 'touch'
				? [new PointerActivationConstraints.Delay({ tolerance: 5, value: 250 })]
				: [new PointerActivationConstraints.Distance({ value: 5 })],
		preventActivation: (event, source) => {
			const { target } = event;
			if (!(target instanceof Element)) {
				return false;
			}
			const control = target.closest(INTERACTIVE);
			return control !== null && control !== source.element && control !== source.handle;
		},
	}),
	KeyboardSensor.configure({
		keyboardCodes: {
			cancel: ['Escape'],
			down: ['ArrowDown'],
			end: ['Space', 'Enter', 'Tab'],
			left: ['ArrowLeft'],
			right: ['ArrowRight'],
			start: ['Space'],
			up: ['ArrowUp'],
		},
	}),
];
