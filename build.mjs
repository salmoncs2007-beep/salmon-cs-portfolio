import { mkdir, copyFile } from 'node:fs/promises';
const files = [
  'index.html', 'styles.css', 'script.js', 'sculpture.js', 'favicon.svg',
  'portrait-tech.jpg', 'about-portrait.jpg', 'contact-portrait.jpg', 'robots.txt', 'sitemap.xml',
  'delivery_person.mp4', 'schoolboy.mp4', 'delivery-poster.jpg', 'schoolboy-poster.jpg'
];
await mkdir('dist', { recursive: true });
await Promise.all(files.map(file => copyFile(file, 'dist/' + file)));
console.log('Portfolio ready in dist/');
