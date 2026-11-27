import { useMemo, useState } from 'react';

import { Check, Hash, XIcon } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

import { getColumnTone } from '../../../shared/column/get-column-tone';
import { collectTags } from '../../filters/collect-tags';
import { useTranslator } from '../../i18n/use-translator';
import { useBoardStore } from '../../store/use-board-store';
import { anchorBelow } from '../menu/anchor-below';
import { Menu } from '../menu/menu';
import { MenuGroup } from '../menu/menu-group';
import { MenuItem } from '../menu/menu-item';
import { ToneDot } from '../ui/tone-dot';

import type { MenuAnchor } from '../menu/menu-anchor';

const OWNER_ID = 'tag-filter';

export function TagFilter() {
	const translator = useTranslator();
	const board = useBoardStore((state) => state.board);
	const activeTags = useBoardStore((state) => state.tags);
	const toggleTag = useBoardStore((state) => state.toggleTag);
	const clearFilters = useBoardStore((state) => state.clearFilters);
	const tags = useMemo(() => collectTags(board), [board]);
	const [menu, setMenu] = useState<MenuAnchor | null>(null);

	return (
		<>
			<button
				className="tag-filter"
				data-active={activeTags.length > 0}
				data-menu-owner={OWNER_ID}
				onClick={(event) => setMenu(menu ? null : anchorBelow(event.currentTarget))}
				type="button"
			>
				<Hash aria-hidden size={14} />
				{translator.text('tags')}
				{activeTags.length > 0 ? (
					<span className="tag-filter__count">{activeTags.length}</span>
				) : null}
			</button>
			<AnimatePresence>
				{menu ? (
					<Menu
						anchor={menu}
						label={translator.text('tags')}
						onClose={() => setMenu(null)}
						ownerId={OWNER_ID}
					>
						<MenuGroup>
							{tags.length === 0 ? (
								<div className="tag-filter__empty">{translator.text('noTags')}</div>
							) : (
								tags.map(({ count, tag }) => (
									<MenuItem
										icon={
											activeTags.includes(tag) ? (
												<Check size={14} />
											) : (
												<ToneDot tone={getColumnTone(tag)} />
											)
										}
										key={tag}
										label={`#${tag}`}
										onSelect={() => toggleTag(tag)}
										trailing={count}
									/>
								))
							)}
						</MenuGroup>
						{activeTags.length > 0 ? (
							<MenuGroup>
								<MenuItem
									icon={<XIcon size={14} />}
									label={translator.text('clearFilters')}
									onSelect={() => {
										clearFilters();
										setMenu(null);
									}}
								/>
							</MenuGroup>
						) : null}
					</Menu>
				) : null}
			</AnimatePresence>
		</>
	);
}
