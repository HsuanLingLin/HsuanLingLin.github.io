import { mkdir, copyFile } from 'node:fs/promises';
const files = ['index.html', 'assets/css/portfolio.css', 'assets/monogram.svg', 'images/hsuanlinglin-working.jpeg', 'files/Resume_HsuanLingLin_2026.pdf'];
for (const file of files) {
  await mkdir(new URL(`dist/${file.substring(0, file.lastIndexOf('/') + 1)}`, import.meta.url), { recursive: true });
  await copyFile(new URL(file, import.meta.url), new URL(`dist/${file}`, import.meta.url));
}
console.log('Static website ready in dist/');
