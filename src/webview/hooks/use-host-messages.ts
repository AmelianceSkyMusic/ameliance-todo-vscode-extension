import { useEffect } from 'react';

import { isToWebviewMessage } from '../../shared/protocol/is-to-webview-message';
import { postToHost } from '../bridge/post-to-host';
import { useBoardStore } from '../store/use-board-store';

/** Listens to the extension host and announces that the webview is ready */
export function useHostMessages(): void {
	useEffect(() => {
		const { hydrate, receiveBoard, receiveSettings } = useBoardStore.getState();

		const handleMessage = (event: MessageEvent<unknown>) => {
			const message = event.data;
			if (!isToWebviewMessage(message)) {
				return;
			}
			switch (message.type) {
				case 'init':
					hydrate(message);
					return;
				case 'settings':
					receiveSettings(message.locale, message.settings);
					return;
				case 'update':
					receiveBoard(message.board);
					return;
			}
		};

		window.addEventListener('message', handleMessage);
		postToHost({ type: 'ready' });
		return () => window.removeEventListener('message', handleMessage);
	}, []);
}
