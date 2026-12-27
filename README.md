# rich-table-vscode

Draws ` ```rich-table ` blocks in VS Code's built-in Markdown preview. Read-only. `src/extension.ts` is the one hook into the
Markdown engine (it writes a placeholder where a block is); `src/preview.ts` runs in the preview and draws the placeholders.

Status: a prototype. Run in VS Code's built-in preview on Windows: the tables, the kanban board, the sheet tabs and the frozen
rows are drawn. Not published to the marketplace. Markdown extensions that replace the built-in preview do not load this one.

## Build and check

1. `npm install` takes `@sdkxyx/rich-table-render` from npm. To try an unpublished change to that package, build it in the `rich-table` repository and run `npm install ../rich-table/packages/render --no-save`; without `--no-save` the link would be written into `package.json`.
2. Then `npm run typecheck` and `npm run build` (writes `out/` and `media/`).
3. `npm run check` reads a note through the extension's Markdown hook and checks the placeholders.
4. `npm run pages` writes `check/light.html` and `check/dark.html`, the preview as the manifest assembles it. Open them in a
   browser, or run `scripts/browser/themes.mjs` and `scripts/browser/redraw.mjs` from a folder that has Playwright
   (`node /path/to/rich-table-vscode/scripts/browser/themes.mjs`).

Colours are VS Code's own `--vscode-*` variables (`src/vscode-theme.css`), so they follow the theme. Checked against VS Code's
source: a webview gets `--vscode-` plus the colour key with its first dot made a dash (`WebviewThemeDataProvider`), and each of the
16 colour keys used is registered with a default for light, dark and high contrast, so a theme that names none still gives a value;
`--vscode-font-family` and `--vscode-editor-font-family` are set outright. Not checked: that the built-in Markdown preview gets the
same variables as a webview an extension makes (it is the same provider by the source read, but the preview's own code was not). Cells are drawn by the
package's small built-in Markdown (emphasis, code, links, lists, tasks, quotes, code blocks without colour; no maths): the preview script cannot reach the engine VS Code uses.

## License

[AGPL-3.0](LICENSE). The table format, the renderer and the editing layer are the packages of
[rich-table](https://github.com/SdKay/rich-table); the Obsidian plugin is
[obsidian-rich-table](https://github.com/SdKay/obsidian-rich-table).
