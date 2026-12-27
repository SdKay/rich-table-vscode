const path = require('path');
const root = path.join(__dirname, '..');
const out = path.join(root, 'check');
require('fs').mkdirSync(out, { recursive: true });
const MarkdownIt = require('markdown-it');
const { activate } = require(path.join(root, 'out/extension.js'));
const fs = require('fs');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).contributes;
const md = activate().extendMarkdownIt(new MarkdownIt());
const note = ['# VS Code preview', '', 'Before.', '', '```rich-table', '---', 'version: 3', 'active_sheet: s_1', 'sheets:',
  '  - id: s_1', '    name: Fruit', '    columns:', '      - { id: c_a, name: Item }', '      - { id: c_b, name: Qty, type: number }', '    rows:',
  '      - { id: r_1, cells: { c_a: apple, c_b: 3 } }', '      - { id: r_2, cells: { c_a: pear, c_b: 5 } }',
  '  - id: s_2', '    name: Veg', '    columns:', '      - { id: c_a, name: Item }', '    rows:', '      - { id: r_1, cells: { c_a: leek } }', '---', '```', '', 'After.'].join('\n');
const light = '--vscode-editor-background:#ffffff;--vscode-editor-foreground:#1f1f1f;--vscode-descriptionForeground:#616161;--vscode-list-hoverBackground:#f0f0f0;--vscode-editorGroup-border:#e5e5e5;--vscode-button-background:#0066b8;--vscode-button-foreground:#fff;--vscode-textLink-foreground:#006ab1;--vscode-font-family:Segoe UI,sans-serif;';
const dark  = '--vscode-editor-background:#1e1e1e;--vscode-editor-foreground:#cccccc;--vscode-descriptionForeground:#9d9d9d;--vscode-list-hoverBackground:#2a2d2e;--vscode-editorGroup-border:#444444;--vscode-button-background:#0e639c;--vscode-button-foreground:#fff;--vscode-textLink-foreground:#3794ff;--vscode-font-family:Segoe UI,sans-serif;';
const page = (vars) => `<!doctype html><html><head><meta charset="utf-8"><style>body{${vars}background:var(--vscode-editor-background);color:var(--vscode-editor-foreground);font-family:var(--vscode-font-family);padding:16px;max-width:720px}</style>` +
  manifest['markdown.previewStyles'].map(f => `<link rel="stylesheet" href="../${f.replace('./', '')}">`).join('') + `</head><body>${md.render(note)}` +
  manifest['markdown.previewScripts'].map(f => `<script src="../${f.replace('./', '')}"></script>`).join('') + '</body></html>';
fs.writeFileSync(path.join(out, 'light.html'), page(light)); fs.writeFileSync(path.join(out, 'dark.html'), page(dark));
console.log('styles:', manifest['markdown.previewStyles'].join(' '), '\nscripts:', manifest['markdown.previewScripts'].join(' '));
