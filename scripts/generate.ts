import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { buildIcons } from './icons.ts';
import { buildTokens } from './tokens.ts';

const root = new URL('../', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), 'utf8');
const list = (dir: string, ext: string) =>
  readdirSync(new URL(dir, root))
    .filter((file) => file.endsWith(ext))
    .sort();

// Primitives first so the generated CSS reads top-down.
const tokenFiles = [
  'primitive.json',
  ...list('tokens/', '.json').filter((file) => file !== 'primitive.json'),
];
const { css, ts } = buildTokens(tokenFiles.map((file) => JSON.parse(read(`tokens/${file}`))));
const icons = buildIcons(
  list('icons/', '.svg').map((file) => ({ file, svg: read(`icons/${file}`) })),
);

mkdirSync(new URL('src/generated/', root), { recursive: true });
writeFileSync(new URL('src/generated/tokens.css', root), css);
writeFileSync(new URL('src/generated/tokens.ts', root), ts);
writeFileSync(new URL('src/generated/icons.tsx', root), icons);
