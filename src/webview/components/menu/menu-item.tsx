import type { ReactNode } from 'react';

import './menu.css';

type MenuItemProps = {
	danger?: boolean;
	disabled?: boolean;
	icon?: ReactNode;
	label: string;
	onSelect: () => void;
	trailing?: ReactNode;
};

export function MenuItem({ danger, disabled, icon, label, onSelect, trailing }: MenuItemProps) {
	return (
		<button
			className={danger ? 'menu-item menu-item--danger' : 'menu-item'}
			disabled={disabled}
			onClick={onSelect}
			role="menuitem"
			tabIndex={-1}
			type="button"
		>
			<span aria-hidden className="menu-item__icon">
				{icon}
			</span>
			<span className="menu-item__label">{label}</span>
			{trailing ? <span className="menu-item__trailing">{trailing}</span> : null}
		</button>
	);
}
