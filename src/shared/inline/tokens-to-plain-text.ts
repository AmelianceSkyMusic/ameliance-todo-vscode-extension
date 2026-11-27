import type { InlineToken } from './inline-token';

/** Visible text of tokens, used for search and accessible labels */
export function tokensToPlainText(tokens: InlineToken[]): string {
	return tokens
		.map((token) => {
			switch (token.kind) {
				case 'bold':
				case 'highlight':
				case 'italic':
				case 'link':
				case 'strike':
					return tokensToPlainText(token.children);
				case 'code':
				case 'text':
					return token.text;
				case 'date':
					return token.date;
				case 'tag':
					return `#${token.tag}`;
				case 'url':
					return token.url;
				case 'wikilink':
					return token.label;
			}
		})
		.join('');
}
