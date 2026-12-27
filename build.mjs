import { build } from 'esbuild';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
// Whatever directory it is started from, it works on this project.
process.chdir(dirname(fileURLToPath(import.meta.url)));
const assets = require('@sdkxyx/rich-table-render/assets');

mkdirSync('out', { recursive: true });
mkdirSync('media', { recursive: true });
// The extension host: Node, CommonJS. `vscode` is the host's own module.
await build({ entryPoints: ['src/extension.ts'], outfile: 'out/extension.js', bundle: true, platform: 'node', format: 'cjs', target: 'node18', external: ['vscode'], logLevel: 'warning' });
// The preview web view: a plain script that uses the package's `RichTable` global.
const preview = await build({ entryPoints: ['src/preview.ts'], write: false, bundle: true, platform: 'browser', format: 'iife', target: 'chrome120', logLevel: 'warning' });
// One file: VS Code loads preview scripts `async`, so a second file could run before the package's global exists.
writeFileSync('media/preview.js', `${readFileSync(assets.script, 'utf8')};
${preview.outputFiles[0].text}`);
// The package's files go where the manifest says the preview loads them from.
copyFileSync(assets.themeDefaults, 'media/theme-defaults.css');
copyFileSync(assets.css, 'media/rich-table.css');
copyFileSync('src/vscode-theme.css', 'media/vscode-theme.css');
console.log('built');
