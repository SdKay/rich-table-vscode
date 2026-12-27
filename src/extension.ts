// Rich Table in VS Code's Markdown preview. What is VS Code's here is the one hook into its Markdown engine;
// the fence rule, finding the blocks' text, the placeholder and drawing it are the packages'.
import type MarkdownIt from 'markdown-it';
import { richTableFence } from '@sdkxyx/rich-table-render/placeholder';

export function activate() {
	return {
		extendMarkdownIt(md: MarkdownIt): MarkdownIt {
			richTableFence(md);
			return md;
		},
	};
}
