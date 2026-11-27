export type MessageValues = Record<string, number | string>;

export function interpolate(template: string, values: MessageValues = {}): string {
	return template.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
		const value = values[name];
		return value === undefined ? placeholder : String(value);
	});
}
