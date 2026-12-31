import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import * as grammar from '../src/screens/grammar.ts';
import { buildIcons } from './icons.ts';
import { buildScreens } from './screens.ts';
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

// The one generated file that is committed: it is read on GitHub and shipped in the package.
// `--code` leaves it alone, so a test can tell a stale copy from the one the sources give now.
if (!process.argv.includes('--code')) {
  const skeletons = Object.fromEntries(
    list('src/screens/skeletons/', '.tsx').map((file) => [
      file,
      read(`src/screens/skeletons/${file}`),
    ]),
  );
  writeFileSync(
    new URL('SCREENS.md', root),
    buildScreens({ grammar, skeletons, css: read('src/screens/layout.css') }),
  );
}
