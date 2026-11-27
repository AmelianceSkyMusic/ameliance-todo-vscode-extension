import type { BoardFilters } from './board-filters';

export function hasActiveFilters(filters: BoardFilters): boolean {
	return filters.query.trim() !== '' || filters.tags.length > 0;
}
