// Runs after the build. Writes the page's text and structured data into index.html,
// so search engines and AI crawlers that don't run JavaScript can read them.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const page = resolve('dist/index.html');
const { render } = await import(pathToFileURL(resolve('.ssr/entry-server.js')).href);
const { html, head } = render();

let output = await readFile(page, 'utf8');
for (const [marker, value] of [['<!--app-head-->', head], ['<!--app-html-->', html]]) {
  if (!output.includes(marker)) throw new Error(`${marker} is missing from index.html`);
  output = output.replace(marker, () => value);
}
await writeFile(page, output);
await rm('.ssr', { recursive: true, force: true });
console.log(`Prerendered ${html.length} characters of HTML into dist/index.html`);
