import { Search, XIcon } from 'lucide-react';

import { useTranslator } from '../../i18n/use-translator';
import { useBoardStore } from '../../store/use-board-store';
import { IconButton } from '../ui/icon-button';
import { Kbd } from '../ui/kbd';
import { SEARCH_INPUT_ID } from './search-input-id';

import type { KeyboardEvent } from 'react';

export function SearchField() {
	const translator = useTranslator();
	const query = useBoardStore((state) => state.query);
	const setQuery = useBoardStore((state) => state.setQuery);

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.key === 'Escape') {
			event.stopPropagation();
			setQuery('');
			event.currentTarget.blur();
		}
	};

	return (
		<label className="search-field">
			<Search aria-hidden className="search-field__icon" size={14} />
			<input
				aria-label={translator.text('searchPlaceholder')}
				className="search-field__input"
				id={SEARCH_INPUT_ID}
				onChange={(event) => setQuery(event.target.value)}
				onKeyDown={handleKeyDown}
				placeholder={translator.text('searchPlaceholder')}
				spellCheck={false}
				type="search"
				value={query}
			/>
			{query ? (
				<IconButton
					label={translator.text('clearSearch')}
					onClick={() => setQuery('')}
					size="sm"
				>
					<XIcon size={13} />
				</IconButton>
			) : (
				<span className="search-field__hint">
					<Kbd>/</Kbd>
				</span>
			)}
		</label>
	);
}
