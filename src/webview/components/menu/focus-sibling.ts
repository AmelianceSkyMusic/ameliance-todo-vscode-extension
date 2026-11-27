/** Moves focus between the enabled menu items of `container`, wrapping around */
export function focusSibling(container: HTMLElement, step: -1 | 1): void {
	const items = [...container.querySelectorAll<HTMLElement>('[role="menuitem"]:not(:disabled)')];
	if (items.length === 0) {
		return;
	}
	const current = items.findIndex((item) => item === document.activeElement);
	const next = current === -1 ? (step === 1 ? 0 : items.length - 1) : current + step;
	items.at(next % items.length)?.focus();
}
