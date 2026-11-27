const ORDERED_MARKER = /^\d{1,9}[.)]$/;

export function isOrderedMarker(marker: string): boolean {
	return ORDERED_MARKER.test(marker);
}
