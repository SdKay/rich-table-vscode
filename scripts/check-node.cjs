const path = require('path');
const root = path.join(__dirname, '..');
const MarkdownIt = require('markdown-it');
const { activate } = require(path.join(root, 'out/extension.js'));
const { decodeSource } = require('@sdkxyx/rich-table-render/placeholder');
const md = activate().extendMarkdownIt(new MarkdownIt());
const note = [
  '# title', '', '```js', 'const x = 1', '```', '',
  '```rich-table', '---', 'version: 2', 'columns:', '  - { id: c_a, name: A }', 'rows:', '  - id: r_1', '    cells:', '      c_a: |-', '        ```python', '        x = 中文', '        ```', '---', '```', '',
  '- list', '  ```rich-table', '  columns: []', '  ```', '',
  '~~~rich-table', 'x: 1', '~~~',
].join('\n');
const html = md.render(note);
const found = [...html.matchAll(/class="rich-table-embed" data-rich-table-source="([^"]*)"(?: data-rich-table-index="(\d+)")?/g)];
console.log('placeholders:', found.length, '| indices:', found.map(m => m[2]).join(','));
console.log('plain js fence kept as code:', /<pre><code class="language-js">/.test(html));
const first = decodeSource(found[0][1]);
console.log('first block text intact, nested fence + Chinese:', first.includes('```python') && first.includes('x = 中文'), '| length', first.length);
console.log('second render restarts the index:', [...md.render(note).matchAll(/data-rich-table-index="(\d+)"/g)].map(m => m[1]).join(','));
