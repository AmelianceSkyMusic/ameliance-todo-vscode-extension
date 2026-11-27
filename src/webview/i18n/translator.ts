import type { Messages } from './en';
import type { MessageValues } from './interpolate';
import type { PluralForms } from './plural-forms';

export type TextKey = {
	[Key in keyof Messages]: Messages[Key] extends string ? Key : never;
}[keyof Messages];

export type PluralKey = {
	[Key in keyof Messages]: Messages[Key] extends PluralForms ? Key : never;
}[keyof Messages];

export type Translator = {
	plural: (key: PluralKey, count: number) => string;
	text: (key: TextKey, values?: MessageValues) => string;
};
