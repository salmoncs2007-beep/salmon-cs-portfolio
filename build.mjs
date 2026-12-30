import { mkdir, copyFile } from 'node:fs/promises';

// Publish only the static portfolio files.
const files = [
  'index.html', 'styles.css', 'script.js', 'favicon.svg',
  'portrait-tech.jpg', 'studio-tones.jpg', 'studio-suit.jpg', 'robots.txt', 'sitemap.xml'
];
await mkdir('dist', { recursive: true });
await Promise.all(files.map(file => copyFile(file, 'dist/' + file)));
console.log('Portfolio ready in dist/');
