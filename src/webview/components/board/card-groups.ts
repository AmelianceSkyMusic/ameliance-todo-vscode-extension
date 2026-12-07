import type { BoardCard } from '../../../shared/types/board-card';

/** Visible cards per column id, in the shape `move` from `@dnd-kit/helpers` works on */
export type CardGroups = Record<string, BoardCard[]>;
