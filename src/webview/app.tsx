import { MotionConfig } from 'motion/react';

import { BoardView } from './components/board/board-view';
import { PeekPanel } from './components/peek/peek-panel';
import { Toasts } from './components/toast/toasts';
import { TopBar } from './components/topbar/top-bar';
import { useGlobalShortcuts } from './hooks/use-global-shortcuts';
import { useHostMessages } from './hooks/use-host-messages';
import { useLocalUndoInFields } from './hooks/use-local-undo-in-fields';
import { useBoardStore } from './store/use-board-store';

import './app.css';

export function App() {
	useHostMessages();
	useLocalUndoInFields();
	useGlobalShortcuts();
	const isReady = useBoardStore((state) => state.ready);

	return (
		<MotionConfig reducedMotion="user">
			<div className="app" data-ready={isReady}>
				<TopBar />
				{isReady ? <BoardView /> : null}
				<PeekPanel />
				<Toasts />
			</div>
		</MotionConfig>
	);
}
