import { useEffect, useRef, useState } from 'react';

import { motion } from 'motion/react';

import { useTranslator } from '../../i18n/use-translator';
import { EASE_OUT } from '../../motion/ease-out';
import { addCardAction } from '../../store/actions/add-card-action';
import { useBoardStore } from '../../store/use-board-store';

import type { KeyboardEvent } from 'react';

import './quick-add.css';

type QuickAddProps = {
	columnId: string;
	position: 'end' | 'start';
};

/** Inline composer: Enter adds a task and keeps the field open for the next one */
export function QuickAdd({ columnId, position }: QuickAddProps) {
	const translator = useTranslator();
	const closeComposer = useBoardStore((state) => state.closeComposer);
	const [value, setValue] = useState('');
	const ref = useRef<HTMLTextAreaElement>(null);

	useEffect(() => {
		ref.current?.focus();
	}, []);

	useEffect(() => {
		const element = ref.current;
		if (element) {
			element.style.height = 'auto';
			element.style.height = `${element.scrollHeight}px`;
		}
	}, [value]);

	const submit = () => {
		if (addCardAction(columnId, value, position)) {
			setValue('');
		}
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
		event.stopPropagation();
		if (event.key === 'Enter' && !event.shiftKey) {
			event.preventDefault();
			submit();
		}
		if (event.key === 'Escape') {
			event.preventDefault();
			closeComposer();
		}
	};

	const handleBlur = () => {
		submit();
		closeComposer();
	};

	return (
		<motion.div
			animate={{ opacity: 1, y: 0 }}
			className="quick-add"
			initial={{ opacity: 0, y: position === 'start' ? -4 : 4 }}
			transition={{ duration: 0.18, ease: EASE_OUT }}
		>
			<textarea
				aria-label={translator.text('newTask')}
				className="quick-add__field"
				onBlur={handleBlur}
				onChange={(event) => setValue(event.target.value.replace(/\n/g, ' '))}
				onKeyDown={handleKeyDown}
				onPointerDown={(event) => event.stopPropagation()}
				placeholder={translator.text('newTaskPlaceholder')}
				ref={ref}
				rows={1}
				value={value}
			/>
		</motion.div>
	);
}
