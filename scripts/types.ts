import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

/**
 * tsc copies `import './button.css'` into every declaration file, but the CSS ships as one
 * `styles.css`. A consumer that type-checks its dependencies would fail on each of those lines.
 */
const dist = new URL('../dist/', import.meta.url);
const styleImport = /^import '[^']+\.css';\n/gm;

for (const file of readdirSync(dist, { recursive: true, encoding: 'utf8' })) {
  if (!file.endsWith('.d.ts')) continue;
  const url = new URL(file, dist);
  const source = readFileSync(url, 'utf8');
  const cleaned = source.replace(styleImport, '');
  if (cleaned !== source) writeFileSync(url, cleaned);
}
