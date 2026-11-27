import { useMemo } from 'react';

import { parseMarkdownBlocks } from '../../markdown/parse-markdown-blocks';
import { CheckGlyph } from '../card/check-glyph';
import { InlineText } from '../inline/inline-text';

import './markdown-blocks.css';

type MarkdownBlocksProps = {
	text: string;
};

export function MarkdownBlocks({ text }: MarkdownBlocksProps) {
	const blocks = useMemo(() => parseMarkdownBlocks(text), [text]);

	return (
		<div className="markdown">
			{blocks.map((block, index) => {
				switch (block.kind) {
					case 'code':
						return (
							<pre className="markdown__code" key={index}>
								<code>{block.text}</code>
							</pre>
						);
					case 'heading':
						return (
							<p className="markdown__heading" data-level={block.level} key={index}>
								<InlineText text={block.text} />
							</p>
						);
					case 'list':
						return (
							<ul className="markdown__list" key={index}>
								{block.items.map((item, itemIndex) => (
									<li
										className="markdown__item"
										data-check={item.check !== null}
										key={itemIndex}
										style={{ paddingLeft: item.depth * 18 }}
									>
										{item.check === null ? (
											<span aria-hidden className="markdown__bullet" />
										) : (
											<span className="markdown__check">
												<CheckGlyph check={item.check} />
											</span>
										)}
										<InlineText text={item.text} />
									</li>
								))}
							</ul>
						);
					case 'paragraph':
						return (
							<p className="markdown__paragraph" key={index}>
								<InlineText text={block.text} />
							</p>
						);
					case 'quote':
						return (
							<blockquote className="markdown__quote" key={index}>
								<InlineText text={block.text} />
							</blockquote>
						);
					case 'rule':
						return <hr className="markdown__rule" key={index} />;
				}
			})}
		</div>
	);
}
