import type { ComponentProps, ReactNode } from 'react';

import './ui.css';

type IconButtonProps = ComponentProps<'button'> & {
	children: ReactNode;
	label: string;
	size?: 'md' | 'sm';
};

export function IconButton({ children, className, label, size = 'md', ...props }: IconButtonProps) {
	return (
		<button
			aria-label={label}
			className={['icon-button', `icon-button--${size}`, className].filter(Boolean).join(' ')}
			title={label}
			type="button"
			{...props}
		>
			{children}
		</button>
	);
}
