import { useState } from 'react';

import { Plus } from 'lucide-react';

import { useTranslator } from '../../i18n/use-translator';
import { addColumnAction } from '../../store/actions/add-column-action';
import { ColumnTitleInput } from '../column/column-title-input';

import './add-column.css';

type AddColumnProps = {
	isEditing: boolean;
	onEditingChange: (isEditing: boolean) => void;
};

export function AddColumn({ isEditing, onEditingChange }: AddColumnProps) {
	const translator = useTranslator();
	const [key, setKey] = useState(0);

	if (isEditing) {
		return (
			<div className="add-column add-column--editing">
				<ColumnTitleInput
					initialValue=""
					key={key}
					label={translator.text('newColumn')}
					onCancel={() => onEditingChange(false)}
					onSubmit={(title) => {
						addColumnAction(title);
						setKey((value) => value + 1);
					}}
					placeholder={translator.text('columnPlaceholder')}
				/>
			</div>
		);
	}

	return (
		<button className="add-column" onClick={() => onEditingChange(true)} type="button">
			<Plus aria-hidden size={14} />
			{translator.text('newColumn')}
		</button>
	);
}
