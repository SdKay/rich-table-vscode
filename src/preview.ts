// Runs in the preview's web view. The package's script has already defined `window.RichTable`.
declare const RichTable: { watchEmbeds(root: ParentNode): { schedule(): void } };

const watcher = RichTable.watchEmbeds(document);
// The preview redraws its content on every edit and theme change, and tells us with this event.
window.addEventListener('vscode.markdown.updateContent', () => watcher.schedule());
watcher.schedule();
