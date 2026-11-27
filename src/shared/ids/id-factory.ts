import type { IdKind } from './id-kind';

export type IdFactory = (kind: IdKind) => string;
