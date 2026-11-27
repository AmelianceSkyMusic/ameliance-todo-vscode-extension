import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from './app';
import { persistUiState } from './store/persist-ui-state';

import './styles/tokens.css';
import './styles/base.css';

persistUiState();

const container = document.getElementById('root');
if (container) {
	createRoot(container).render(
		<StrictMode>
			<App />
		</StrictMode>,
	);
}
