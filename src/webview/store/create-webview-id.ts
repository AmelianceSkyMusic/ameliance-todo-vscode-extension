import { createIdFactory } from '../../shared/ids/create-id-factory';

/** Ids for cards and columns created in the webview; the seed keeps them apart from host ids */
export const createWebviewId = createIdFactory(`w${Math.random().toString(36).slice(2, 7)}`);
