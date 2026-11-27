import type { ComponentProps } from 'react';

import './ui.css';

type ButtonProps = ComponentProps<'button'> & {
	variant?: 'ghost' | 'primary' | 'soft';
};

export function Button({ className, variant = 'soft', ...props }: ButtonProps) {
	return (
		<button
			className={['button', `button--${variant}`, className].filter(Boolean).join(' ')}
			type="button"
			{...props}
		/>
	);
}
