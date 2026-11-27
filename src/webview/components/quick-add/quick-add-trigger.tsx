import { Plus } from 'lucide-react';

import { useTranslator } from '../../i18n/use-translator';
import { useBoardStore } from '../../store/use-board-store';

import './quick-add.css';

type QuickAddTriggerProps = {
	columnId: string;
};

export function QuickAddTrigger({ columnId }: QuickAddTriggerProps) {
	const translator = useTranslator();
	const openComposer = useBoardStore((state) => state.openComposer);

	return (
		<button
			className="quick-add-trigger"
			onClick={() => openComposer({ columnId, position: 'end' })}
			onPointerDown={(event) => event.stopPropagation()}
			type="button"
		>
			<Plus aria-hidden size={14} />
			{translator.text('newTask')}
		</button>
	);
}
