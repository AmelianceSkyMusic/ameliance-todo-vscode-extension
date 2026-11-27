import { CalendarDays } from 'lucide-react';

import { postToHost } from '../../bridge/post-to-host';
import { TagPill } from '../card/tag-pill';
import { InlineTokens } from './inline-tokens';

import type { MouseEvent } from 'react';

import type { InlineToken } from '../../../shared/inline/inline-token';

type InlineNodeProps = {
	token: InlineToken;
};

function openLink(event: MouseEvent<HTMLAnchorElement>, url: string) {
	event.preventDefault();
	event.stopPropagation();
	postToHost({ type: 'openLink', url });
}

export function InlineNode({ token }: InlineNodeProps) {
	switch (token.kind) {
		case 'bold':
			return (
				<strong>
					<InlineTokens tokens={token.children} />
				</strong>
			);
		case 'code':
			return <code className="inline-code">{token.text}</code>;
		case 'date':
			return (
				<span className="inline-date">
					<CalendarDays aria-hidden size={11} strokeWidth={2} />
					{token.date}
				</span>
			);
		case 'highlight':
			return (
				<mark className="inline-mark">
					<InlineTokens tokens={token.children} />
				</mark>
			);
		case 'italic':
			return (
				<em>
					<InlineTokens tokens={token.children} />
				</em>
			);
		case 'link':
			return (
				<a href={token.url} onClick={(event) => openLink(event, token.url)}>
					<InlineTokens tokens={token.children} />
				</a>
			);
		case 'strike':
			return (
				<s>
					<InlineTokens tokens={token.children} />
				</s>
			);
		case 'tag':
			return <TagPill tag={token.tag} />;
		case 'text':
			return <>{token.text}</>;
		case 'url':
			return (
				<a href={token.url} onClick={(event) => openLink(event, token.url)}>
					{token.url.replace(/^https?:\/\//, '')}
				</a>
			);
		case 'wikilink':
			return <span className="inline-wikilink">{token.label}</span>;
	}
}
