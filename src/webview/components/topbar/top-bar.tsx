import { FileText, Plus, Redo2, Undo2 } from 'lucide-react';

import { postToHost } from '../../bridge/post-to-host';
import { useTranslator } from '../../i18n/use-translator';
import { historyAction } from '../../store/actions/history-action';
import { useBoardStore } from '../../store/use-board-store';
import { Button } from '../ui/button';
import { IconButton } from '../ui/icon-button';
import { BoardProgress } from './board-progress';
import { formatBoardTitle } from './format-board-title';
import { SearchField } from './search-field';
import { TagFilter } from './tag-filter';

import './top-bar.css';

export function TopBar() {
	const translator = useTranslator();
	const title = useBoardStore((state) => state.board.title);
	const fileName = useBoardStore((state) => state.fileName);
	const hasColumns = useBoardStore((state) => state.board.columns.length > 0);
	const setAddingColumn = useBoardStore((state) => state.setAddingColumn);
	const boardTitle =
		title ?? (formatBoardTitle(fileName) || translator.text('boardFallbackTitle'));

	return (
		<header className="topbar">
			<div className="topbar__identity">
				<h1 className="topbar__title" title={fileName}>
					{boardTitle}
				</h1>
				<BoardProgress />
			</div>
			<div className="topbar__tools">
				{hasColumns ? (
					<>
						<SearchField />
						<TagFilter />
					</>
				) : null}
				<div className="topbar__group">
					<IconButton label={translator.text('undo')} onClick={() => historyAction('undo')}>
						<Undo2 size={15} />
					</IconButton>
					<IconButton label={translator.text('redo')} onClick={() => historyAction('redo')}>
						<Redo2 size={15} />
					</IconButton>
					<IconButton
						label={translator.text('openMarkdown')}
						onClick={() => postToHost({ type: 'openMarkdown' })}
					>
						<FileText size={15} />
					</IconButton>
				</div>
				{hasColumns ? (
					<Button onClick={() => setAddingColumn(true)} variant="soft">
						<Plus aria-hidden size={14} />
						{translator.text('newColumn')}
					</Button>
				) : null}
			</div>
		</header>
	);
}
