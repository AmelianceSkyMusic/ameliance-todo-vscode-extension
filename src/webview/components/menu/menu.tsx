import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { motion } from 'motion/react';

import { useDismiss } from '../../hooks/use-dismiss';
import { EASE_OUT } from '../../motion/ease-out';
import { focusSibling } from './focus-sibling';

import type { KeyboardEvent, ReactNode } from 'react';

import type { MenuAnchor } from './menu-anchor';

import './menu.css';

type MenuProps = {
	anchor: MenuAnchor;
	children: ReactNode;
	label: string;
	onClose: () => void;
	/** Matches `data-menu-owner` on the trigger, so a click on it toggles instead of reopening */
	ownerId?: string;
};

const VIEWPORT_GAP = 8;

export function Menu({ anchor, children, label, onClose, ownerId }: MenuProps) {
	const ref = useRef<HTMLDivElement>(null);
	const [position, setPosition] = useState(anchor);

	useDismiss(ref, onClose, ownerId);

	useLayoutEffect(() => {
		const element = ref.current;
		if (!element) {
			return;
		}
		const { height, width } = element.getBoundingClientRect();
		setPosition({
			x: Math.max(VIEWPORT_GAP, Math.min(anchor.x, window.innerWidth - width - VIEWPORT_GAP)),
			y: Math.max(VIEWPORT_GAP, Math.min(anchor.y, window.innerHeight - height - VIEWPORT_GAP)),
		});
		element.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
	}, [anchor]);

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			event.preventDefault();
			focusSibling(event.currentTarget, event.key === 'ArrowDown' ? 1 : -1);
		}
		if (event.key === 'Tab') {
			event.preventDefault();
			onClose();
		}
		event.stopPropagation();
	};

	return createPortal(
		<motion.div
			animate={{ opacity: 1, scale: 1 }}
			aria-label={label}
			className="menu"
			exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.1 } }}
			initial={{ opacity: 0, scale: 0.96 }}
			onClick={(event) => event.stopPropagation()}
			onContextMenu={(event) => {
				event.preventDefault();
				event.stopPropagation();
			}}
			onDoubleClick={(event) => event.stopPropagation()}
			onKeyDown={handleKeyDown}
			onPointerDown={(event) => event.stopPropagation()}
			ref={ref}
			role="menu"
			style={{ left: position.x, top: position.y }}
			transition={{ duration: 0.14, ease: EASE_OUT }}
		>
			{children}
		</motion.div>,
		document.body,
	);
}
