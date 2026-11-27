import { motion } from 'motion/react';

import { EASE_OUT } from '../../motion/ease-out';

import type { CheckKind } from '../../../shared/card/check-kind';

type CheckSvgProps = {
	kind: CheckKind;
};

/** Fill-only checkbox: a tinted square, a half fill for `[/]`, a dash for `[-]`, a drawn check */
export function CheckSvg({ kind }: CheckSvgProps) {
	const isDone = kind === 'done';
	return (
		<svg aria-hidden viewBox="0 0 16 16">
			<rect className="checkbox__box" height="14" rx="4" width="14" x="1" y="1" />
			{kind === 'progress' ? (
				<path className="checkbox__half" d="M5 1h3v14H5a4 4 0 0 1-4-4V5a4 4 0 0 1 4-4z" />
			) : null}
			{kind === 'cancelled' ? <path className="checkbox__dash" d="M5 8h6" /> : null}
			<motion.path
				animate={{ opacity: isDone ? 1 : 0, pathLength: isDone ? 1 : 0 }}
				className="checkbox__mark"
				d="M4.6 8.4 7.1 10.8 11.6 5.6"
				initial={false}
				transition={{ duration: isDone ? 0.28 : 0.12, ease: EASE_OUT }}
			/>
		</svg>
	);
}
