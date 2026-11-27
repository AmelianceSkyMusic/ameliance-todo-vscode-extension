import type { BoardCard } from './board-card';

export type CardContent = Pick<BoardCard, 'body' | 'check' | 'marker' | 'title'>;
