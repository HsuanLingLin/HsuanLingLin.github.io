import { cp, mkdir, rm } from 'node:fs/promises';

// Both hosts serve the same static files. Recreate only the generated output.
const output = new URL('dist/', import.meta.url);
const entries = [
  'index.html', '404.html', '.nojekyll', 'robots.txt', 'sitemap.xml',
  'assets', 'images', 'files', 'project',
];
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const entry of entries) {
  await cp(new URL(entry, import.meta.url), new URL(entry, output), { recursive: true });
}
console.log('Static website ready in dist/');
