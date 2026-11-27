import { useEffect, useRef, useState } from 'react';

import type { KeyboardEvent } from 'react';

import './column-title-input.css';

type ColumnTitleInputProps = {
	initialValue: string;
	label: string;
	onCancel: () => void;
	onSubmit: (title: string) => void;
	placeholder?: string;
};

/** Inline title field: Enter or blur saves, Escape cancels */
export function ColumnTitleInput({
	initialValue,
	label,
	onCancel,
	onSubmit,
	placeholder,
}: ColumnTitleInputProps) {
	const [value, setValue] = useState(initialValue);
	const ref = useRef<HTMLInputElement>(null);
	const isDone = useRef(false);

	useEffect(() => {
		ref.current?.focus();
		ref.current?.select();
	}, []);

	const finish = (save: boolean) => {
		if (isDone.current) {
			return;
		}
		isDone.current = true;
		if (save && value.trim() !== '') {
			onSubmit(value);
		} else {
			onCancel();
		}
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		event.stopPropagation();
		if (event.key === 'Enter') {
			event.preventDefault();
			finish(true);
		}
		if (event.key === 'Escape') {
			event.preventDefault();
			finish(false);
		}
	};

	return (
		<input
			aria-label={label}
			className="column-title-input"
			onBlur={() => finish(true)}
			onChange={(event) => setValue(event.target.value)}
			onKeyDown={handleKeyDown}
			onPointerDown={(event) => event.stopPropagation()}
			placeholder={placeholder}
			ref={ref}
			spellCheck={false}
			value={value}
		/>
	);
}
