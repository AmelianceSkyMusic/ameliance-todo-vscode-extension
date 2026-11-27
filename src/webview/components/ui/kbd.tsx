import type { ReactNode } from 'react';

import './ui.css';

type KbdProps = {
	children: ReactNode;
};

export function Kbd({ children }: KbdProps) {
	return <kbd className="kbd">{children}</kbd>;
}
