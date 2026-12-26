// GitHub Pages serves 404.html for any path it has no file for. Because this
// is a single-page app with client-side routing, serving a copy of index.html
// there lets deep links like /SustainEcoNew/services/environmental load and
// then route correctly. Asset URLs are absolute (vite `base`), so they resolve
// from any depth.
import { copyFileSync, existsSync } from 'node:fs';

if (!existsSync('dist/index.html')) {
  console.error('spa-fallback: dist/index.html not found — run the build first.');
  process.exit(1);
}

copyFileSync('dist/index.html', 'dist/404.html');
console.log('spa-fallback: wrote dist/404.html');
