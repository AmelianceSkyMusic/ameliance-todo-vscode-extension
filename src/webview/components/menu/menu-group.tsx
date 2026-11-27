import type { ReactNode } from 'react';

import './menu.css';

type MenuGroupProps = {
	children: ReactNode;
	label?: string;
};

/** Groups are separated by space and a quiet label, never a divider line */
export function MenuGroup({ children, label }: MenuGroupProps) {
	return (
		<div className="menu-group" role="group">
			{label ? <div className="menu-group__label">{label}</div> : null}
			{children}
		</div>
	);
}
